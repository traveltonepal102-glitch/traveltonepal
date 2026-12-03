-- Video reviews (2026-12-03): YouTube videos in which trekkers talk about their trek, shown above the Google reviews
-- on every website's trek pages, and on Travel To Nepal's home page for those an admin picks. Each trek has its own,
-- in order, edited in the trek editor's "Video reviews" section and saved by save_trek (review_videos). Each names a
-- video of the library (videos), a cover photo of the trek's website (check_photo_website; nothing loads from YouTube
-- before the visitor allows it), the trekker's name, and optionally their country and one line from the video, kept
-- word for word like a review (so shared by every language). The home page's picks and their order are saved on the
-- Reviews screen by save_home_review_videos.

create table public.trek_review_videos (
  id uuid primary key default gen_random_uuid(),
  trek_id uuid not null references public.treks (id) on delete cascade,
  position smallint not null check (position >= 0 and position < 30),
  youtube_id text not null references public.videos (youtube_id) on delete restrict,
  cover_photo_id uuid not null references public.photos (id) on delete restrict,
  reviewer_name text not null check (char_length(btrim(reviewer_name)) between 1 and 80),
  country text check (char_length(country) <= 60),
  quote text check (char_length(quote) <= 200),
  show_on_home boolean not null default false,
  home_position smallint check (home_position >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index trek_review_videos_trek_id_idx on public.trek_review_videos (trek_id, position);
create index trek_review_videos_cover_photo_id_idx on public.trek_review_videos (cover_photo_id);
create index trek_review_videos_youtube_id_idx on public.trek_review_videos (youtube_id);

alter table public.trek_review_videos enable row level security;
revoke all on public.trek_review_videos from anon, authenticated;
grant select, insert, update, delete on public.trek_review_videos to authenticated;

create policy "Admins read video reviews" on public.trek_review_videos for select to authenticated using ((select public.is_admin()));
create policy "Admins add video reviews" on public.trek_review_videos for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit video reviews" on public.trek_review_videos for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins remove video reviews" on public.trek_review_videos for delete to authenticated using ((select public.is_admin()));

-- The trek's website owns the cover photo.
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
    when 'trek_translations', 'trek_photos', 'trek_days', 'trek_review_videos' then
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

create trigger trek_review_videos_same_website
before insert or update on public.trek_review_videos
for each row execute function public.check_photo_website('cover_photo_id');

-- The Photos screen and delete_unused_photo() see the covers as used.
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

-- "Photos and videos › YouTube videos" and delete_unused_video() see these videos as used.
CREATE OR REPLACE FUNCTION public.video_uses(p_youtube_id text DEFAULT NULL::text)
 RETURNS TABLE(youtube_id text, kind text, item_id text, item_label text, detail text)
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  with
    trek_names as (
      select t.id, coalesce(nullif(tt.name, ''), t.slug) as name
      from public.treks t left join public.trek_translations tt on tt.trek_id = t.id and tt.locale = public.site_language(t.site_id)
    ),
    guide_names as (
      select a.id, coalesce(nullif(at.title, ''), a.slug) as name
      from public.articles a left join public.article_translations at on at.article_id = a.id and at.locale = public.site_language(a.site_id)
    ),
    uses (youtube_id, kind, item_id, item_label, detail) as (
      select v ->> 'youtubeId', 'trek', tt.trek_id::text, n.name, 'Videos'
      from public.trek_translations tt
      join trek_names n on n.id = tt.trek_id
      cross join lateral jsonb_array_elements(tt.videos) as v
      union all
      select topic ->> 'videoId', 'trek', tt.trek_id::text, n.name, 'Trek guide: ' || coalesce(nullif(topic ->> 'title', ''), 'a topic')
      from public.trek_translations tt
      join trek_names n on n.id = tt.trek_id
      cross join lateral jsonb_array_elements(tt.know_topics) as topic
      where topic ->> 'videoId' is not null
      union all
      select rv.youtube_id, 'trek', rv.trek_id::text, n.name, 'Video review'
      from public.trek_review_videos rv
      join trek_names n on n.id = rv.trek_id      union all
      select s.settings ->> 'youtubeId', 'guide', s.article_id::text, n.name, 'Section ' || (s.position + 1)
      from public.article_sections s
      join guide_names n on n.id = s.article_id
      where s.type = 'video'
    )
  select distinct u.youtube_id, u.kind, u.item_id, u.item_label, u.detail
  from uses u
  where u.youtube_id is not null and (p_youtube_id is null or u.youtube_id = p_youtube_id);
$function$;

-- save_trek: `review_videos` ([{ id?, youtube_id, cover_photo_id, reviewer_name, country, quote }], in page order).
CREATE OR REPLACE FUNCTION public.save_trek(p_trek_id uuid, p_locale text, p_trek jsonb, p_text jsonb, p_photos jsonb, p_days jsonb, p_prices jsonb, p_departures jsonb)
 RETURNS uuid
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
  saved_id uuid;
  region uuid := (p_trek ->> 'region_id')::uuid;
  price_currency text;
  typed_trek jsonb;
  typed_prices jsonb;
begin
  -- In an extra language with its own currency, the prices sent are that currency's: they are kept aside, and the
  -- main currency's (saved before) go on through the save unchanged.
  if p_trek_id is not null then
    select public.language_currency(t.site_id, p_locale) into price_currency from public.treks t where t.id = p_trek_id;
    if price_currency is distinct from (select public.site_currency(t.site_id) from public.treks t where t.id = p_trek_id) then
      typed_trek := p_trek;
      typed_prices := p_prices;
      p_trek := p_trek || (select jsonb_build_object('meal_budget_min_usd', t.meal_budget_min_usd, 'meal_budget_max_usd', t.meal_budget_max_usd) from public.treks t where t.id = p_trek_id);
      p_prices := coalesce((
        select jsonb_agg(x.price || jsonb_build_object('price', g.price_usd, 'price_usd', g.price_usd) order by x.n)
        from jsonb_array_elements(p_prices) with ordinality as x (price, n)
        left join public.trek_group_prices g on g.id::text = x.price ->> 'id'
      ), '[]'::jsonb);
    end if;
  end if;

  if jsonb_array_length(p_prices) > 10 or jsonb_array_length(p_departures) > 100 then
    raise exception 'Too many group prices or departure dates' using errcode = '22023';
  end if;

  if jsonb_array_length(coalesce(p_trek -> 'similar_trek_ids', '[]')) > 4 then
    raise exception 'A trek can suggest up to 4 similar treks' using errcode = '22023';
  end if;

  if jsonb_array_length(coalesce(p_trek -> 'article_ids', '[]')) > 5 then
    raise exception 'A trek can show up to 5 blog posts' using errcode = '22023';
  end if;

  if jsonb_array_length(coalesce(p_trek -> 'guide_ids', '[]')) > 10 then
    raise exception 'A trek can show up to 10 guides' using errcode = '22023';
  end if;

  if jsonb_array_length(coalesce(p_trek -> 'route_region_ids', '[]')) > 4 then
    raise exception 'A trek can pass through up to 4 more regions' using errcode = '22023';
  end if;

  if jsonb_array_length(coalesce(p_trek -> 'review_videos', '[]')) > 30 then
    raise exception 'A trek can show up to 30 video reviews' using errcode = '22023';
  end if;

  if jsonb_array_length(p_days) > 60 then
    raise exception 'A trek can have up to 60 days' using errcode = '22023';
  end if;

  -- A day that goes higher than where you sleep names its highest point (the altitude chart shows both). Only
  -- checked when the admin sends high_place, so an admin deployed before this migration can still save.
  if exists (
    select 1 from jsonb_array_elements(p_days) as d (day)
    where d.day ? 'high_place'
      and (d.day ->> 'sleep_altitude_m')::integer < (d.day ->> 'altitude_m')::integer
      and coalesce(btrim(d.day ->> 'high_place'), '') = ''
  ) then
    raise exception 'Name the highest point of every day that goes higher than where you sleep' using errcode = '22023';
  end if;

  if jsonb_array_length(p_photos -> 'gallery') > 30 then
    raise exception 'A trek can have up to 30 gallery photos' using errcode = '22023';
  end if;

  if p_trek_id is null then
    insert into public.treks (
      site_id, slug, region_id, status, difficulty, grade, days, max_altitude_m, distance_km,
      seasons, tags, is_popular, cover_photo_id, intro_photo_id, meal_budget_min_usd, meal_budget_max_usd, has_fixed_dates, map_place, my_maps_id, hidden_shared_sections,
      section_order, optional_high_point_m, pdf_map_path, gpx_track_path, featured_article_id, updated_by
    )
    values (
      coalesce(nullif(p_trek ->> 'site_id', ''), 'ttn'), p_trek ->> 'slug', region, (p_trek ->> 'status')::public.trek_status,
      (p_trek ->> 'difficulty')::public.trek_difficulty, (p_trek ->> 'grade')::smallint,
      (p_trek ->> 'days')::smallint, (p_trek ->> 'max_altitude_m')::integer, (p_trek ->> 'distance_km')::integer,
      array(select jsonb_array_elements_text(p_trek -> 'seasons')::public.trek_season),
      array(select jsonb_array_elements_text(p_trek -> 'tags')::public.trek_tag),
      (p_trek ->> 'is_popular')::boolean, nullif(p_trek ->> 'cover_photo_id', '')::uuid, nullif(p_trek ->> 'intro_photo_id', '')::uuid,
      (p_trek ->> 'meal_budget_min_usd')::integer, (p_trek ->> 'meal_budget_max_usd')::integer,
      coalesce((p_trek ->> 'has_fixed_dates')::boolean, false), p_trek ->> 'map_place', nullif(p_trek ->> 'my_maps_id', ''),
      array(select jsonb_array_elements_text(coalesce(p_trek -> 'hidden_shared_sections', '[]'))),
      array(select jsonb_array_elements_text(coalesce(p_trek -> 'section_order', '[]'))),
      (p_trek ->> 'optional_high_point_m')::integer, nullif(p_trek ->> 'pdf_map_path', ''), nullif(p_trek ->> 'gpx_track_path', ''),
      nullif(p_trek ->> 'featured_article_id', '')::uuid, auth.uid()
    )
    returning id into saved_id;
  else
    update public.treks
    set slug = p_trek ->> 'slug',
        region_id = region,
        status = (p_trek ->> 'status')::public.trek_status,
        difficulty = (p_trek ->> 'difficulty')::public.trek_difficulty,
        grade = (p_trek ->> 'grade')::smallint,
        days = (p_trek ->> 'days')::smallint,
        max_altitude_m = (p_trek ->> 'max_altitude_m')::integer,
        distance_km = (p_trek ->> 'distance_km')::integer,
        seasons = array(select jsonb_array_elements_text(p_trek -> 'seasons')::public.trek_season),
        tags = array(select jsonb_array_elements_text(p_trek -> 'tags')::public.trek_tag),
        is_popular = (p_trek ->> 'is_popular')::boolean,
        cover_photo_id = nullif(p_trek ->> 'cover_photo_id', '')::uuid,
        -- An admin that doesn't send it (deployed before it) keeps the saved one.
        intro_photo_id = case when p_trek ? 'intro_photo_id' then nullif(p_trek ->> 'intro_photo_id', '')::uuid else intro_photo_id end,
        meal_budget_min_usd = (p_trek ->> 'meal_budget_min_usd')::integer,
        meal_budget_max_usd = (p_trek ->> 'meal_budget_max_usd')::integer,
        has_fixed_dates = coalesce((p_trek ->> 'has_fixed_dates')::boolean, has_fixed_dates),
        map_place = p_trek ->> 'map_place',
        my_maps_id = nullif(p_trek ->> 'my_maps_id', ''),
        hidden_shared_sections = array(select jsonb_array_elements_text(coalesce(p_trek -> 'hidden_shared_sections', '[]'))),
        section_order = array(select jsonb_array_elements_text(coalesce(p_trek -> 'section_order', '[]'))),
        optional_high_point_m = (p_trek ->> 'optional_high_point_m')::integer,
        pdf_map_path = nullif(p_trek ->> 'pdf_map_path', ''),
        gpx_track_path = nullif(p_trek ->> 'gpx_track_path', ''),
        featured_article_id = nullif(p_trek ->> 'featured_article_id', '')::uuid,
        updated_at = now(),
        updated_by = auth.uid()
    where id = p_trek_id
    returning id into saved_id;

    if saved_id is null then
      raise exception 'Trek not found' using errcode = 'P0002';
    end if;
  end if;

  insert into public.trek_translations as t (
    trek_id, locale, name, summary, card_badge, photo_badges,
    start_finish, daily_walking, guide_ratio, season_label, accommodation, transport,
    introduction, highlights_heading, highlights, suitability_intro, suitability_points, itinerary_intro,
    included, excluded, meal_trail_tips, meal_teahouse_notes, packing_intro, packing_groups, faqs,
    headline, short_name, seo_keyword, seo_title, seo_description, share_photo_id, canonical_path, hide_from_google, guides_intro,
    current_season, category, protected_area, days_note, high_point, optional_high_point, activity, suitability_heading, itinerary_heading, route_line, inclusions_heading, guides_heading, elevation_heading, elevation_note, route_map_heading, trek_start, trek_end, pricing_heading, pricing_intro, packing_heading, know_heading, know_intro, faq_heading, similar_heading, similar_intro,
    know_topics, videos, intro_heading, overview_heading, regions_heading, packing_line, route_map_line, months_line
  )
  values (
    saved_id, p_locale, p_text ->> 'name', p_text ->> 'summary', p_text ->> 'card_badge', p_text -> 'photo_badges',
    p_text ->> 'start_finish', p_text ->> 'daily_walking', p_text ->> 'guide_ratio', p_text ->> 'season_label',
    p_text ->> 'accommodation', p_text ->> 'transport',
    p_text -> 'introduction', p_text ->> 'highlights_heading', p_text -> 'highlights',
    p_text ->> 'suitability_intro', p_text -> 'suitability_points', p_text -> 'itinerary_intro',
    p_text -> 'included', p_text -> 'excluded', p_text -> 'meal_trail_tips', p_text -> 'meal_teahouse_notes',
    coalesce(p_text ->> 'packing_intro', ''), p_text -> 'packing_groups', p_text -> 'faqs',
    p_text ->> 'headline', p_text ->> 'short_name', p_text ->> 'seo_keyword', p_text ->> 'seo_title', p_text ->> 'seo_description', nullif(p_text ->> 'share_photo_id', '')::uuid, coalesce(p_text ->> 'canonical_path', ''), coalesce((p_text ->> 'hide_from_google')::boolean, false), p_text ->> 'guides_intro',
    p_text ->> 'current_season', p_text ->> 'category', p_text ->> 'protected_area', p_text ->> 'days_note', p_text ->> 'high_point', p_text ->> 'optional_high_point', p_text ->> 'activity', p_text ->> 'suitability_heading', p_text ->> 'itinerary_heading', p_text ->> 'route_line', p_text ->> 'inclusions_heading', p_text ->> 'guides_heading', p_text ->> 'elevation_heading', p_text ->> 'elevation_note', p_text ->> 'route_map_heading', p_text ->> 'trek_start', p_text ->> 'trek_end', p_text ->> 'pricing_heading', p_text ->> 'pricing_intro', p_text ->> 'packing_heading', p_text ->> 'know_heading', p_text ->> 'know_intro', p_text ->> 'faq_heading', p_text ->> 'similar_heading', p_text ->> 'similar_intro',
    p_text -> 'know_topics', p_text -> 'videos', coalesce(p_text ->> 'intro_heading', ''), coalesce(p_text ->> 'overview_heading', ''), coalesce(p_text ->> 'regions_heading', ''),
    coalesce(p_text -> 'packing_line', '{"type": "doc", "content": [{"type": "paragraph"}]}'::jsonb), coalesce(p_text -> 'route_map_line', '{"type": "doc", "content": [{"type": "paragraph"}]}'::jsonb), coalesce(p_text -> 'months_line', '{"type": "doc", "content": [{"type": "paragraph"}]}'::jsonb)
  )
  on conflict (trek_id, locale) do update
  set name = excluded.name,
      summary = excluded.summary,
      card_badge = excluded.card_badge,
      photo_badges = excluded.photo_badges,
      start_finish = excluded.start_finish,
      daily_walking = excluded.daily_walking,
      guide_ratio = excluded.guide_ratio,
      season_label = excluded.season_label,
      accommodation = excluded.accommodation,
      transport = excluded.transport,
      introduction = excluded.introduction,
      highlights_heading = excluded.highlights_heading,
      highlights = excluded.highlights,
      suitability_intro = excluded.suitability_intro,
      suitability_points = excluded.suitability_points,
      itinerary_intro = excluded.itinerary_intro,
      included = excluded.included,
      excluded = excluded.excluded,
      meal_trail_tips = excluded.meal_trail_tips,
      meal_teahouse_notes = excluded.meal_teahouse_notes,
      -- Retired for packing_line (20261112100000): kept as it was unless an older admin still sends it.
      packing_intro = coalesce(p_text ->> 'packing_intro', t.packing_intro),
      packing_groups = excluded.packing_groups,
      faqs = excluded.faqs,
      headline = excluded.headline,
      short_name = excluded.short_name,
      seo_keyword = excluded.seo_keyword,
      seo_title = excluded.seo_title,
      seo_description = excluded.seo_description,
      share_photo_id = excluded.share_photo_id,
      canonical_path = excluded.canonical_path,
      hide_from_google = excluded.hide_from_google,
      guides_intro = excluded.guides_intro,
      current_season = excluded.current_season,
      category = excluded.category,
      protected_area = excluded.protected_area,
      days_note = excluded.days_note,
      high_point = excluded.high_point,
      optional_high_point = excluded.optional_high_point,
      activity = excluded.activity,
      suitability_heading = excluded.suitability_heading,
      itinerary_heading = excluded.itinerary_heading,
      route_line = excluded.route_line,
      inclusions_heading = excluded.inclusions_heading,
      guides_heading = excluded.guides_heading,
      elevation_heading = excluded.elevation_heading,
      elevation_note = excluded.elevation_note,
      route_map_heading = excluded.route_map_heading,
      trek_start = excluded.trek_start,
      trek_end = excluded.trek_end,
      pricing_heading = excluded.pricing_heading,
      pricing_intro = excluded.pricing_intro,
      packing_heading = excluded.packing_heading,
      know_heading = excluded.know_heading,
      know_intro = excluded.know_intro,
      faq_heading = excluded.faq_heading,
      similar_heading = excluded.similar_heading,
      similar_intro = excluded.similar_intro,
      know_topics = excluded.know_topics,
      videos = excluded.videos,
      intro_heading = excluded.intro_heading,
      overview_heading = excluded.overview_heading,
      regions_heading = excluded.regions_heading,
      packing_line = coalesce(p_text -> 'packing_line', t.packing_line),
      route_map_line = coalesce(p_text -> 'route_map_line', t.route_map_line),
      months_line = coalesce(p_text -> 'months_line', t.months_line),
      updated_at = now();

  -- An extra language: its own address and "published"; its days and group prices are the main language's.
  if p_locale <> public.site_language((select t.site_id from public.treks t where t.id = saved_id)) then
    update public.trek_translations
    set slug = nullif(p_text ->> 'slug', ''), is_published = coalesce((p_text ->> 'is_published')::boolean, false)
    where trek_id = saved_id and locale = p_locale;

    if array(select nullif(d.day ->> 'id', '') from jsonb_array_elements(p_days) with ordinality as d (day, n) order by d.n)
         is distinct from array(select k.id::text from public.trek_days k where k.trek_id = saved_id order by k.position)
       or array(select nullif(g.price ->> 'id', '') from jsonb_array_elements(p_prices) with ordinality as g (price, n) order by g.n)
         is distinct from array(select k.id::text from public.trek_group_prices k where k.trek_id = saved_id order by k.position) then
      raise exception 'lists_in_main_language' using errcode = '22023';
    end if;
  end if;

  -- The prices typed in the language's own currency.
  if typed_prices is not null then
    -- The meal budget in this currency only when typed (a blank one is no row: the page then leaves it out).
    if (typed_trek ->> 'meal_budget_min_usd') is not null and (typed_trek ->> 'meal_budget_max_usd') is not null then
      insert into public.trek_currency_prices as c (trek_id, currency, meal_budget_min, meal_budget_max)
      values (saved_id, price_currency, (typed_trek ->> 'meal_budget_min_usd')::integer, (typed_trek ->> 'meal_budget_max_usd')::integer)
      on conflict (trek_id, currency) do update
      set meal_budget_min = excluded.meal_budget_min, meal_budget_max = excluded.meal_budget_max, updated_at = now();
    else
      delete from public.trek_currency_prices where trek_id = saved_id and currency = price_currency;
    end if;
    insert into public.trek_group_price_amounts as a (price_id, currency, price)
    select (x.price ->> 'id')::uuid, price_currency, coalesce(x.price ->> 'price', x.price ->> 'price_usd')::integer
    from jsonb_array_elements(typed_prices) as x (price)
    where coalesce(x.price ->> 'price', x.price ->> 'price_usd') is not null
    on conflict (price_id, currency) do update set price = excluded.price;
  end if;

  update public.photos p
  set place = d.place,
      region_id = coalesce(p.region_id, region),
      updated_at = now()
  from jsonb_to_recordset(p_photos -> 'details') as d (id uuid, place text)
  where p.id = d.id;

  delete from public.trek_photos where trek_id = saved_id;
  insert into public.trek_photos (trek_id, photo_id, position)
  select saved_id, g.photo_id::uuid, (g.n - 1)::smallint
  from jsonb_array_elements_text(p_photos -> 'gallery') with ordinality as g (photo_id, n);

  -- Days: keep the ids the editor sends (so other languages stay attached), add new ones, drop removed ones.
  create temporary table incoming_days on commit drop as
  select coalesce(nullif(d.day ->> 'id', '')::uuid, gen_random_uuid()) as id, (d.n - 1)::smallint as position, d.day
  from jsonb_array_elements(p_days) with ordinality as d (day, n);

  delete from public.trek_days where trek_id = saved_id and id not in (select id from incoming_days);
  -- Cleared first, so moving the highlight to another day never briefly makes two (one per trek is enforced).
  update public.trek_days set is_high_point = false where trek_id = saved_id and is_high_point;

  insert into public.trek_days as k (id, trek_id, position, altitude_m, sleep_altitude_m, is_high_point, photo_id, meals, region_id)
  select i.id, saved_id, i.position, (i.day ->> 'altitude_m')::integer, (i.day ->> 'sleep_altitude_m')::integer,
         (i.day ->> 'is_high_point')::boolean, nullif(i.day ->> 'photo_id', '')::uuid,
         array(select jsonb_array_elements_text(coalesce(i.day -> 'meals', '[]'))),
         -- Only a region on this save's route (the main one or one after it); anything else stays empty.
         case
           when i.day ->> 'region_id' = region::text
             or i.day ->> 'region_id' in (select jsonb_array_elements_text(coalesce(p_trek -> 'route_region_ids', '[]')))
           then (i.day ->> 'region_id')::uuid
         end
  from incoming_days i
  on conflict (id) do update
  set position = excluded.position,
      altitude_m = excluded.altitude_m,
      sleep_altitude_m = excluded.sleep_altitude_m,
      is_high_point = excluded.is_high_point,
      photo_id = excluded.photo_id,
      meals = excluded.meals,
      region_id = excluded.region_id
  -- An id from another trek is never taken over.
  where k.trek_id = saved_id;

  insert into public.trek_day_translations as t (day_id, locale, place, high_place, title, subtitle, duration, description)
  select i.id, p_locale, i.day ->> 'place', coalesce(i.day ->> 'high_place', ''), i.day ->> 'title', i.day ->> 'subtitle', i.day ->> 'duration', i.day -> 'description'
  from incoming_days i
  join public.trek_days k on k.id = i.id and k.trek_id = saved_id
  on conflict (day_id, locale) do update
  set place = excluded.place,
      high_place = excluded.high_place,
      title = excluded.title,
      subtitle = excluded.subtitle,
      duration = excluded.duration,
      description = excluded.description;

  -- Group prices: same pattern as days (ids kept so other languages stay attached; one "Most popular").
  create temporary table incoming_prices on commit drop as
  select coalesce(nullif(p.price ->> 'id', '')::uuid, gen_random_uuid()) as id, (p.n - 1)::smallint as position, p.price
  from jsonb_array_elements(p_prices) with ordinality as p (price, n);

  delete from public.trek_group_prices where trek_id = saved_id and id not in (select id from incoming_prices);
  update public.trek_group_prices set is_default = false where trek_id = saved_id and is_default;

  insert into public.trek_group_prices as g (id, trek_id, position, price_usd, is_default)
  select i.id, saved_id, i.position, coalesce(i.price ->> 'price', i.price ->> 'price_usd')::integer, (i.price ->> 'is_default')::boolean
  from incoming_prices i
  on conflict (id) do update
  set position = excluded.position, price_usd = excluded.price_usd, is_default = excluded.is_default
  where g.trek_id = saved_id;

  insert into public.trek_group_price_translations as t (price_id, locale, label, short_label, team)
  select i.id, p_locale, i.price ->> 'label', i.price ->> 'short_label', i.price ->> 'team'
  from incoming_prices i
  join public.trek_group_prices g on g.id = i.id and g.trek_id = saved_id
  on conflict (price_id, locale) do update
  set label = excluded.label, short_label = excluded.short_label, team = excluded.team;

  -- The "From" price on cards and lists is the Most popular group's price.
  update public.treks
  set price_from_usd = (select price_usd from public.trek_group_prices where trek_id = saved_id and is_default)
  where id = saved_id;

  -- Departure dates: left as they are when none are sent (null), as the admin no longer edits them.
  if p_departures is not null then
    -- Departure dates: one per day per trek; past dates stay here and are hidden on the website.
    create temporary table incoming_departures on commit drop as
    select coalesce(nullif(d.departure ->> 'id', '')::uuid, gen_random_uuid()) as id, d.departure
    from jsonb_array_elements(p_departures) as d (departure);

    delete from public.trek_departures where trek_id = saved_id and id not in (select id from incoming_departures);

    -- The special price and team note are edited on the Departure dates screen, so an update keeps them.
    insert into public.trek_departures as k (id, trek_id, start_date, status)
    select i.id, saved_id, (i.departure ->> 'start_date')::date, (i.departure ->> 'status')::public.departure_status
    from incoming_departures i
    on conflict (id) do update
    set start_date = excluded.start_date, status = excluded.status
    where k.trek_id = saved_id;

    insert into public.trek_departure_translations as t (departure_id, locale, note)
    select i.id, p_locale, i.departure ->> 'note'
    from incoming_departures i
    join public.trek_departures k on k.id = i.id and k.trek_id = saved_id
    on conflict (departure_id, locale) do update set note = excluded.note;
  end if;

  -- Similar treks in order (never the trek itself). An id that isn't a trek fails the foreign key.
  delete from public.trek_similar where trek_id = saved_id;
  insert into public.trek_similar (trek_id, similar_trek_id, position)
  select saved_id, s.similar_id::uuid, (s.n - 1)::smallint
  from jsonb_array_elements_text(coalesce(p_trek -> 'similar_trek_ids', '[]')) with ordinality as s (similar_id, n)
  where s.similar_id::uuid <> saved_id;

  -- Guides in page order. An id that isn't a guide fails the foreign key.
  delete from public.trek_guides where trek_id = saved_id;
  insert into public.trek_guides (trek_id, guide_id, position)
  select saved_id, g.guide_id::uuid, (g.n - 1)::smallint
  from jsonb_array_elements_text(coalesce(p_trek -> 'guide_ids', '[]')) with ordinality as g (guide_id, n);

  -- Blog posts in page order, each once. One of another website's fails the foreign key. Only when the admin sends
  -- article_ids, so an admin deployed before this migration can still save.
  if p_trek ? 'article_ids' then
    delete from public.trek_articles where trek_id = saved_id;
    insert into public.trek_articles (trek_id, article_id, site_id, position)
    select saved_id, a.article_id::uuid, (select t.site_id from public.treks t where t.id = saved_id), (min(a.n) - 1)::smallint
    from jsonb_array_elements_text(p_trek -> 'article_ids') with ordinality as a (article_id, n)
    group by a.article_id;
  end if;

  -- Video reviews in page order (20261203100000). Kept by id, so a video's home page choice (Reviews › Videos on the
  -- home page) stays when the trek is saved; one the admin removed is deleted. Only when the admin sends
  -- review_videos, so an admin deployed before this migration can still save. Shared by every language.
  if p_trek ? 'review_videos' then
    delete from public.trek_review_videos r
    where r.trek_id = saved_id
      and r.id::text not in (select v ->> 'id' from jsonb_array_elements(p_trek -> 'review_videos') as v where coalesce(v ->> 'id', '') <> '');
    insert into public.trek_review_videos as r (id, trek_id, position, youtube_id, cover_photo_id, reviewer_name, country, quote)
    select coalesce(nullif(v.video ->> 'id', '')::uuid, gen_random_uuid()), saved_id, (v.n - 1)::smallint, v.video ->> 'youtube_id',
           (v.video ->> 'cover_photo_id')::uuid, btrim(v.video ->> 'reviewer_name'), nullif(btrim(coalesce(v.video ->> 'country', '')), ''),
           nullif(btrim(coalesce(v.video ->> 'quote', '')), '')
    from jsonb_array_elements(p_trek -> 'review_videos') with ordinality as v (video, n)
    on conflict (id) do update
    set position = excluded.position,
        youtube_id = excluded.youtube_id,
        cover_photo_id = excluded.cover_photo_id,
        reviewer_name = excluded.reviewer_name,
        country = excluded.country,
        quote = excluded.quote,
        updated_at = now()
    where r.trek_id = saved_id;
  end if;

  delete from public.trek_regions where trek_id = saved_id;
  insert into public.trek_regions (trek_id, region_id, position)
  select saved_id, r.region_id::uuid, r.n::smallint
  from jsonb_array_elements_text(coalesce(p_trek -> 'route_region_ids', '[]')) with ordinality as r (region_id, n)
  where r.region_id::uuid <> region;

  return saved_id;
end;
$function$;

-- The home page's video reviews (Reviews › Videos on the home page): `p_ids` in the home page's order; every other video
-- review of the website leaves the home page.
create or replace function public.save_home_review_videos(p_site_id text, p_ids uuid[])
returns void
language plpgsql
set search_path to ''
as $function$
begin
  if coalesce(array_length(p_ids, 1), 0) > 30 then
    raise exception 'The home page can show up to 30 video reviews' using errcode = '22023';
  end if;

  update public.trek_review_videos r
  set show_on_home = r.id = any (p_ids),
      home_position = case when r.id = any (p_ids) then (array_position(p_ids, r.id) - 1)::smallint end,
      updated_at = now()
  from public.treks t
  where t.id = r.trek_id and t.site_id = p_site_id;
end;
$function$;

revoke all on function public.save_home_review_videos(text, uuid[]) from public, anon;
grant execute on function public.save_home_review_videos(text, uuid[]) to authenticated;

-- What the websites read: the video reviews of the website's published treks, with the cover photo, the library's
-- title and the trek's name in each language it is published in (trek_names, as web_reviews). `trek_slug` is the trek's
-- main address (references between pages are always the main slug); `trek_has_page` as web_treks.has_page.
create view public.web_trek_review_videos as
select
  rv.id,
  tr.slug as trek_slug,
  exists (select 1 from public.trek_days d where d.trek_id = tr.id) as trek_has_page,
  coalesce((
    select jsonb_object_agg(tn.locale, tn.name)
    from public.trek_translations tn
    where tn.trek_id = tr.id and (tn.locale = public.site_language(tr.site_id) or tn.is_published and tn.locale = any (public.site_languages(tr.site_id)))
  ), '{}'::jsonb) as trek_names,
  rv.position,
  rv.youtube_id,
  v.title as video_title,
  rv.reviewer_name,
  rv.country,
  rv.quote,
  rv.show_on_home,
  rv.home_position,
  p.id as cover_id,
  p.width as cover_width,
  p.height as cover_height,
  p.variant_widths as cover_variant_widths,
  p.file_name as cover_file_name,
  p.placeholder as cover_placeholder,
  p.place as cover_place,
  p.alt_text as cover_alt_text,
  p.description as cover_caption
from public.trek_review_videos rv
join public.treks tr on tr.id = rv.trek_id and tr.status = 'published' and tr.site_id = public.web_site_id()
join public.videos v on v.youtube_id = rv.youtube_id
join public.photos p on p.id = rv.cover_photo_id;

grant select on public.web_trek_review_videos to anon;
