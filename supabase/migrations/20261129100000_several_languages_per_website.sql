-- Several languages on one website (decided 2026-11-29; Trek Langtang first: English, then German at /de/…).
--
-- A website keeps its main language (sites.language: its addresses have no prefix) and may offer extra languages
-- (sites.extra_languages), whose pages live under their own folder. This migration is the database part:
--
-- 1. sites.extra_languages and site_languages(): the languages a website offers, the main one first.
-- 2. Text may be typed in any of them (check_content_locale).
-- 3. A trek's or guide's text in an extra language has its own address (slug) and goes live only once published
--    (is_published); the main language's address stays the trek's or guide's own slug, so nothing that uses it changes.
-- 4. Old addresses are remembered per language (slug_redirects.locale), so an old address leads to the same page in the
--    same language.
-- 5. Fixed pages (About, Contact, the legal pages…) get their extra-language text in site_page_translations.
-- 6. The website views give a row per language the website offers. A reference from one page to another trek or guide
--    (similar treks, a trek's blog posts, a guide's treks, related guides, a review's trek) is that item's main slug; the
--    website turns it into the address in the page's language, or the English one while it isn't translated.
--
-- Websites with one language (all five live ones) get exactly the rows they got before: their text is all in their main
-- language, so every new filter keeps every row, and the new columns are only added at the end of each view.

-- ---------------------------------------------------------------------------------------------------------------
-- 1. The languages a website offers

alter table public.sites
  add column extra_languages text[] not null default '{}',
  add constraint sites_extra_languages_check check (extra_languages <@ array['en', 'de']::text[] and not (language = any (extra_languages)));

comment on column public.sites.extra_languages is
  'Languages offered besides the main one (sites.language), each at /<language>/…; set by a Super admin in Sites.';

create function public.site_languages(p_site_id text)
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select array[s.language] || s.extra_languages from public.sites s where s.id = p_site_id), array['en']);
$$;

revoke execute on function public.site_languages(text) from public;
grant execute on function public.site_languages(text) to anon, authenticated, service_role;

-- save_site: the extra languages too (each once, never the main one). A live website keeps the ones it has: removing one
-- must first send its addresses to the main language's pages, which comes with the admin's language settings.
create or replace function public.save_site(p_site_id text, p_site jsonb)
returns text
language plpgsql
set search_path = ''
as $$
declare
  saved_id text;
  current_site public.sites%rowtype;
  new_language text;
  new_extra text[];
begin
  if p_site_id is null then
    new_language := coalesce(nullif(p_site ->> 'language', ''), 'en');
    insert into public.sites (id, kind, region_id, name, url, position, language, extra_languages, currency, updated_by)
    values (
      p_site ->> 'id',
      'region',
      (p_site ->> 'region_id')::uuid,
      p_site ->> 'name',
      nullif(p_site ->> 'url', ''),
      coalesce((select max(s.position) from public.sites s), 0) + 1,
      new_language,
      array(
        select distinct x from jsonb_array_elements_text(coalesce(p_site -> 'extra_languages', '[]'::jsonb)) as x
        where x <> new_language order by x
      ),
      coalesce(nullif(p_site ->> 'currency', ''), 'USD'),
      auth.uid()
    )
    returning id into saved_id;
    return saved_id;
  end if;

  select * into current_site from public.sites where id = p_site_id;
  if not found then
    raise exception 'Site not found' using errcode = 'P0002';
  end if;
  if current_site.is_live and (
    coalesce(nullif(p_site ->> 'language', ''), current_site.language) <> current_site.language
    or coalesce(nullif(p_site ->> 'currency', ''), current_site.currency) <> current_site.currency
  ) then
    raise exception 'The language and currency of a live website can''t change' using errcode = '22023';
  end if;

  new_language := coalesce(nullif(p_site ->> 'language', ''), current_site.language);
  new_extra := case
    when p_site ? 'extra_languages' then array(
      select distinct x from jsonb_array_elements_text(p_site -> 'extra_languages') as x where x <> new_language order by x
    )
    else array(select x from unnest(current_site.extra_languages) as x where x <> new_language)
  end;
  if current_site.is_live and not (current_site.extra_languages <@ new_extra) then
    raise exception 'A language of a live website can''t be removed yet' using errcode = '22023';
  end if;

  update public.sites
  set name = p_site ->> 'name',
      url = nullif(p_site ->> 'url', ''),
      is_live = case when kind = 'main' then true else (p_site ->> 'is_live')::boolean end,
      language = new_language,
      extra_languages = new_extra,
      currency = coalesce(nullif(p_site ->> 'currency', ''), currency),
      updated_at = now(),
      updated_by = auth.uid()
  where id = p_site_id
  returning id into saved_id;
  return saved_id;
end;
$$;

-- ---------------------------------------------------------------------------------------------------------------
-- 2. Text in any language the website offers (before: only its one language)

create or replace function public.check_content_locale()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner_site text;
begin
  -- One branch per table: PL/pgSQL resolves new.<column> only in the branch that runs.
  if tg_table_name = 'trek_translations' then
    select t.site_id into owner_site from public.treks t where t.id = new.trek_id;
  elsif tg_table_name = 'article_translations' then
    select a.site_id into owner_site from public.articles a where a.id = new.article_id;
  elsif tg_table_name = 'author_translations' then
    select a.site_id into owner_site from public.authors a where a.id = new.author_id;
  elsif tg_table_name = 'trekking_guide_translations' then
    select g.site_id into owner_site from public.trekking_guides g where g.id = new.guide_id;
  elsif tg_table_name = 'site_page_translations' then
    owner_site := new.site_id;
    -- The main language's text is the page's own row (site_pages).
    if new.locale = public.site_language(owner_site) then
      raise exception 'The main language''s text of a fixed page is in site_pages' using errcode = '23514';
    end if;
  end if;
  if owner_site is not null and not (new.locale = any (public.site_languages(owner_site))) then
    raise exception 'Text for % must be in one of its website''s languages (%)', owner_site, array_to_string(public.site_languages(owner_site), ', ')
      using errcode = '23514';
  end if;
  return new;
end;
$$;

-- ---------------------------------------------------------------------------------------------------------------
-- 3. An address and "published" per extra language

alter table public.trek_translations
  add column slug text check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  add column is_published boolean not null default false;

alter table public.article_translations
  add column slug text check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 100),
  add column is_published boolean not null default false;

comment on column public.trek_translations.slug is
  'The address in an extra language (/<locale>/<slug>); empty for the main language, whose address is treks.slug.';
comment on column public.trek_translations.is_published is
  'An extra language''s text is on the website only once published; the main language''s always is (with the trek).';
comment on column public.article_translations.slug is
  'The address in an extra language (/<locale>/<slug>); empty for the main language, whose address is articles.slug.';
comment on column public.article_translations.is_published is
  'An extra language''s text is on the website only once published; the main language''s always is (with the guide).';

create index trek_translations_locale_slug_idx on public.trek_translations (locale, slug) where slug is not null;
create index article_translations_locale_slug_idx on public.article_translations (locale, slug) where slug is not null;

-- Treks and guides share one address space per language on a region website (/de/<slug>), so a translated address
-- may not be another trek's or guide's in the same language. A published translation needs one.
create function public.check_translation_address()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  item_id uuid := coalesce(to_jsonb(new) ->> 'trek_id', to_jsonb(new) ->> 'article_id')::uuid;
  owner_site text;
begin
  if tg_table_name = 'trek_translations' then
    select t.site_id into owner_site from public.treks t where t.id = item_id;
  else
    select a.site_id into owner_site from public.articles a where a.id = item_id;
  end if;
  if owner_site is null then
    return new;
  end if;

  if new.locale = public.site_language(owner_site) then
    if new.slug is not null then
      raise exception 'The main language''s address is the page''s own slug' using errcode = '23514';
    end if;
    return new;
  end if;

  if new.is_published and new.slug is null then
    raise exception 'A published translation needs its own address' using errcode = '23514';
  end if;

  if new.slug is not null and (
    exists (
      select 1 from public.trek_translations tt join public.treks t on t.id = tt.trek_id
      where t.site_id = owner_site and tt.locale = new.locale and tt.slug = new.slug and tt.trek_id <> item_id
    )
    or exists (
      select 1 from public.article_translations at join public.articles a on a.id = at.article_id
      where a.site_id = owner_site and at.locale = new.locale and at.slug = new.slug and at.article_id <> item_id
    )
  ) then
    raise exception 'Another page in this language already has the address %', new.slug using errcode = '23505';
  end if;
  return new;
end;
$$;

revoke execute on function public.check_translation_address() from public;

create trigger trek_translations_address before insert or update of locale, slug, is_published on public.trek_translations
  for each row execute function public.check_translation_address();
create trigger article_translations_address before insert or update of locale, slug, is_published on public.article_translations
  for each row execute function public.check_translation_address();

-- ---------------------------------------------------------------------------------------------------------------
-- 4. Old addresses per language

alter table public.slug_redirects add column locale text;
update public.slug_redirects set locale = public.site_language(site_id);
alter table public.slug_redirects alter column locale set not null;
alter table public.slug_redirects drop constraint slug_redirects_pkey;
alter table public.slug_redirects add primary key (site_id, kind, locale, old_slug);

comment on column public.slug_redirects.locale is 'The language of the old address (the main one for a trek''s or guide''s own slug).';

-- A translated address that changes keeps the old one, which then leads to the new one in the same language.
create function public.remember_old_translation_slug()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  redirect_kind text := tg_argv[0];
  item_id uuid := coalesce(to_jsonb(new) ->> 'trek_id', to_jsonb(new) ->> 'article_id')::uuid;
  owner_site text;
begin
  if redirect_kind = 'trek' then
    select t.site_id into owner_site from public.treks t where t.id = item_id;
  else
    select a.site_id into owner_site from public.articles a where a.id = item_id;
  end if;
  if owner_site is null then
    return new;
  end if;

  if tg_op = 'UPDATE' and old.slug is not null and new.slug is distinct from old.slug then
    insert into public.slug_redirects (site_id, kind, locale, old_slug, target_id)
    values (owner_site, redirect_kind, new.locale, old.slug, item_id)
    on conflict (site_id, kind, locale, old_slug) do update set target_id = excluded.target_id, created_at = now();
  end if;
  if new.slug is not null then
    delete from public.slug_redirects
    where site_id = owner_site and kind = redirect_kind and locale = new.locale and old_slug = new.slug;
  end if;
  return new;
end;
$$;

revoke execute on function public.remember_old_translation_slug() from public;

create trigger trek_translations_remember_old_slug after insert or update of slug on public.trek_translations
  for each row execute function public.remember_old_translation_slug('trek');
create trigger article_translations_remember_old_slug after insert or update of slug on public.article_translations
  for each row execute function public.remember_old_translation_slug('guide');

-- ---------------------------------------------------------------------------------------------------------------
-- 5. Fixed pages in the extra languages (the main language stays in site_pages; photos, the founder and the page's
--    place in the menus are shared)

create table public.site_page_translations (
  site_id text not null,
  slug text not null,
  locale text not null check (locale in ('en', 'de')),
  eyebrow text not null default '' check (char_length(eyebrow) <= 80),
  heading text not null check (char_length(heading) between 1 and 140),
  intro text not null default '' check (char_length(intro) <= 600),
  seo_title text not null default '' check (char_length(seo_title) <= 80),
  seo_description text not null default '' check (char_length(seo_description) <= 200),
  seo_keyword text not null default '' check (char_length(seo_keyword) <= 80),
  content jsonb not null default '{}'::jsonb check (jsonb_typeof(content) = 'object' and octet_length(content::text) <= 100000),
  canonical_path text not null default '' check (
    canonical_path = '' or canonical_path ~ '^/([a-z0-9-]+(/[a-z0-9-]+)*)?$' and char_length(canonical_path) <= 200
  ),
  hide_from_google boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid,
  primary key (site_id, slug, locale),
  foreign key (site_id, slug) references public.site_pages (site_id, slug) on delete cascade,
  check (slug <> 'home' or not hide_from_google)
);

comment on table public.site_page_translations is
  'A fixed page''s text in one of its website''s extra languages; on the website once published.';

alter table public.site_page_translations enable row level security;

create policy "Admins read page translations" on public.site_page_translations
  for select to authenticated using ((select public.is_admin()));
create policy "Admins edit page translations" on public.site_page_translations
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

grant select, insert, update, delete on public.site_page_translations to authenticated;

create trigger site_page_translations_site_language before insert or update of locale on public.site_page_translations
  for each row execute function public.check_content_locale();
create trigger site_page_translations_photos_same_website before insert or update on public.site_page_translations
  for each row execute function public.check_photo_website();

-- ---------------------------------------------------------------------------------------------------------------
-- Functions that name slug_redirects or fixed pages (patched from their current definitions)

-- A fixed page's other-language text belongs to the page's website.
CREATE OR REPLACE FUNCTION public.photo_owner_site(p_table text, p_row jsonb)
 RETURNS text
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  case p_table
    when 'treks', 'articles', 'site_pages', 'site_page_translations', 'site_page_photos', 'site_settings', 'reviews', 'authors', 'trekking_guides',
         'adventures', 'adventure_section' then
      return p_row ->> 'site_id';
    when 'review_photos' then
      return (select r.site_id from public.reviews r where r.id = (p_row ->> 'review_id')::uuid);
    when 'trek_translations', 'trek_photos', 'trek_days' then
      return (select t.site_id from public.treks t where t.id = (p_row ->> 'trek_id')::uuid);
    when 'trek_day_translations' then
      return (select t.site_id from public.trek_days d join public.treks t on t.id = d.trek_id where d.id = (p_row ->> 'day_id')::uuid);
    when 'article_translations', 'article_sections' then
      return (select a.site_id from public.articles a where a.id = (p_row ->> 'article_id')::uuid);
    when 'article_section_translations', 'article_section_photos' then
      return (select a.site_id from public.article_sections s join public.articles a on a.id = s.article_id where s.id = (p_row ->> 'section_id')::uuid);
    else
      -- Regions are the main site's.
      return (select s.id from public.sites s where s.kind = 'main');
  end case;
end;
$function$;

-- Photos inside a fixed page's other-language text are uses too (so they can't be deleted).
CREATE OR REPLACE FUNCTION public.photo_uses(p_photo_id uuid DEFAULT NULL::uuid)
 RETURNS TABLE(photo_id uuid, kind text, item_id text, item_label text, detail text)
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  with
    trek_names as (
      select t.id, coalesce(nullif(tt.name, ''), t.slug) as name
      from public.treks t left join public.trek_translations tt on tt.trek_id = t.id and tt.locale = public.site_language(t.site_id)
    ),
    region_names as (
      select r.id, coalesce(nullif(rt.name, ''), r.slug) as name
      from public.regions r left join public.region_translations rt on rt.region_id = r.id and rt.locale = public.site_language('ttn')
    ),
    guide_names as (
      select a.id, coalesce(nullif(at.title, ''), a.slug) as name
      from public.articles a left join public.article_translations at on at.article_id = a.id and at.locale = public.site_language(a.site_id)
    ),
    uses (photo_id, kind, item_id, item_label, detail) as (
      -- Treks
      select t.cover_photo_id, 'trek', t.id::text, n.name, 'Cover'
      from public.treks t join trek_names n on n.id = t.id where t.cover_photo_id is not null
      union all
      select t.intro_photo_id, 'trek', t.id::text, n.name, 'Introduction'
      from public.treks t join trek_names n on n.id = t.id where t.intro_photo_id is not null
      union all
      select tp.photo_id, 'trek', tp.trek_id::text, n.name, 'Gallery'
      from public.trek_photos tp join trek_names n on n.id = tp.trek_id
      union all
      select d.photo_id, 'trek', d.trek_id::text, n.name, 'Day ' || (d.position + 1)
      from public.trek_days d join trek_names n on n.id = d.trek_id where d.photo_id is not null
      union all
      select ids.id, 'trek', tt.trek_id::text, n.name, 'In the text'
      from public.trek_translations tt join trek_names n on n.id = tt.trek_id
      cross join lateral public.photo_ids_in(to_jsonb(tt)) as ids (id)
      union all
      select ids.id, 'trek', d.trek_id::text, n.name, 'Day ' || (d.position + 1) || ' text'
      from public.trek_day_translations dt
      join public.trek_days d on d.id = dt.day_id
      join trek_names n on n.id = d.trek_id
      cross join lateral public.photo_ids_in(to_jsonb(dt)) as ids (id)
      union all
      select tt.share_photo_id, 'trek', tt.trek_id::text, n.name, 'Share photo'
      from public.trek_translations tt join trek_names n on n.id = tt.trek_id where tt.share_photo_id is not null

      -- Regions
      union all
      select r.cover_photo_id, 'region', r.id::text, n.name, 'Cover'
      from public.regions r join region_names n on n.id = r.id where r.cover_photo_id is not null
      union all
      select rp.photo_id, 'region', rp.region_id::text, n.name, 'Gallery'
      from public.region_photos rp join region_names n on n.id = rp.region_id
      union all
      select ids.id, 'region', rt.region_id::text, n.name, 'In the text'
      from public.region_translations rt join region_names n on n.id = rt.region_id
      cross join lateral public.photo_ids_in(to_jsonb(rt)) as ids (id)
      union all
      select rt.share_photo_id, 'region', rt.region_id::text, n.name, 'Share photo'
      from public.region_translations rt join region_names n on n.id = rt.region_id where rt.share_photo_id is not null

      -- Travel guides
      union all
      select a.cover_photo_id, 'guide', a.id::text, n.name, 'Cover'
      from public.articles a join guide_names n on n.id = a.id where a.cover_photo_id is not null
      union all
      select sp.photo_id, 'guide', s.article_id::text, n.name, 'Section ' || (s.position + 1)
      from public.article_section_photos sp
      join public.article_sections s on s.id = sp.section_id
      join guide_names n on n.id = s.article_id
      union all
      select ids.id, 'guide', s.article_id::text, n.name, 'Section ' || (s.position + 1) || ' text'
      from public.article_sections s
      left join public.article_section_translations st on st.section_id = s.id
      join guide_names n on n.id = s.article_id
      cross join lateral public.photo_ids_in(jsonb_build_array(s.settings, st.content)) as ids (id)
      union all
      select ids.id, 'guide', at.article_id::text, n.name, 'In the text'
      from public.article_translations at join guide_names n on n.id = at.article_id
      cross join lateral public.photo_ids_in(to_jsonb(at)) as ids (id)
      union all
      select at.share_photo_id, 'guide', at.article_id::text, n.name, 'Share photo'
      from public.article_translations at join guide_names n on n.id = at.article_id where at.share_photo_id is not null

      -- Fixed pages
      union all
      select p.photo_id, 'page', p.slug, p.slug, 'Top photo'
      from public.site_pages p where p.photo_id is not null
      union all
      select pp.photo_id, 'page', pp.page_slug, pp.page_slug, 'Photo ' || pp.position
      from public.site_page_photos pp
      union all
      select ids.id, 'page', p.slug, p.slug, 'In the text'
      from public.site_pages p cross join lateral public.photo_ids_in(p.content) as ids (id)
      union all
      select ids.id, 'page', pt.slug, pt.slug, 'In the text (' || pt.locale || ')'
      from public.site_page_translations pt cross join lateral public.photo_ids_in(pt.content) as ids (id)
      union all
      select p.share_photo_id, 'page', p.slug, p.slug, 'Share photo'
      from public.site_pages p where p.share_photo_id is not null

      -- Adventures
      union all
      select a.photo_id, 'adventure', a.id::text, a.title, 'Card photo'
      from public.adventures a where a.photo_id is not null
      union all
      select ids.id, 'adventure', 'section', 'Section text', 'In the text'
      from public.adventure_section s cross join lateral public.photo_ids_in(s.steps) as ids (id)

      -- People
      union all
      select a.photo_id, 'author', a.id::text, a.name, 'Author photo'
      from public.authors a where a.photo_id is not null
      union all
      select g.photo_id, 'trekking_guide', g.id::text, g.name, 'Guide photo'
      from public.trekking_guides g where g.photo_id is not null
      union all
      select r.photo_id, 'review', r.id::text, r.reviewer_name, 'Reviewer photo'
      from public.reviews r where r.photo_id is not null
      union all
      select rp.photo_id, 'review', r.id::text, r.reviewer_name, 'Photo in the review'
      from public.review_photos rp join public.reviews r on r.id = rp.review_id

      -- Company (Site settings)
      union all
      select s.certificate_photo_id, 'settings', 'settings', 'Site settings', 'Licence scan'
      from public.site_settings s where s.certificate_photo_id is not null
      union all
      select s.pan_certificate_photo_id, 'settings', 'settings', 'Site settings', 'PAN certificate scan'
      from public.site_settings s where s.pan_certificate_photo_id is not null
      union all
      select s.share_photo_id, 'settings', 'settings', 'Site settings', 'Share image'
      from public.site_settings s where s.share_photo_id is not null
    )
  select distinct u.photo_id, u.kind, u.item_id, u.item_label, u.detail
  from uses u
  where p_photo_id is null or u.photo_id = p_photo_id;
$function$;

-- A trek's or guide's own slug is its main-language address: its redirects are in the main language.
CREATE OR REPLACE FUNCTION public.remember_old_slug()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  redirect_kind text := tg_argv[0];
  -- Treks have a website; regions and travel guides are Travel To Nepal's for now.
  redirect_site text := coalesce(to_jsonb(new) ->> 'site_id', 'ttn');
begin
  if tg_op = 'UPDATE' and new.slug is distinct from old.slug then
    insert into public.slug_redirects (site_id, kind, locale, old_slug, target_id)
    values (redirect_site, redirect_kind, public.site_language(redirect_site), old.slug, new.id)
    on conflict (site_id, kind, locale, old_slug) do update set target_id = excluded.target_id, created_at = now();
  end if;

  delete from public.slug_redirects
  where site_id = redirect_site and kind = redirect_kind and locale = public.site_language(redirect_site) and old_slug = new.slug;
  return new;
end;
$function$;


-- ---------------------------------------------------------------------------------------------------------------
-- 6. Website views (create or replace: same columns in the same order, new ones only at the end, grants kept)

-- Main-language rows only: a guide's or region's reference to a trek is its main slug.
create or replace view public.published_trek_slugs as
 SELECT tr.id,
    tr.slug,
    t.locale
   FROM treks tr
     JOIN trek_translations t ON t.trek_id = tr.id
  WHERE (EXISTS ( SELECT 1
           FROM region_translations rt
          WHERE rt.region_id = tr.region_id AND (rt.locale = t.locale OR rt.locale = 'en'::text))) AND tr.status = 'published'::trek_status AND tr.site_id = web_site_id() AND t.locale = site_language(tr.site_id);

-- A row per language: the main one, and each other one once published, at its own address.
create or replace view public.web_treks as
 SELECT tr.id,
    COALESCE(t.slug, tr.slug) AS slug,
    t.locale,
    t.name,
    t.summary,
    t.card_badge,
    t.season_label,
    tr.days,
    tr.difficulty,
    tr.max_altitude_m,
    tr.seasons,
    tr.tags,
    tr.is_popular,
    tr.has_fixed_dates,
    tr.price_from_usd,
    r.slug AS region_slug,
    rt.name AS region_name,
    p.id AS cover_id,
    p.width AS cover_width,
    p.height AS cover_height,
    p.variant_widths AS cover_variant_widths,
    p.placeholder AS cover_placeholder,
    p.place AS cover_place,
    tr.updated_at,
    (EXISTS ( SELECT 1
           FROM trek_days d
          WHERE d.trek_id = tr.id)) AS has_page,
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('slug', o.slug, 'name', ot.name) ORDER BY x."position") AS jsonb_agg
           FROM ( SELECT tr.region_id,
                    0 AS "position"
                UNION ALL
                 SELECT rr.region_id,
                    rr."position"
                   FROM trek_regions rr
                  WHERE rr.trek_id = tr.id) x
             JOIN regions o ON o.id = x.region_id
             CROSS JOIN LATERAL ( SELECT rtx.name
                   FROM region_translations rtx
                  WHERE rtx.region_id = o.id AND (rtx.locale = t.locale OR rtx.locale = 'en'::text)
                  ORDER BY (rtx.locale = t.locale) DESC
                 LIMIT 1) ot), '[]'::jsonb) AS route_regions,
    p.file_name AS cover_file_name,
    COALESCE(tr.published_at, tr.created_at) AS published_at,
    p.alt_text AS cover_alt_text,
    p.description AS cover_caption,
    tr.price_from_usd AS price_from,
    site_currency(tr.site_id) AS currency,
    tr.slug AS main_slug
   FROM treks tr
     JOIN trek_translations t ON t.trek_id = tr.id
     JOIN regions r ON r.id = tr.region_id
     CROSS JOIN LATERAL ( SELECT rtx.name
           FROM region_translations rtx
          WHERE rtx.region_id = r.id AND (rtx.locale = t.locale OR rtx.locale = 'en'::text)
          ORDER BY (rtx.locale = t.locale) DESC
         LIMIT 1) rt
     LEFT JOIN photos p ON p.id = tr.cover_photo_id
  WHERE tr.status = 'published'::trek_status AND tr.site_id = web_site_id() AND (t.locale = site_language(tr.site_id) OR t.is_published AND t.locale = ANY (site_languages(tr.site_id)));

-- As web_treks: one row per published language; similar_slugs and guide_slugs stay main slugs.
create or replace view public.web_trek_pages as
 SELECT tr.id,
    COALESCE(t.slug, tr.slug) AS slug,
    t.locale,
    t.headline,
    t.short_name,
    t.seo_title,
    t.seo_description,
    t.category,
    t.protected_area,
    t.current_season,
    t.days_note,
    tr.grade,
    t.high_point,
    t.optional_high_point,
    tr.optional_high_point_m,
    t.introduction,
    t.photo_badges,
    t.highlights_heading,
    t.highlights,
    t.suitability_intro,
    t.suitability_points,
    t.itinerary_intro,
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('place', dt.place, 'high_place', dt.high_place, 'title', dt.title, 'subtitle', dt.subtitle, 'duration', dt.duration, 'altitude_m', d.altitude_m, 'sleep_altitude_m', d.sleep_altitude_m, 'is_high_point', d.is_high_point, 'description', dt.description, 'region_slug', dr.slug, 'photo',
                CASE
                    WHEN ph.id IS NULL THEN NULL::jsonb
                    ELSE jsonb_build_object('cover_id', ph.id, 'cover_width', ph.width, 'cover_height', ph.height, 'cover_variant_widths', ph.variant_widths, 'cover_file_name', ph.file_name, 'cover_placeholder', ph.placeholder, 'cover_place', ph.place, 'cover_alt_text', ph.alt_text, 'cover_caption', ph.description)
                END) ORDER BY d."position") AS jsonb_agg
           FROM trek_days d
             JOIN trek_day_translations dt ON dt.day_id = d.id AND dt.locale = t.locale
             LEFT JOIN photos ph ON ph.id = d.photo_id
             LEFT JOIN regions dr ON dr.id = d.region_id
          WHERE d.trek_id = tr.id), '[]'::jsonb) AS days,
    t.guides_intro,
    t.included,
    t.excluded,
    tr.meal_budget_min_usd,
    tr.meal_budget_max_usd,
    t.meal_trail_tips,
    t.meal_teahouse_notes,
    t.start_finish,
    tr.distance_km,
    t.daily_walking,
    t.guide_ratio,
    t.accommodation,
    t.transport,
    t.trek_start,
    tr.map_place,
    tr.my_maps_id,
    t.packing_intro,
    t.packing_groups,
    t.know_heading,
    COALESCE(( SELECT jsonb_agg(topic.item || jsonb_build_object('photo',
                CASE
                    WHEN ph.id IS NULL THEN NULL::jsonb
                    ELSE jsonb_build_object('cover_id', ph.id, 'cover_width', ph.width, 'cover_height', ph.height, 'cover_variant_widths', ph.variant_widths, 'cover_file_name', ph.file_name, 'cover_placeholder', ph.placeholder, 'cover_place', ph.place, 'cover_alt_text', ph.alt_text, 'cover_caption', ph.description)
                END) ORDER BY topic."position") AS jsonb_agg
           FROM jsonb_array_elements(
                CASE
                    WHEN jsonb_typeof(t.know_topics) = 'array'::text THEN t.know_topics
                    ELSE '[]'::jsonb
                END) WITH ORDINALITY topic(item, "position")
             LEFT JOIN photos ph ON ph.id =
                CASE
                    WHEN (topic.item ->> 'photoId'::text) ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'::text THEN (topic.item ->> 'photoId'::text)::uuid
                    ELSE NULL::uuid
                END), '[]'::jsonb) AS know_topics,
    t.faqs,
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('label', pt.label, 'short_label', pt.short_label, 'price_usd', gp.price_usd, 'price', gp.price_usd, 'team', pt.team, 'is_default', gp.is_default) ORDER BY gp."position") AS jsonb_agg
           FROM trek_group_prices gp
             JOIN trek_group_price_translations pt ON pt.price_id = gp.id AND pt.locale = t.locale
          WHERE gp.trek_id = tr.id), '[]'::jsonb) AS group_prices,
    tr.has_fixed_dates,
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('start_date', dep.start_date, 'status', dep.status, 'note', COALESCE(dn.note, ''::text)) ORDER BY dep.start_date) AS jsonb_agg
           FROM trek_departures dep
             LEFT JOIN trek_departure_translations dn ON dn.departure_id = dep.id AND dn.locale = t.locale
          WHERE dep.trek_id = tr.id AND dep.start_date >= (now() AT TIME ZONE 'Asia/Kathmandu'::text)::date), '[]'::jsonb) AS departures,
    ARRAY( SELECT w.slug
           FROM trek_similar s
             JOIN treks w ON w.id = s.similar_trek_id AND w.status = 'published'::trek_status
          WHERE s.trek_id = tr.id
          ORDER BY s."position") AS similar_slugs,
    tr.hidden_shared_sections,
    ( SELECT array_agg(m.rating ORDER BY m.month) AS array_agg
           FROM ( SELECT month.month,
                    max(r.month_ratings[month.month]) AS rating
                   FROM generate_series(1, 12) month(month)
                     CROSS JOIN ( SELECT tr.region_id
                        UNION ALL
                         SELECT rr.region_id
                           FROM trek_regions rr
                          WHERE rr.trek_id = tr.id) route
                     JOIN regions r ON r.id = route.region_id
                  GROUP BY month.month) m) AS region_month_ratings,
    tr.section_order,
    sh.id AS share_id,
    sh.variant_widths AS share_variant_widths,
    sh.place AS share_place,
    tr.pdf_map_path,
    t.intro_heading,
    t.overview_heading,
    t.regions_heading,
    t.suitability_heading,
    t.itinerary_heading,
    t.inclusions_heading,
    t.guides_heading,
    t.elevation_heading,
    t.route_map_heading,
    t.pricing_heading,
    t.pricing_intro,
    t.packing_heading,
    t.know_intro,
    t.faq_heading,
    t.similar_heading,
    t.similar_intro,
    sh.file_name AS share_file_name,
    sh.alt_text AS share_alt_text,
    sh.description AS share_caption,
    t.packing_line,
    t.route_map_line,
    t.months_line,
    ( SELECT a.slug
           FROM articles a
          WHERE a.id = tr.featured_article_id AND a.status = 'published'::article_status AND a.published_on <= (now() AT TIME ZONE 'Asia/Kathmandu'::text)::date) AS featured_guide_slug,
    tr.gpx_track_path,
    COALESCE(( SELECT array_agg(a.slug ORDER BY ta."position") AS array_agg
           FROM trek_articles ta
             JOIN articles a ON a.id = ta.article_id
          WHERE ta.trek_id = tr.id AND a.status = 'published'::article_status AND a.published_on <= (now() AT TIME ZONE 'Asia/Kathmandu'::text)::date), '{}'::text[]) AS guide_slugs,
    tr.meal_budget_min_usd AS meal_budget_min,
    tr.meal_budget_max_usd AS meal_budget_max,
    site_currency(tr.site_id) AS currency,
        CASE
            WHEN ip.id IS NULL THEN NULL::jsonb
            ELSE jsonb_build_object('cover_id', ip.id, 'cover_width', ip.width, 'cover_height', ip.height, 'cover_variant_widths', ip.variant_widths, 'cover_file_name', ip.file_name, 'cover_placeholder', ip.placeholder, 'cover_place', ip.place, 'cover_alt_text', ip.alt_text, 'cover_caption', ip.description)
        END AS intro_photo,
    tr.slug AS main_slug
   FROM treks tr
     JOIN trek_translations t ON t.trek_id = tr.id
     LEFT JOIN photos sh ON sh.id = t.share_photo_id
     LEFT JOIN photos ip ON ip.id = tr.intro_photo_id
  WHERE tr.status = 'published'::trek_status AND tr.site_id = web_site_id() AND (t.locale = site_language(tr.site_id) OR t.is_published AND t.locale = ANY (site_languages(tr.site_id))) AND (EXISTS ( SELECT 1
           FROM trek_days d
          WHERE d.trek_id = tr.id));

-- A row per language, as web_treks.
create or replace view public.web_travel_guides as
 SELECT a.id,
    COALESCE(t.slug, a.slug) AS slug,
    t.locale,
    t.title,
    t.card_text,
    a.topic,
    r.slug AS site_region_slug,
    a.also_on_main_site,
    a.is_featured,
    a.start_here_position,
    a.published_on,
    a.updated_on,
    t.cover_alt,
    p.id AS cover_id,
    p.width AS cover_width,
    p.height AS cover_height,
    p.variant_widths AS cover_variant_widths,
    p.placeholder AS cover_placeholder,
    p.place AS cover_place,
    COALESCE(NULLIF(au.name, ''::text), ag.name, ''::text) AS author_name,
    ARRAY( SELECT ar_r.slug
           FROM article_regions ar
             JOIN regions ar_r ON ar_r.id = ar.region_id
          WHERE ar.article_id = a.id
          ORDER BY ar_r.slug) AS region_slugs,
    t.read_minutes,
    p.file_name AS cover_file_name,
    p.alt_text AS cover_alt_text,
    p.description AS cover_caption,
    a.slug AS main_slug
   FROM articles a
     JOIN article_translations t ON t.article_id = a.id
     LEFT JOIN regions r ON r.id = a.site_region_id
     LEFT JOIN photos p ON p.id = a.cover_photo_id
     LEFT JOIN authors au ON au.id = a.author_id
     LEFT JOIN trekking_guides ag ON ag.id = au.guide_id
  WHERE a.status = 'published'::article_status AND a.site_id = web_site_id() AND (t.locale = site_language(a.site_id) OR t.is_published AND t.locale = ANY (site_languages(a.site_id))) AND a.published_on <= (now() AT TIME ZONE 'Asia/Kathmandu'::text)::date;

-- A row per language (from web_travel_guides); trek and related-guide references are main slugs.
create or replace view public.web_travel_guide_pages as
 SELECT g.id,
    g.slug,
    g.locale,
    t.title,
    t.intro,
    t.highlight_tag,
    t.updated_line,
    t.facts,
    t.seo_title,
    t.seo_description,
    a.published_on,
    a.updated_on,
    a.topic,
    a.month_ratings,
    t.month_notes,
    t.cover_alt,
    p.id AS cover_id,
    p.width AS cover_width,
    p.height AS cover_height,
    p.variant_widths AS cover_variant_widths,
    p.placeholder AS cover_placeholder,
    p.place AS cover_place,
    ( SELECT w.slug
           FROM published_trek_slugs w
          WHERE w.id = a.main_trek_id) AS main_trek_slug,
    ( SELECT w.slug
           FROM published_trek_slugs w
          WHERE w.id = a.photo_trek_id) AS photo_trek_slug,
    ( SELECT jsonb_build_object('kind', au.kind, 'name', COALESCE(NULLIF(au.name, ''::text), ag.name, ''::text), 'job_title', COALESCE(aut.job_title, ''::text), 'bio', COALESCE(NULLIF(aut.bio, ''::text), agt.bio, ''::text), 'profile_links', to_jsonb(au.profile_links), 'photo',
                CASE
                    WHEN ap.id IS NULL THEN NULL::jsonb
                    ELSE jsonb_build_object('cover_id', ap.id, 'cover_width', ap.width, 'cover_height', ap.height, 'cover_variant_widths', ap.variant_widths, 'cover_file_name', ap.file_name, 'cover_placeholder', ap.placeholder, 'cover_place', ap.place, 'cover_alt_text', ap.alt_text, 'cover_caption', ap.description)
                END) AS jsonb_build_object
           FROM authors au
             LEFT JOIN author_translations aut ON aut.author_id = au.id AND aut.locale = g.locale
             LEFT JOIN trekking_guides ag ON ag.id = au.guide_id
             LEFT JOIN trekking_guide_translations agt ON agt.guide_id = ag.id AND agt.locale = g.locale
             LEFT JOIN photos ap ON ap.id =
                CASE
                    WHEN au.kind = 'guide'::author_kind THEN ag.photo_id
                    WHEN au.photo_consent THEN au.photo_id
                    ELSE NULL::uuid
                END
          WHERE au.id = a.author_id) AS author,
    ( SELECT jsonb_build_object('name', cg.name, 'role', COALESCE(cgt.role, ''::text), 'photo',
                CASE
                    WHEN cp.id IS NULL THEN NULL::jsonb
                    ELSE jsonb_build_object('cover_id', cp.id, 'cover_width', cp.width, 'cover_height', cp.height, 'cover_variant_widths', cp.variant_widths, 'cover_file_name', cp.file_name, 'cover_placeholder', cp.placeholder, 'cover_place', cp.place, 'cover_alt_text', cp.alt_text, 'cover_caption', cp.description)
                END) AS jsonb_build_object
           FROM trekking_guides cg
             LEFT JOIN trekking_guide_translations cgt ON cgt.guide_id = cg.id AND cgt.locale = g.locale
             LEFT JOIN photos cp ON cp.id = cg.photo_id
          WHERE cg.id = a.checker_guide_id AND cg.can_fact_check AND cg.photo_consent) AS checker,
    ARRAY( SELECT rg.main_slug
           FROM article_related rel
             JOIN web_travel_guides rg ON rg.id = rel.related_article_id AND rg.locale = site_language(web_site_id())
          WHERE rel.article_id = a.id
          ORDER BY rel."position") AS related_slugs,
    g.region_slugs,
    g.read_minutes,
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('type', s.type, 'settings', s.settings, 'content', COALESCE(st.content, '{}'::jsonb), 'trek_slug', ( SELECT w.slug
                   FROM published_trek_slugs w
                  WHERE w.id = s.trek_id), 'trek_slugs', COALESCE(( SELECT jsonb_agg(w.slug ORDER BY picked."position") AS jsonb_agg
                   FROM jsonb_array_elements_text(
                        CASE
                            WHEN jsonb_typeof(s.settings -> 'trekIds'::text) = 'array'::text THEN s.settings -> 'trekIds'::text
                            ELSE '[]'::jsonb
                        END) WITH ORDINALITY picked(trek_id, "position")
                     JOIN published_trek_slugs w ON w.id::text = picked.trek_id), '[]'::jsonb), 'guides', COALESCE(( SELECT jsonb_agg(jsonb_build_object('name', sg.name, 'role', COALESCE(sgt.role, ''::text), 'quote', COALESCE(sgt.quote, ''::text), 'photo',
                        CASE
                            WHEN sp.id IS NULL THEN NULL::jsonb
                            ELSE jsonb_build_object('cover_id', sp.id, 'cover_width', sp.width, 'cover_height', sp.height, 'cover_variant_widths', sp.variant_widths, 'cover_file_name', sp.file_name, 'cover_placeholder', sp.placeholder, 'cover_place', sp.place, 'cover_alt_text', sp.alt_text, 'cover_caption', sp.description)
                        END) ORDER BY sgl."position") AS jsonb_agg
                   FROM article_section_guides sgl
                     JOIN trekking_guides sg ON sg.id = sgl.guide_id AND sg.photo_consent
                     LEFT JOIN trekking_guide_translations sgt ON sgt.guide_id = sg.id AND sgt.locale = g.locale
                     LEFT JOIN photos sp ON sp.id = sg.photo_id
                  WHERE sgl.section_id = s.id), '[]'::jsonb), 'photos', COALESCE(( SELECT jsonb_agg(jsonb_build_object('cover_id', ph.id, 'cover_width', ph.width, 'cover_height', ph.height, 'cover_variant_widths', ph.variant_widths, 'cover_file_name', ph.file_name, 'cover_placeholder', ph.placeholder, 'cover_place', ph.place, 'cover_alt_text', ph.alt_text, 'cover_caption', ph.description) ORDER BY spl."position") AS jsonb_agg
                   FROM article_section_photos spl
                     JOIN photos ph ON ph.id = spl.photo_id
                  WHERE spl.section_id = s.id), '[]'::jsonb), 'days', COALESCE(
                CASE
                    WHEN s.type::text = 'altitude'::text THEN ( SELECT jsonb_agg(jsonb_build_object('place', dt.place, 'high_place', dt.high_place, 'title', dt.title, 'subtitle', dt.subtitle, 'duration', dt.duration, 'altitude_m', d.altitude_m, 'sleep_altitude_m', d.sleep_altitude_m, 'is_high_point', d.is_high_point, 'day_number', d."position" + 1, 'description', dt.description) ORDER BY d."position") AS jsonb_agg
                       FROM trek_days d
                         JOIN trek_day_translations dt ON dt.day_id = d.id AND dt.locale = g.locale
                      WHERE d.trek_id = s.trek_id AND (EXISTS ( SELECT 1
                               FROM published_trek_slugs w
                              WHERE w.id = d.trek_id)))
                    ELSE ( SELECT jsonb_agg(jsonb_build_object('place', dt.place, 'high_place', dt.high_place, 'title', dt.title, 'subtitle', dt.subtitle, 'duration', dt.duration, 'altitude_m', d.altitude_m, 'sleep_altitude_m', d.sleep_altitude_m, 'is_high_point', d.is_high_point, 'day_number', d."position" + 1, 'description', dt.description) ORDER BY picked."position") AS jsonb_agg
                       FROM jsonb_array_elements_text(
                            CASE
                                WHEN jsonb_typeof(s.settings -> 'dayIds'::text) = 'array'::text THEN s.settings -> 'dayIds'::text
                                ELSE '[]'::jsonb
                            END) WITH ORDINALITY picked(day_id, "position")
                         JOIN trek_days d ON d.id::text = picked.day_id
                         JOIN trek_day_translations dt ON dt.day_id = d.id AND dt.locale = g.locale
                      WHERE (EXISTS ( SELECT 1
                               FROM published_trek_slugs w
                              WHERE w.id = d.trek_id)))
                END, '[]'::jsonb)) ORDER BY s."position") AS jsonb_agg
           FROM article_sections s
             LEFT JOIN article_section_translations st ON st.section_id = s.id AND st.locale = g.locale
          WHERE s.article_id = a.id), '[]'::jsonb) AS sections,
    sh.id AS share_id,
    sh.variant_widths AS share_variant_widths,
    sh.place AS share_place,
    t.help_heading,
    t.help_text,
    t.help_message,
    p.file_name AS cover_file_name,
    sh.file_name AS share_file_name,
    a.show_sidebar,
    p.alt_text AS cover_alt_text,
    p.description AS cover_caption,
    sh.alt_text AS share_alt_text,
    sh.description AS share_caption,
    g.main_slug
   FROM web_travel_guides g
     JOIN articles a ON a.id = g.id
     JOIN article_translations t ON t.article_id = a.id AND t.locale = g.locale
     LEFT JOIN photos p ON p.id = a.cover_photo_id
     LEFT JOIN photos sh ON sh.id = t.share_photo_id;

-- An old address leads to the same page in the same language.
create or replace view public.web_redirects as
 SELECT DISTINCT 'trek'::text AS kind,
    s.old_slug AS from_slug,
    w.slug AS to_slug,
    s.locale
   FROM slug_redirects s
     JOIN web_treks w ON w.id = s.target_id AND w.locale = s.locale AND w.has_page
  WHERE s.kind = 'trek'::text AND s.site_id = web_site_id()
UNION
 SELECT DISTINCT 'region'::text AS kind,
    s.old_slug AS from_slug,
    w.slug AS to_slug,
    s.locale
   FROM slug_redirects s
     JOIN web_regions w ON w.id = s.target_id AND w.locale = s.locale AND w.has_page
  WHERE s.kind = 'region'::text AND s.site_id = web_site_id()
UNION
 SELECT DISTINCT 'guide'::text AS kind,
    s.old_slug AS from_slug,
    w.slug AS to_slug,
    s.locale
   FROM slug_redirects s
     JOIN web_travel_guides w ON w.id = s.target_id AND w.locale = s.locale
  WHERE s.kind = 'guide'::text AND s.site_id = web_site_id();

-- A row per person and language the website offers (filter by locale).
create or replace view public.web_about_team as
 SELECT 'office'::text AS team_group,
    a.id,
    a.name,
    t.job_title AS role,
    'Kathmandu office'::text AS place,
    '{}'::text[] AS languages,
    0 AS sort_group,
    0 AS years_guiding,
    p.id AS cover_id,
    p.width AS cover_width,
    p.height AS cover_height,
    p.variant_widths AS cover_variant_widths,
    p.placeholder AS cover_placeholder,
    p.place AS cover_place,
    p.file_name AS cover_file_name,
    p.alt_text AS cover_alt_text,
    p.description AS cover_caption,
    t.locale
   FROM authors a
     JOIN author_translations t ON t.author_id = a.id AND t.locale = ANY (site_languages(web_site_id()))
     LEFT JOIN photos p ON p.id = a.photo_id
  WHERE a.kind = 'office'::author_kind AND a.show_on_about AND a.photo_consent AND a.site_id = web_site_id()
UNION ALL
 SELECT 'guides'::text AS team_group,
    g.id,
    g.name,
    gt.role,
    concat_ws(', '::text, NULLIF(g.home_village, ''::text), NULLIF(g.home_district, ''::text)) AS place,
    g.languages,
    1 AS sort_group,
    COALESCE(g.years_guiding::integer, 0) AS years_guiding,
    p.id AS cover_id,
    p.width AS cover_width,
    p.height AS cover_height,
    p.variant_widths AS cover_variant_widths,
    p.placeholder AS cover_placeholder,
    p.place AS cover_place,
    p.file_name AS cover_file_name,
    p.alt_text AS cover_alt_text,
    p.description AS cover_caption,
    gt.locale
   FROM trekking_guides g
     JOIN trekking_guide_translations gt ON gt.guide_id = g.id AND gt.locale = ANY (site_languages(web_site_id()))
     LEFT JOIN photos p ON p.id = g.photo_id
  WHERE g.show_on_about AND g.photo_consent AND g.site_id = web_site_id();

-- Reviews stay word for word; the trek's name in each published language is in trek_names (trek_slug is the main slug).
create or replace view public.web_reviews as
 SELECT r.id,
    r.source,
    r.url,
    r.reviewer_name,
    r.reviewer_country,
    r.rating,
    r.title,
    r.quote,
    r.reviewed_on,
    tr.slug AS trek_slug,
    t.name AS trek_name,
    p.id AS photo_id,
    p.variant_widths AS photo_variant_widths,
    p.placeholder AS photo_placeholder,
    p.file_name AS photo_file_name,
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('cover_id', rp_p.id, 'cover_width', rp_p.width, 'cover_height', rp_p.height, 'cover_variant_widths', rp_p.variant_widths, 'cover_file_name', rp_p.file_name, 'cover_placeholder', rp_p.placeholder, 'cover_place', rp_p.place, 'cover_alt_text', rp_p.alt_text, 'cover_caption', rp_p.description) ORDER BY rp."position") AS jsonb_agg
           FROM review_photos rp
             JOIN photos rp_p ON rp_p.id = rp.photo_id
          WHERE rp.review_id = r.id), '[]'::jsonb) AS photos,
    COALESCE(( SELECT jsonb_object_agg(tn.locale, tn.name) AS jsonb_object_agg
           FROM trek_translations tn
          WHERE tn.trek_id = tr.id AND (tn.locale = site_language(tr.site_id) OR tn.is_published AND tn.locale = ANY (site_languages(tr.site_id)))), '{}'::jsonb) AS trek_names
   FROM reviews r
     LEFT JOIN treks tr ON tr.id = r.trek_id AND tr.status = 'published'::trek_status AND tr.site_id = web_site_id()
     LEFT JOIN trek_translations t ON t.trek_id = tr.id AND t.locale = site_language(web_site_id())
     LEFT JOIN photos p ON p.id = r.photo_id
  WHERE r.is_shown AND r.site_id = web_site_id();

-- A row per fixed page and language: the main language from site_pages, the others once published.
create or replace view public.web_site_pages as
 SELECT s.slug,
    x.eyebrow,
    x.heading,
    x.intro,
    x.seo_title,
    x.seo_description,
    x.seo_keyword,
    x.content,
    x.updated_at,
    p.id AS cover_id,
    p.width AS cover_width,
    p.height AS cover_height,
    p.variant_widths AS cover_variant_widths,
    p.placeholder AS cover_placeholder,
    p.place AS cover_place,
    fa.name AS founder_name,
    ft.job_title AS founder_role,
        CASE
            WHEN fa.photo_consent THEN fp.id
            ELSE NULL::uuid
        END AS founder_photo_id,
        CASE
            WHEN fa.photo_consent THEN fp.variant_widths
            ELSE NULL::integer[]
        END AS founder_photo_variant_widths,
        CASE
            WHEN fa.photo_consent THEN fp.placeholder
            ELSE NULL::text
        END AS founder_photo_placeholder,
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('id', sp.id, 'width', sp.width, 'height', sp.height, 'variant_widths', sp.variant_widths, 'file_name', sp.file_name, 'placeholder', sp.placeholder, 'place', sp.place, 'alt_text', sp.alt_text, 'caption', sp.description, 'position', pp."position") ORDER BY pp."position") AS jsonb_agg
           FROM site_page_photos pp
             JOIN photos sp ON sp.id = pp.photo_id
          WHERE pp.site_id = s.site_id AND pp.page_slug = s.slug), '[]'::jsonb) AS story_photos,
    sh.id AS share_id,
    sh.variant_widths AS share_variant_widths,
    sh.place AS share_place,
    p.file_name AS cover_file_name,
        CASE
            WHEN fa.photo_consent THEN fp.file_name
            ELSE NULL::text
        END AS founder_photo_file_name,
    sh.file_name AS share_file_name,
    s.created_at AS published_at,
    p.alt_text AS cover_alt_text,
    p.description AS cover_caption,
    sh.alt_text AS share_alt_text,
    sh.description AS share_caption,
    x.locale
   FROM site_pages s
     CROSS JOIN LATERAL ( SELECT site_language(s.site_id) AS locale, s.eyebrow, s.heading, s.intro, s.seo_title, s.seo_description, s.seo_keyword, s.content, s.updated_at
        UNION ALL
         SELECT pt.locale, pt.eyebrow, pt.heading, pt.intro, pt.seo_title, pt.seo_description, pt.seo_keyword, pt.content, pt.updated_at
           FROM site_page_translations pt
          WHERE pt.site_id = s.site_id AND pt.slug = s.slug AND pt.is_published AND pt.locale = ANY (site_languages(s.site_id))) x
     LEFT JOIN photos p ON p.id = s.photo_id
     LEFT JOIN authors fa ON fa.id = s.founder_author_id
     LEFT JOIN author_translations ft ON ft.author_id = fa.id AND ft.locale = x.locale
     LEFT JOIN photos fp ON fp.id = fa.photo_id
     LEFT JOIN photos sh ON sh.id = s.share_photo_id
  WHERE s.site_id = web_site_id();

-- Fixed pages' overrides per language too.
create or replace view public.web_page_seo_overrides as
 SELECT 'page'::text AS page_kind,
    s.slug AS page_slug,
    site_language(s.site_id) AS locale,
    s.canonical_path,
    s.hide_from_google
   FROM site_pages s
  WHERE s.site_id = web_site_id() AND (s.canonical_path <> ''::text OR s.hide_from_google)
UNION ALL
 SELECT 'page'::text AS page_kind,
    pt.slug AS page_slug,
    pt.locale,
    pt.canonical_path,
    pt.hide_from_google
   FROM site_page_translations pt
  WHERE pt.site_id = web_site_id() AND pt.is_published AND pt.locale = ANY (site_languages(pt.site_id)) AND (pt.canonical_path <> ''::text OR pt.hide_from_google)
UNION ALL
 SELECT 'trek'::text AS page_kind,
    w.slug AS page_slug,
    w.locale,
    t.canonical_path,
    t.hide_from_google
   FROM trek_translations t
     JOIN web_trek_pages w ON w.id = t.trek_id AND w.locale = t.locale
  WHERE t.canonical_path <> ''::text OR t.hide_from_google
UNION ALL
 SELECT 'region'::text AS page_kind,
    w.slug AS page_slug,
    w.locale,
    t.canonical_path,
    t.hide_from_google
   FROM region_translations t
     JOIN web_region_pages w ON w.id = t.region_id AND w.locale = t.locale
  WHERE t.canonical_path <> ''::text OR t.hide_from_google
UNION ALL
 SELECT 'guide'::text AS page_kind,
    w.slug AS page_slug,
    w.locale,
    t.canonical_path,
    t.hide_from_google
   FROM article_translations t
     JOIN web_travel_guide_pages w ON w.id = t.article_id AND w.locale = t.locale
  WHERE t.canonical_path <> ''::text OR t.hide_from_google;

-- The languages the website offers, the main one first.
create or replace view public.web_site as
 SELECT s.id,
    s.kind,
    s.name,
    s.url,
    s.is_live,
    r.slug AS region_slug,
    t.slug AS home_trek_slug,
    s.language,
    s.currency,
    site_languages(s.id) AS languages
   FROM sites s
     LEFT JOIN regions r ON r.id = s.region_id
     LEFT JOIN treks t ON t.id = s.home_trek_id AND t.status = 'published'::trek_status AND (EXISTS ( SELECT 1
           FROM trek_days d
          WHERE d.trek_id = t.id))
  WHERE s.id = web_site_id();

