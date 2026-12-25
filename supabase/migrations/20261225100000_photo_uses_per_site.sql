-- Where photos are used, faster and only when asked (decided 2026-12-25). photo_uses() read the text of every trek,
-- guide and page of every website (1.1 s on average on the busy database), and "Choose a photo" ran it for every search.
--
--   1. photo_uses(p_photo_id, p_site_id): with a website, only that website's texts are read. A photo is only ever used
--      on its own website (check_photo_website), so the answer is the same. Without one, everything as before:
--      delete_unused_photo() keeps asking that way.
--   2. search_library_photos() no longer counts uses: use_count is null ("not known", no badge). The column stays for
--      the admin that is live while this is applied; the window's large preview says where a photo is used.

drop function public.photo_uses(uuid);

create function public.photo_uses(p_photo_id uuid default null, p_site_id text default null)
returns table (photo_id uuid, kind text, item_id text, item_label text, detail text)
language sql
stable
set search_path = ''
as $function$
  with
    trek_names as (
      select t.id, coalesce(nullif(tt.name, ''), t.slug) as name
      from public.treks t left join public.trek_translations tt on tt.trek_id = t.id and tt.locale = public.site_language(t.site_id)
      where (p_site_id is null or t.site_id = p_site_id)
    ),
    region_names as (
      select r.id, coalesce(nullif(rt.name, ''), r.slug) as name
      from public.regions r left join public.region_translations rt on rt.region_id = r.id and rt.locale = public.site_language('ttn')
      where p_site_id is null or p_site_id = 'ttn'
    ),
    guide_names as (
      select a.id, coalesce(nullif(at.title, ''), a.slug) as name
      from public.articles a left join public.article_translations at on at.article_id = a.id and at.locale = public.site_language(a.site_id)
      where (p_site_id is null or a.site_id = p_site_id)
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
      union all
      select rv.cover_photo_id, 'trek', rv.trek_id::text, n.name, 'Video review cover'
      from public.trek_review_videos rv join trek_names n on n.id = rv.trek_id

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
      where jsonb_path_exists(st.content, 'strict $.**.photoId') or jsonb_path_exists(s.settings, 'strict $.**.photoId')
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
      where (p_site_id is null or p.site_id = p_site_id)
      union all
      select ids.id, 'page', pt.slug, pt.slug, 'In the text (' || pt.locale || ')'
      from public.site_page_translations pt cross join lateral public.photo_ids_in(pt.content) as ids (id)
      where (p_site_id is null or pt.site_id = p_site_id)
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
      where (p_site_id is null or s.site_id = p_site_id)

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
  where (p_photo_id is null or u.photo_id = p_photo_id)
    and (p_site_id is null or u.photo_id in (select p.id from public.photos p where p.site_id = p_site_id));
$function$;

revoke execute on function public.photo_uses(uuid, text) from public, anon;
grant execute on function public.photo_uses(uuid, text) to authenticated, service_role;

create or replace function public.search_library_photos(p_query text DEFAULT ''::text, p_region_id uuid DEFAULT NULL::uuid, p_trek_id uuid DEFAULT NULL::uuid, p_limit integer DEFAULT 40, p_offset integer DEFAULT 0, p_site_id text DEFAULT 'ttn'::text)
 RETURNS TABLE(id uuid, width integer, height integer, variant_widths integer[], file_name text, placeholder text, place text, alt_text text, description text, original_name text, use_count integer)
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  with
    pattern as (
      -- % and _ in what was typed are searched for as themselves.
      select '%' || replace(replace(replace(btrim(coalesce(p_query, '')), '\', '\\'), '%', '\%'), '_', '\_') || '%' as value
    ),
    trek_photo_ids as (
      select t.cover_photo_id as photo_id from public.treks t where t.id = p_trek_id and t.cover_photo_id is not null
      union
      select tp.photo_id from public.trek_photos tp where tp.trek_id = p_trek_id
    ),
    page as (
      select p.*
      from public.photos p, pattern
      where cardinality(p.variant_widths) > 0
        and p.site_id = p_site_id
        and (btrim(coalesce(p_query, '')) = ''
          or p.place ilike pattern.value
          or p.alt_text ilike pattern.value
          or p.description ilike pattern.value
          or p.file_name ilike pattern.value
          or p.original_name ilike pattern.value)
        and (p_region_id is null or p.region_id = p_region_id)
        and (p_trek_id is null or p.id in (select photo_id from trek_photo_ids))
      order by p.created_at desc, p.id
      limit least(greatest(p_limit, 1), 100)
      offset greatest(p_offset, 0)
    )
  select page.id, page.width, page.height, page.variant_widths, page.file_name, page.placeholder, page.place,
         page.alt_text, page.description, page.original_name, null::integer
  from page
  order by page.created_at desc, page.id;
$function$;
