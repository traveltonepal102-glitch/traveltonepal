-- Redirects typed in the admin (decided 2026-12-10), as WordPress's "Redirection": each website keeps its own list of
-- old addresses and where they lead now ("/home-page" → "/treks", or to another site with https://). The website
-- follows one only where no page answers: a page that exists always wins, so a redirect never hides a live page.
--
--   * `site_redirects`: one row per old address of a website; admins read, Super admins add, change and remove (RLS).
--     `from_path` is kept the way the websites look it up: a path only, lower case, without a trailing slash, never "/".
--     `to_path` is a path on the same website or an https:// address (never "//…", which browsers read as another site).
--   * `save_site_redirects(site, list)` replaces a website's list in one transaction (the admin's one Save).
--   * `web_site_redirects`: the list of the website asking (`web_site_id()`), for `anon`.
-- Trek Langtang's exact WordPress addresses move here from its next.config.ts, so the admin sees and edits them; the
-- patterns (/category/…, /tag/…, /author/…) stay in code.

begin;

-- 1. The table ---------------------------------------------------------------------------------------------------------

create table public.site_redirects (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id) on delete cascade,
  from_path text not null,
  to_path text not null,
  -- true: 308 (permanent, Google moves the page's ranking to the new address); false: 307 (for a while).
  is_permanent boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null,
  constraint site_redirects_from_path_format check (
    char_length(from_path) between 2 and 500
    and from_path ~ '^/[^[:space:]?#\\]*[^[:space:]?#\\/]$'
    and from_path = lower(from_path)
  ),
  constraint site_redirects_to_path_format check (
    char_length(to_path) <= 1000
    and to_path !~ '[[:space:]\\]'
    and (to_path ~ '^/([^/]|$)' or to_path ~ '^https://[^/?#]+([/?#]|$)')
  ),
  constraint site_redirects_not_to_itself check (to_path <> from_path),
  constraint site_redirects_from_path_key unique (site_id, from_path)
);

comment on table public.site_redirects is 'Each website''s redirects typed in the admin (Redirects): followed only where no page answers.';
comment on column public.site_redirects.from_path is 'The old address: a path only, lower case, no trailing slash, never "/".';
comment on column public.site_redirects.to_path is 'Where it leads: a path on the same website, or an https:// address.';

alter table public.site_redirects enable row level security;
revoke all on public.site_redirects from anon, authenticated;
grant select, insert, update, delete on public.site_redirects to authenticated;
create policy "Admins read redirects" on public.site_redirects for select to authenticated using ((select public.is_admin()));
create policy "Super admins add redirects" on public.site_redirects for insert to authenticated with check ((select public.is_super_admin()));
create policy "Super admins edit redirects" on public.site_redirects for update to authenticated
  using ((select public.is_super_admin())) with check ((select public.is_super_admin()));
create policy "Super admins remove redirects" on public.site_redirects for delete to authenticated using ((select public.is_super_admin()));

-- 2. Saving ------------------------------------------------------------------------------------------------------------

-- Replaces the website's list with `p_redirects` ([{ from_path, to_path, is_permanent }]) in one transaction. RLS lets
-- only a Super admin write (42501); a repeated old address is 23505, a malformed one 23514.
create function public.save_site_redirects(p_site_id text, p_redirects jsonb)
returns void
language plpgsql
set search_path = ''
as $$
begin
  if jsonb_typeof(p_redirects) is distinct from 'array' then
    raise exception 'The redirects must be a list' using errcode = '22023';
  end if;
  if not exists (select 1 from public.sites s where s.id = p_site_id) then
    raise exception 'No such website' using errcode = 'P0002';
  end if;

  delete from public.site_redirects where site_id = p_site_id;

  insert into public.site_redirects (site_id, from_path, to_path, is_permanent, updated_by)
  select p_site_id, r.value ->> 'from_path', r.value ->> 'to_path', coalesce((r.value ->> 'is_permanent')::boolean, true), auth.uid()
  from jsonb_array_elements(p_redirects) as r (value);
end;
$$;

revoke execute on function public.save_site_redirects(text, jsonb) from public, anon;
grant execute on function public.save_site_redirects(text, jsonb) to authenticated;

-- 3. What the websites read --------------------------------------------------------------------------------------------

create view public.web_site_redirects as
select r.from_path, r.to_path, r.is_permanent
from public.site_redirects r
where r.site_id = public.web_site_id();

revoke all on public.web_site_redirects from public, authenticated;
grant select on public.web_site_redirects to anon;

-- 4. Trek Langtang's old WordPress addresses (until now in apps/langtang/next.config.ts) ---------------------------------

insert into public.site_redirects (site_id, from_path, to_path)
select 'langtang', v.from_path, v.to_path
from (values
  ('/about-trek-langtang', '/about'),
  ('/trek-langtang-team', '/about'),
  ('/sustainability-policy', '/about'),
  ('/contact-trek-langtang', '/contact'),
  ('/terms-conditions-trek-langtang', '/terms'),
  ('/privacy-policy-trek-langtang', '/privacy'),
  ('/cookie-policy-trek-langtang', '/cookies'),
  ('/trips/langtang-gosaikunda-trek-itinerary-cost-guide', '/langtang-gosaikunda-trek'),
  ('/trips', '/treks'),
  ('/langtang-trek-guide', '/blogs')
) as v (from_path, to_path)
where exists (select 1 from public.sites s where s.id = 'langtang');

commit;
