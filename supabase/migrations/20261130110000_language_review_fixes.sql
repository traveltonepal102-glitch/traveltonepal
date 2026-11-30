-- Fixes from the review of several languages per website (2026-11-30).
--
-- 1. A trek's prices show in an extra language's currency only once EVERY group price has an amount in it: a group
--    price added later in the main language keeps the language on the main currency (it was dropped, and with it the
--    "from" price). The meal budget row is written only when a budget is typed (a blank one hid the budget).
-- 2. A day, group price or guide section without text in the page's language yet shows the main language's text (it
--    was left out of the published translation, so a day added in English vanished from the German page).
-- 3. A translated address may not be one of the website's own addresses in any language (/de/blog, /de/kontakt…),
--    which the routes would always answer instead of the trek or guide.
-- 4. "Was this guide helpful?" finds the guide by its main slug in the main language: the website now sends that (a
--    translated address may equal another guide's main one). Websites in one language send the same slug as before.
-- Websites with one language get exactly the rows they got before.

CREATE OR REPLACE FUNCTION public.trek_price_currency(p_trek_id uuid, p_site_id text, p_language text)
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select case
    when public.language_currency(p_site_id, p_language) = public.site_currency(p_site_id) then public.site_currency(p_site_id)
    -- Every group price typed in the language's currency (and at least one): else a group would show no price.
    when exists (select 1 from public.trek_group_prices g where g.trek_id = p_trek_id)
     and not exists (
       select 1 from public.trek_group_prices g
       where g.trek_id = p_trek_id
         and not exists (select 1 from public.trek_group_price_amounts a where a.price_id = g.id and a.currency = public.language_currency(p_site_id, p_language))
     )
      then public.language_currency(p_site_id, p_language)
    else public.site_currency(p_site_id)
  end;
$function$;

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

  delete from public.trek_regions where trek_id = saved_id;
  insert into public.trek_regions (trek_id, region_id, position)
  select saved_id, r.region_id::uuid, r.n::smallint
  from jsonb_array_elements_text(coalesce(p_trek -> 'route_region_ids', '[]')) with ordinality as r (region_id, n)
  where r.region_id::uuid <> region;

  return saved_id;
end;
$function$;

CREATE OR REPLACE FUNCTION public.check_translation_address()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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

  -- The website's own addresses in every language (@ttn/config/sitePagePaths, the Treks and booking pages and the
  -- routes at the root): the routes would always answer them instead of the trek or guide.
  if new.slug = any (array['about', 'contact', 'blogs', 'terms', 'privacy', 'impressum', 'cookies', 'book', 'treks', 'ueber-uns', 'kontakt', 'blog', 'agb', 'datenschutz', 'buchen', 'language', 'api', 'whatsapp', 'email', 'review']) then
    raise exception 'Another page in this language already has the address %', new.slug using errcode = '23505';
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
$function$;

CREATE OR REPLACE FUNCTION public.record_guide_feedback(p_slug text, p_is_helpful boolean)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  guide_id uuid;
begin
  if p_is_helpful is null then
    return false;
  end if;

  -- By the guide's main slug, on its main-language row (one per guide): the website sends the main slug.
  select g.id into guide_id from public.web_travel_guides g
  where g.main_slug = p_slug and g.locale = public.site_language(public.web_site_id()) limit 1;
  if guide_id is null then
    return false;
  end if;

  if (select count(*) from public.article_feedback f where f.article_id = guide_id and f.created_at > now() - interval '1 minute') >= 20 then
    return false;
  end if;

  insert into public.article_feedback (article_id, is_helpful) values (guide_id, p_is_helpful);
  return true;
end;
$function$;

-- A day or group price without text in the row's language shows the main language's.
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
             CROSS JOIN LATERAL ( SELECT x.* FROM trek_day_translations x
                  WHERE x.day_id = d.id AND (x.locale = t.locale OR x.locale = site_language(tr.site_id))
                  ORDER BY (x.locale = t.locale) DESC LIMIT 1) dt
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
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('label', pt.label, 'short_label', pt.short_label, 'price_usd', gp.price_usd, 'price',
                CASE
                    WHEN pc.currency = site_currency(tr.site_id) THEN gp.price_usd
                    ELSE ( SELECT a.price
                       FROM trek_group_price_amounts a
                      WHERE a.price_id = gp.id AND a.currency = pc.currency)
                END, 'team', pt.team, 'is_default', gp.is_default) ORDER BY gp."position") AS jsonb_agg
           FROM trek_group_prices gp
             CROSS JOIN LATERAL ( SELECT x.* FROM trek_group_price_translations x
                  WHERE x.price_id = gp.id AND (x.locale = t.locale OR x.locale = site_language(tr.site_id))
                  ORDER BY (x.locale = t.locale) DESC LIMIT 1) pt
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
        CASE
            WHEN pc.currency = site_currency(tr.site_id) THEN tr.meal_budget_min_usd
            ELSE cp.meal_budget_min
        END AS meal_budget_min,
        CASE
            WHEN pc.currency = site_currency(tr.site_id) THEN tr.meal_budget_max_usd
            ELSE cp.meal_budget_max
        END AS meal_budget_max,
    pc.currency,
        CASE
            WHEN ip.id IS NULL THEN NULL::jsonb
            ELSE jsonb_build_object('cover_id', ip.id, 'cover_width', ip.width, 'cover_height', ip.height, 'cover_variant_widths', ip.variant_widths, 'cover_file_name', ip.file_name, 'cover_placeholder', ip.placeholder, 'cover_place', ip.place, 'cover_alt_text', ip.alt_text, 'cover_caption', ip.description)
        END AS intro_photo,
    tr.slug AS main_slug
   FROM treks tr
     JOIN trek_translations t ON t.trek_id = tr.id
     LEFT JOIN photos sh ON sh.id = t.share_photo_id
     LEFT JOIN photos ip ON ip.id = tr.intro_photo_id
     CROSS JOIN LATERAL ( SELECT trek_price_currency(tr.id, tr.site_id, t.locale) AS currency) pc
     LEFT JOIN trek_currency_prices cp ON cp.trek_id = tr.id AND cp.currency = pc.currency
  WHERE tr.status = 'published'::trek_status AND tr.site_id = web_site_id() AND (t.locale = site_language(tr.site_id) OR t.is_published AND (t.locale = ANY (site_languages(tr.site_id)))) AND (EXISTS ( SELECT 1
           FROM trek_days d
          WHERE d.trek_id = tr.id));

-- The same for a guide's sections and the trek days they show.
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
                         CROSS JOIN LATERAL ( SELECT x.* FROM trek_day_translations x
                          WHERE x.day_id = d.id AND (x.locale = g.locale OR x.locale = site_language(web_site_id()))
                          ORDER BY (x.locale = g.locale) DESC LIMIT 1) dt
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
                         CROSS JOIN LATERAL ( SELECT x.* FROM trek_day_translations x
                          WHERE x.day_id = d.id AND (x.locale = g.locale OR x.locale = site_language(web_site_id()))
                          ORDER BY (x.locale = g.locale) DESC LIMIT 1) dt
                      WHERE (EXISTS ( SELECT 1
                               FROM published_trek_slugs w
                              WHERE w.id = d.trek_id)))
                END, '[]'::jsonb)) ORDER BY s."position") AS jsonb_agg
           FROM article_sections s
             LEFT JOIN LATERAL ( SELECT x.* FROM article_section_translations x
                  WHERE x.section_id = s.id AND (x.locale = g.locale OR x.locale = site_language(web_site_id()))
                  ORDER BY (x.locale = g.locale) DESC LIMIT 1) st ON true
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

