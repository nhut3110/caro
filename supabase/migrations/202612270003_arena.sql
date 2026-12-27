begin;
-- Keep old games readable until their first move in the new client.
alter table caro_private.games add column stones text[],
  add constraint one_board check (stones is null or cardinality(moves)=0);

create function public.caro_arena(action text, token uuid, room text default null, cell text default null, rev int default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  g caro_private.games;
  meta jsonb;
  points text[];
  seat int;
  x int; y int; dx int; dy int; streak int;
begin
  if token is null then raise exception 'NO_TOKEN'; end if;
  if action in ('join','create','leave','again') then
    -- Reuse the existing seat, expiry, vote and rematch transaction.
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
    update caro_private.games set stones=points,moves='{}',result=g.result,
      revision=g.revision+1,expires=now()+interval '2 hours' where code=room returning * into g;
  end if;
  return jsonb_build_object('room',g.code,'channel',g.channel,'seat',seat,'ready',cardinality(g.seats)=2,
    'moves',points,'result',g.result,'votes',g.votes,'round',g.round_no,'rev',g.revision);
end $$;
revoke all on function public.caro_arena(text,uuid,text,text,int) from public, authenticated;
grant execute on function public.caro_arena(text,uuid,text,text,int) to anon;
commit;
