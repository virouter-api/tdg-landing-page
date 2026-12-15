begin;
create schema if not exists tdg_private;
revoke all on schema tdg_private from public, anon, authenticated;
create table if not exists tdg_private.quotes(
 id uuid primary key,
 created_at timestamptz not null default now(),
 status text not null default 'new',
 details jsonb not null,
 fingerprint text not null
);
alter table tdg_private.quotes enable row level security;
revoke all on tdg_private.quotes from public, anon, authenticated;
create index if not exists quote_phone_time on tdg_private.quotes ((details->>'phone'),created_at);
create or replace function public.submit_quote(request_id uuid,payload jsonb,signature text)
returns text language plpgsql security definer set search_path='' as $$
declare previous text;
begin
 perform pg_advisory_xact_lock(hashtext(payload->>'phone'));
 select fingerprint into previous from tdg_private.quotes where id=request_id;
 if found then
   if previous=signature then return 'saved';end if;
   return 'conflict';
 end if;
 if (select count(*) from tdg_private.quotes where details->>'phone'=payload->>'phone' and created_at>now()-interval '10 minutes')>=5 then return 'limited';end if;
 insert into tdg_private.quotes(id,details,fingerprint) values(request_id,payload,signature);
 return 'saved';
end;
$$;
revoke execute on function public.submit_quote(uuid,jsonb,text) from public,anon,authenticated;
grant execute on function public.submit_quote(uuid,jsonb,text) to service_role;
commit;
