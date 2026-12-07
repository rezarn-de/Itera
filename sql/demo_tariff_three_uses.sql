begin;

-- Upgrade the existing one-use quota. Run once before deploying the new UI.
-- Existing successful use is retained; reruns never lower the counter.
lock table public.demo_tariff_usage in access exclusive mode;
alter table public.demo_tariff_usage
  add column if not exists used_count integer not null default 0
  check (used_count >= 0);

update public.demo_tariff_usage u
set used_count = greatest(u.used_count,
  case when u.used_at is not null then 1 else 0 end,
  (select count(*)::integer from public.tariff_analyses t where t.user_id = u.user_id));

-- used_at now marks exhaustion of the three-use allowance.
-- Keeping it null below three also preserves the existing reservation constraint.
update public.demo_tariff_usage
set used_at = case when used_count >= 3 then coalesce(used_at, now()) else null end;

alter table public.demo_tariff_usage enable row level security;
revoke all on public.demo_tariff_usage from public, anon, authenticated;
grant select on public.demo_tariff_usage to authenticated;
grant all on public.demo_tariff_usage to service_role;

drop policy if exists demo_tariff_usage_read_self on public.demo_tariff_usage;
create policy demo_tariff_usage_read_self
on public.demo_tariff_usage for select to authenticated
using (user_id = (select auth.uid()));

insert into public.demo_tariff_usage (user_id, used_count, used_at)
select a.user_id, count(t.id)::integer,
  case when count(t.id) >= 3 then now() else null end
from public.account_access a
join public.tariff_analyses t on t.user_id = a.user_id
where a.access_level = 'demo'
group by a.user_id
on conflict (user_id) do nothing;

create or replace function public.reserve_demo_tariff(
  p_user_id uuid, p_reservation_id uuid
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_usage public.demo_tariff_usage%rowtype;
begin
  if p_reservation_id is null or not exists (
    select 1 from public.account_access
    where user_id = p_user_id and access_level = 'demo'
  ) then
    raise exception 'Invalid demo account';
  end if;

  insert into public.demo_tariff_usage (user_id)
  values (p_user_id) on conflict (user_id) do nothing;

  select * into v_usage from public.demo_tariff_usage
  where user_id = p_user_id for update;

  v_usage.used_count := greatest(v_usage.used_count,
    (select count(*)::integer from public.tariff_analyses where user_id = p_user_id));
  update public.demo_tariff_usage set used_count = v_usage.used_count
  where user_id = p_user_id;

  if v_usage.used_count >= 3 then
    return jsonb_build_object('status', 'used');
  end if;

  if v_usage.reserved_until > now() then
    return jsonb_build_object('status', 'busy');
  end if;

  update public.demo_tariff_usage
  set reservation_id = p_reservation_id,
      reserved_until = now() + interval '10 minutes'
  where user_id = p_user_id;

  return jsonb_build_object('status', 'reserved');
end;
$$;

create or replace function public.complete_demo_tariff(
  p_user_id uuid, p_reservation_id uuid,
  p_country text, p_file_name text, p_result jsonb
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_usage public.demo_tariff_usage%rowtype;
begin
  select * into v_usage from public.demo_tariff_usage
  where user_id = p_user_id for update;

  if not found or v_usage.used_count >= 3
    or v_usage.reservation_id is distinct from p_reservation_id
    or v_usage.reserved_until is null
    or v_usage.reserved_until <= now() then
    raise exception 'Reservation is no longer valid';
  end if;

  insert into public.tariff_analyses
    (id, user_id, country_code, file_name, result)
  values
    (p_reservation_id, p_user_id, p_country, p_file_name, p_result);

  update public.demo_tariff_usage
  set used_count = used_count + 1,
      used_at = case when used_count + 1 >= 3 then now() else null end,
      reservation_id = null, reserved_until = null
  where user_id = p_user_id;

  return jsonb_build_object('analysis_id', p_reservation_id);
end;
$$;

create or replace function public.release_demo_tariff(
  p_user_id uuid, p_reservation_id uuid
) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  update public.demo_tariff_usage
  set reservation_id = null, reserved_until = null
  where user_id = p_user_id
    and reservation_id = p_reservation_id
    and used_count < 3;
end;
$$;

revoke all on function public.reserve_demo_tariff(uuid, uuid)
  from public, anon, authenticated;
revoke all on function public.complete_demo_tariff(uuid, uuid, text, text, jsonb)
  from public, anon, authenticated;
revoke all on function public.release_demo_tariff(uuid, uuid)
  from public, anon, authenticated;

grant execute on function public.reserve_demo_tariff(uuid, uuid) to service_role;
grant execute on function public.complete_demo_tariff(uuid, uuid, text, text, jsonb) to service_role;
grant execute on function public.release_demo_tariff(uuid, uuid) to service_role;

commit;
