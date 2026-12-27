begin;
-- Periodic reads should neither lock the game nor fail when the other player leaves.
create function public.caro_state(room text, token uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce((
    select jsonb_build_object(
      'room',code,'channel',channel,'seat',array_position(seats,token),
      'ready',cardinality(seats)=2,'moves',moves,'result',result,
      'votes',votes,'round',round_no,'rev',revision
    )
    from caro_private.games
    where code=room and expires>now() and token=any(seats)
  ),jsonb_build_object('closed',true))
$$;
revoke all on function public.caro_state(text,uuid) from public, authenticated;
grant execute on function public.caro_state(text,uuid) to anon;
commit;
