begin;
create schema caro_private;
revoke all on schema caro_private from public, anon, authenticated;

create table caro_private.games (
  code text primary key,
  seats uuid[] not null,
  channel uuid not null default gen_random_uuid(),
  moves int[] not null default '{}',
  result int not null default 0,
  votes int[] not null default '{}',
  round_no int not null default 1,
  revision int not null default 0,
  expires timestamptz not null default now() + interval '2 hours'
);
alter table caro_private.games enable row level security;
revoke all on table caro_private.games from public, anon, authenticated;
create index games_expiry on caro_private.games(expires);

create function caro_private.won(m int[]) returns boolean
language plpgsql immutable set search_path = '' as $$
declare
  n int := cardinality(m);
  x int := m[n] % 15;
  y int := m[n] / 15;
  dx int;
  dy int;
  a int;
  b int;
  pos int;
  streak int;
begin
  if n < 9 then return false; end if;
  for dx,dy in values (1,0),(0,1),(1,1),(1,-1) loop
    streak := 0;
    for k in -4..4 loop
      a := x + k * dx;
      b := y + k * dy;
      pos := array_position(m, a + 15*b);
      if a between 0 and 14 and b between 0 and 14 and pos%2 = n%2 then
        streak := streak+1;
        if streak = 5 then return true; end if;
      else
        streak := 0;
      end if;
    end loop;
  end loop;
  return false;
end $$;

create function public.caro_play(action text, token uuid, room text default null, cell int default null, rev int default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  g caro_private.games;
  seat int;
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  id text;
begin
  if token is null then raise exception 'NO_TOKEN'; end if;
  if action = 'create' then
    delete from caro_private.games where expires < now();
    loop
      select string_agg(substr(alphabet,1+floor(random()*32)::int,1),'') into id from generate_series(1,6);
      insert into caro_private.games(code,seats) values(id,array[token])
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
      update caro_private.games set seats=g.seats,moves=g.moves,result=g.result,votes=g.votes,
        round_no=g.round_no, revision=g.revision+1, expires=now()+interval '2 hours'
        where code=room returning * into g;
    end if;
  end if;
  return jsonb_build_object('room',g.code,'channel',g.channel,'seat',seat,'ready',cardinality(g.seats)=2,
    'moves',g.moves,'result',g.result,'votes',g.votes,'round',g.round_no,'rev',g.revision);
end $$;
revoke all on function public.caro_play(text,uuid,text,int,int) from public, authenticated;
grant execute on function public.caro_play(text,uuid,text,int,int) to anon;
commit;
