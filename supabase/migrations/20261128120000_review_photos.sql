-- Photos in a review (2026-11-28): the photos a reviewer posted with their Google (or Tripadvisor) review, put in the
-- photo library by an admin (there is no Google API) and shown under the review's words on the websites. Up to 10 a
-- review, in the admin's order. A photo must be the review's website's, like every photo (check_photo_website).

create table public.review_photos (
  review_id uuid not null references public.reviews (id) on delete cascade,
  photo_id uuid not null references public.photos (id) on delete restrict,
  position smallint not null check (position >= 0 and position <= 9),
  primary key (review_id, photo_id)
);

create index review_photos_photo_id_idx on public.review_photos (photo_id);

alter table public.review_photos enable row level security;
revoke all on public.review_photos from anon, authenticated;
grant select, insert, update, delete on public.review_photos to authenticated;

create policy "Admins read review photos" on public.review_photos for select to authenticated using ((select public.is_admin()));
create policy "Admins add review photos" on public.review_photos for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit review photos" on public.review_photos for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins remove review photos" on public.review_photos for delete to authenticated using ((select public.is_admin()));

-- The review's website owns its photos.
CREATE OR REPLACE FUNCTION public.photo_owner_site(p_table text, p_row jsonb)
 RETURNS text
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  case p_table
    when 'treks', 'articles', 'site_pages', 'site_page_photos', 'site_settings', 'reviews', 'authors', 'trekking_guides',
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

create trigger review_photos_same_website
before insert or update on public.review_photos
for each row execute function public.check_photo_website('photo_id');

-- The Photos screen and delete_unused_photo() see these photos as used.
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

-- save_review: `photo_ids` (an array, in order) replaces the review's photos; left out, they stay as they are.
create or replace function public.save_review(p_review_id uuid, p_review jsonb)
returns uuid
language plpgsql
set search_path to ''
as $function$
declare
  saved_id uuid;
begin
  if p_review_id is null then
    insert into public.reviews (site_id, source, url, reviewer_name, reviewer_country, rating, title, quote, reviewed_on, trek_id, is_shown, photo_id, updated_by)
    values (
      coalesce(nullif(p_review ->> 'site_id', ''), 'ttn'),
      (p_review ->> 'source')::public.review_source,
      p_review ->> 'url',
      p_review ->> 'reviewer_name',
      p_review ->> 'reviewer_country',
      (p_review ->> 'rating')::smallint,
      p_review ->> 'title',
      p_review ->> 'quote',
      (p_review ->> 'reviewed_on')::date,
      nullif(p_review ->> 'trek_id', '')::uuid,
      (p_review ->> 'is_shown')::boolean,
      nullif(p_review ->> 'photo_id', '')::uuid,
      auth.uid()
    )
    returning id into saved_id;
  else
    update public.reviews
    set source = (p_review ->> 'source')::public.review_source,
        url = p_review ->> 'url',
        reviewer_name = p_review ->> 'reviewer_name',
        reviewer_country = p_review ->> 'reviewer_country',
        rating = (p_review ->> 'rating')::smallint,
        title = p_review ->> 'title',
        quote = p_review ->> 'quote',
        reviewed_on = (p_review ->> 'reviewed_on')::date,
        trek_id = nullif(p_review ->> 'trek_id', '')::uuid,
        is_shown = (p_review ->> 'is_shown')::boolean,
        photo_id = nullif(p_review ->> 'photo_id', '')::uuid,
        updated_at = now(),
        updated_by = auth.uid()
    where id = p_review_id
    returning id into saved_id;

    if saved_id is null then
      raise exception 'Review not found' using errcode = 'P0002';
    end if;
  end if;

  if jsonb_typeof(p_review -> 'photo_ids') = 'array' then
    delete from public.review_photos where review_id = saved_id;
    insert into public.review_photos (review_id, photo_id, position)
    select saved_id, photo.value::uuid, (photo.ordinality - 1)::smallint
    from jsonb_array_elements_text(p_review -> 'photo_ids') with ordinality as photo (value, ordinality);
  end if;

  return saved_id;
end;
$function$;

-- The websites get each review's photos (cover_* keys, as other photo lists, read with readCoverPhoto).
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
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('cover_id', rp_p.id, 'cover_width', rp_p.width, 'cover_height', rp_p.height, 'cover_variant_widths', rp_p.variant_widths, 'cover_file_name', rp_p.file_name, 'cover_placeholder', rp_p.placeholder, 'cover_place', rp_p.place, 'cover_alt_text', rp_p.alt_text, 'cover_caption', rp_p.description) ORDER BY rp.position) AS jsonb_agg
           FROM review_photos rp
             JOIN photos rp_p ON rp_p.id = rp.photo_id
          WHERE rp.review_id = r.id), '[]'::jsonb) AS photos
   FROM reviews r
     LEFT JOIN treks tr ON tr.id = r.trek_id AND tr.status = 'published'::trek_status AND tr.site_id = web_site_id()
     LEFT JOIN trek_translations t ON t.trek_id = tr.id AND t.locale = site_language(web_site_id())
     LEFT JOIN photos p ON p.id = r.photo_id
  WHERE r.is_shown AND r.site_id = web_site_id();
