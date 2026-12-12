-- Structured data per language (2026-12-12).
--
-- On a website with several languages, the SEO person's own JSON-LD blocks were one list per page, so the German page
-- printed the English blocks: English names and descriptions, the English page's address, and "@id"s pointing at
-- nodes ("…/langtang-valley-trek/#trip") that the German page doesn't have. Each block now belongs to one language
-- (`locale`), and a page in a language shows only that language's blocks, never the main language's in their place.
--
-- Existing blocks become their website's main language's. A website with one language changes nothing: its blocks are
-- all in its language. Deployed websites from before read every row (`select *`) and filter by page only, so they
-- would show a German block on the English page too: deploy the websites before saving blocks in another language.

alter table public.page_schemas add column locale text references public.languages (code);

update public.page_schemas s set locale = site.language from public.sites site where site.id = s.site_id;

alter table public.page_schemas alter column locale set not null;

-- A block's place on a page is unique per website and language.
alter table public.page_schemas drop constraint page_schemas_page_position_key;
alter table public.page_schemas
  add constraint page_schemas_page_position_key
  unique nulls not distinct (site_id, locale, site_page_slug, trek_id, region_id, article_id, position);

drop function public.save_page_schemas(text, text, jsonb, text);

-- Replaces one page's blocks in one language on website p_site_id with p_schemas ([{ label, data, is_shown }], in
-- order), as the admin (Row Level Security applies). p_page_kind: 'page' (p_page_key a site page slug), 'trek',
-- 'region' or 'guide' (an id). p_locale: one of the website's languages (22023 otherwise); left out, the main one, so
-- an admin deployed before keeps saving the main language's. A trek or travel guide of another website, and a region
-- on a region website, fail like a missing page (23503).
create function public.save_page_schemas(p_page_kind text, p_page_key text, p_schemas jsonb, p_site_id text default 'ttn', p_locale text default null)
returns void
language plpgsql
set search_path = ''
as $$
declare
  v_site_page text := case when p_page_kind = 'page' then p_page_key end;
  v_trek uuid := case when p_page_kind = 'trek' then p_page_key::uuid end;
  v_region uuid := case when p_page_kind = 'region' then p_page_key::uuid end;
  v_article uuid := case when p_page_kind = 'guide' then p_page_key::uuid end;
  v_locale text := coalesce(p_locale, public.site_language(p_site_id));
begin
  if num_nonnulls(v_site_page, v_trek, v_region, v_article) <> 1 then
    raise exception 'Unknown page %', p_page_kind using errcode = '22023';
  end if;

  if not v_locale = any (public.site_languages(p_site_id)) then
    raise exception 'The website has no language %', v_locale using errcode = '22023';
  end if;

  if v_region is not null and not exists (select 1 from public.sites s where s.id = p_site_id and s.kind = 'main') then
    raise exception 'Region pages are on the main website' using errcode = '23503';
  end if;

  delete from public.page_schemas s
  where s.site_id = p_site_id
    and s.locale = v_locale
    and s.site_page_slug is not distinct from v_site_page
    and s.trek_id is not distinct from v_trek
    and s.region_id is not distinct from v_region
    and s.article_id is not distinct from v_article;

  -- A page that no longer exists (or is another website's) fails here (foreign key, 23503).
  insert into public.page_schemas (site_id, locale, site_page_slug, trek_id, region_id, article_id, position, label, data, is_shown, updated_by)
  select p_site_id, v_locale, v_site_page, v_trek, v_region, v_article, item.position::smallint, item.value ->> 'label', item.value -> 'data',
    (item.value ->> 'is_shown')::boolean, auth.uid()
  from jsonb_array_elements(p_schemas) with ordinality as item(value, position);
end;
$$;

revoke execute on function public.save_page_schemas(text, text, jsonb, text, text) from public, anon;
grant execute on function public.save_page_schemas(text, text, jsonb, text, text) to authenticated;

-- The same rows as before plus `locale` (at the end, so the view is replaced in place): the website shows a page's
-- blocks in the page's language only. page_slug stays the main address (a trek's or guide's treks.slug / articles.slug).
create or replace view public.web_page_schemas as
 SELECT 'page'::text AS page_kind,
    s.site_page_slug AS page_slug,
    s."position",
    s.data,
    s.locale
   FROM page_schemas s
  WHERE s.is_shown AND s.site_page_slug IS NOT NULL AND s.site_id = web_site_id()
UNION ALL
 SELECT 'trek'::text AS page_kind,
    t.slug AS page_slug,
    s."position",
    s.data,
    s.locale
   FROM page_schemas s
     JOIN treks t ON t.id = s.trek_id
  WHERE s.is_shown AND s.site_id = web_site_id() AND (EXISTS ( SELECT 1
           FROM web_trek_pages w
          WHERE w.id = t.id))
UNION ALL
 SELECT 'region'::text AS page_kind,
    r.slug AS page_slug,
    s."position",
    s.data,
    s.locale
   FROM page_schemas s
     JOIN regions r ON r.id = s.region_id
  WHERE s.is_shown AND s.site_id = web_site_id() AND (EXISTS ( SELECT 1
           FROM web_region_pages w
          WHERE w.id = r.id))
UNION ALL
 SELECT 'guide'::text AS page_kind,
    a.slug AS page_slug,
    s."position",
    s.data,
    s.locale
   FROM page_schemas s
     JOIN articles a ON a.id = s.article_id
  WHERE s.is_shown AND s.site_id = web_site_id() AND (EXISTS ( SELECT 1
           FROM web_travel_guide_pages w
          WHERE w.id = a.id));
