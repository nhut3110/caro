-- Tighten room TTLs and clean expired rooms aggressively to keep caro_private.games lean.
-- Finished matches expire after 10 minutes of inactivity; active rooms after 45 minutes.
begin;

create or replace function public.caro_play(
  action text,
  token uuid,
  room text default null,
  cell int default null,
  rev int default null
)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  g caro_private.games;
  seat int;
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  id text;
  ttl interval;
begin
  if token is null then raise exception 'NO_TOKEN'; end if;
  if action in ('create', 'leave') then
    delete from caro_private.games where expires < now();
  end if;
  if action = 'create' then
    loop
      select string_agg(substr(alphabet,1+floor(random()*32)::int,1),'') into id from generate_series(1,6);
      insert into caro_private.games(code,seats,expires)
      values(id,array[token],now() + interval '45 minutes')
      on conflict do nothing returning * into g;
      exit when found;
    end loop;
    seat := 1;
  else
    select * into g from caro_private.games where code=room and expires>now() for update;
    if not found then raise exception 'NO_ROOM'; end if;
    seat := array_position(g.seats,token);
    if seat is null then
      if action is distinct from 'join' then raise exception 'NO_SEAT'; end if;
      if cardinality(g.seats) >= 2 then raise exception 'FULL_ROOM'; end if;
      seat := 2;
      g.seats := array_append(g.seats,token);
    elsif action in ('move','again','leave') then
      if action='leave' then
        delete from caro_private.games where code=room;
        return jsonb_build_object('closed',true);
      end if;
      if rev is distinct from g.revision then raise exception 'STALE'; end if;
      if action='move' then
        if cardinality(g.seats)<>2 or g.result<>0 or seat<>1+cardinality(g.moves)%2
            or cell is null or cell not between 0 and 224 or cell=any(g.moves)
            then raise exception 'INVALID_MOVE'; end if;
        g.moves := array_append(g.moves,cell);
        if caro_private.won(g.moves) then g.result := seat;
        elsif cardinality(g.moves)=225 then g.result := 3; end if;
      else
        if g.result=0 then raise exception 'NOT_OVER'; end if;
        if not seat=any(g.votes) then g.votes:=array_append(g.votes,seat); end if;
        if cardinality(g.votes)=2 then
          g.moves := '{}'; g.result := 0; g.votes := '{}';
          g.seats := array[g.seats[2],g.seats[1]];
          g.round_no := g.round_no+1;
          seat := 3-seat;
        end if;
      end if;
    elsif action in ('join','sync') then
      action := 'sync';
    else
      raise exception 'UNKNOWN_ACTION';
    end if;
    if action <> 'sync' then
      ttl := case when g.result <> 0 then interval '10 minutes' else interval '45 minutes' end;
      update caro_private.games set seats=g.seats,moves=g.moves,result=g.result,votes=g.votes,
        round_no=g.round_no, revision=g.revision+1, expires=now()+ttl
        where code=room returning * into g;
    end if;
  end if;
  return jsonb_build_object('room',g.code,'channel',g.channel,'seat',seat,'ready',cardinality(g.seats)=2,
    'moves',g.moves,'result',g.result,'votes',g.votes,'round',g.round_no,'rev',g.revision);
end $$;

create or replace function public.caro_arena(
  action text,
  token uuid,
  room text default null,
  cell text default null,
  rev int default null
)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  g caro_private.games;
  meta jsonb;
  points text[];
  seat int;
  x int; y int; dx int; dy int; streak int;
  ttl interval;
begin
  if token is null then raise exception 'NO_TOKEN'; end if;
  if action in ('join','create','leave','again') then
    meta := public.caro_play(action,token,room,null,rev);
    if action='leave' then return meta; end if;
    room := meta->>'room';
    if action='again' and meta->>'result'='0' then
      update caro_private.games set stones='{}' where code=room;
    end if;
  elsif action='move' then
    select * into g from caro_private.games where code=room and expires>now() for update;
    if not found then raise exception 'NO_ROOM'; end if;
  elsif action is distinct from 'sync' then raise exception 'UNKNOWN_ACTION';
  end if;
  if action<>'move' then
    select * into g from caro_private.games where code=room and expires>now();
  end if;
  seat := array_position(g.seats,token);
  if seat is null then
    if action='sync' then return jsonb_build_object('closed',true); end if;
    raise exception 'NO_SEAT';
  end if;
  points := coalesce(g.stones,array(select (i%15)::text||','||(i/15)::text from unnest(g.moves) i));
  if action='move' then
    if rev is distinct from g.revision then raise exception 'STALE'; end if;
    if cardinality(g.seats)<>2 or g.result<>0 or seat<>1+cardinality(points)%2
      or cell is null or length(cell)>21 or cell !~ '^-?[0-9]{1,9},-?[0-9]{1,9}$'
      or cell=any(points) then raise exception 'INVALID_MOVE'; end if;
    x := split_part(cell,',',1)::int;
    y := split_part(cell,',',2)::int;
    if cell<>(x::text||','||y::text) then raise exception 'INVALID_MOVE'; end if;
    points := array_append(points,cell);
    <<axes>>
    for dx,dy in values (1,0),(0,1),(1,1),(1,-1) loop
      streak := 0;
      for k in -4..4 loop
        if array_position(points,(x+k*dx)::text||','||(y+k*dy)::text)%2=cardinality(points)%2 then
          streak := streak+1;
          if streak=5 then g.result := seat; exit axes; end if;
        else streak:=0; end if;
      end loop;
    end loop;
    ttl := case when g.result <> 0 then interval '10 minutes' else interval '45 minutes' end;
    update caro_private.games set stones=points,moves='{}',result=g.result,
      revision=g.revision+1,expires=now()+ttl where code=room returning * into g;
  end if;
  return jsonb_build_object('room',g.code,'channel',g.channel,'seat',seat,'ready',cardinality(g.seats)=2,
    'moves',points,'result',g.result,'votes',g.votes,'round',g.round_no,'rev',g.revision);
end $$;

commit;
