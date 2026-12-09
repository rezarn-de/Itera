-- Add Germany to the existing saved-analysis destination constraint.
-- Existing rows, policies, privileges and quota functions are preserved.
begin;
alter table public.tariff_analyses
  drop constraint tariff_analyses_country_code_check;
alter table public.tariff_analyses
  add constraint tariff_analyses_country_code_check
  check (country_code in ('DE','MX','AR','BO','BR','CL','CO','EC','PY','PE','UY','VE'));
commit;
