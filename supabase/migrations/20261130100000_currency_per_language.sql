-- A currency per language (decided 2026-11-30): a website with several languages gives each extra language its own
-- currency (Trek Langtang: English in US dollars, German in euros), chosen by a Super admin in Sites. Prices are typed
-- in each currency, never converted: the admin's trek editor in German shows and saves the euro prices.
--
-- * sites.language_currencies: each extra language's currency ({"de": "EUR"}); the main language's is sites.currency.
--   language_currency(site, language) gives a language's currency.
-- * trek_currency_prices (a trek's meal budget in a currency; its row means "this trek's prices are typed in it") and
--   trek_group_price_amounts (each group price in that currency). The From price stays the default group price.
-- * save_trek: in an extra language whose currency isn't the main one, the prices sent are that currency's; the main
--   currency's stay as they are.
-- * web_treks / web_trek_pages: price_from, group_prices[].price, meal_budget_min/max and currency in the row's
--   language's currency once its prices are typed, else in the main currency (so a price is always exact).
-- Websites with one language and one currency get exactly the rows they got before.

-- ---------------------------------------------------------------------------------------------------------------
-- The currency of each language

alter table public.sites
  add column language_currencies jsonb not null default '{}'::jsonb check (jsonb_typeof(language_currencies) = 'object');

comment on column public.sites.language_currencies is
  'Each extra language''s currency ({"de": "EUR"}); a language not listed uses sites.currency. Fixed once the site is live.';

create function public.language_currency(p_site_id text, p_language text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when s.language = p_language then s.currency
    else coalesce(nullif(s.language_currencies ->> p_language, ''), s.currency)
  end
  from public.sites s where s.id = p_site_id;
$$;

revoke execute on function public.language_currency(text, text) from public;
grant execute on function public.language_currency(text, text) to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------------------------------------------
-- Prices typed in another currency

create table public.trek_currency_prices (
  trek_id uuid not null references public.treks (id) on delete cascade,
  currency text not null check (currency in ('USD', 'EUR')),
  meal_budget_min integer check (meal_budget_min >= 0),
  meal_budget_max integer check (meal_budget_max >= 0),
  updated_at timestamptz not null default now(),
  primary key (trek_id, currency)
);

create table public.trek_group_price_amounts (
  price_id uuid not null references public.trek_group_prices (id) on delete cascade,
  currency text not null check (currency in ('USD', 'EUR')),
  price integer not null check (price >= 0),
  primary key (price_id, currency)
);

comment on table public.trek_currency_prices is 'A trek''s prices typed in a currency other than its website''s main one (its row marks them typed).';
comment on table public.trek_group_price_amounts is 'A group price in a currency other than its website''s main one.';

alter table public.trek_currency_prices enable row level security;
alter table public.trek_group_price_amounts enable row level security;

create policy "Admins read trek currency prices" on public.trek_currency_prices for select to authenticated using ((select public.is_admin()));
create policy "Admins edit trek currency prices" on public.trek_currency_prices for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins read group price amounts" on public.trek_group_price_amounts for select to authenticated using ((select public.is_admin()));
create policy "Admins edit group price amounts" on public.trek_group_price_amounts for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

grant select, insert, update, delete on public.trek_currency_prices to authenticated;
grant select, insert, update, delete on public.trek_group_price_amounts to authenticated;

-- The currency a trek's prices show in for a language: the language's once they are typed in it, else the main one.
create function public.trek_price_currency(p_trek_id uuid, p_site_id text, p_language text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when public.language_currency(p_site_id, p_language) = public.site_currency(p_site_id) then public.site_currency(p_site_id)
    when exists (select 1 from public.trek_currency_prices c where c.trek_id = p_trek_id and c.currency = public.language_currency(p_site_id, p_language))
      then public.language_currency(p_site_id, p_language)
    else public.site_currency(p_site_id)
  end;
$$;

revoke execute on function public.trek_price_currency(uuid, text, text) from public;
grant execute on function public.trek_price_currency(uuid, text, text) to anon, authenticated, service_role;

-- save_site: each extra language's currency too.
CREATE OR REPLACE FUNCTION public.save_site(p_site_id text, p_site jsonb)
 RETURNS text
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
  saved_id text;
  current_site public.sites%rowtype;
  new_language text;
  new_extra text[];
  new_currencies jsonb;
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

  -- Each extra language's currency (a valid one; else the main currency), only for the languages kept.
  new_currencies := coalesce((
    select jsonb_object_agg(l, coalesce(
      case when (p_site -> 'language_currencies' ->> l) in ('USD', 'EUR') then p_site -> 'language_currencies' ->> l end,
      current_site.language_currencies ->> l,
      coalesce(nullif(p_site ->> 'currency', ''), current_site.currency)))
    from unnest(new_extra) as l
  ), '{}'::jsonb);
  -- A live website's prices are typed in its currencies: a language it keeps keeps its currency.
  if current_site.is_live and exists (
    select 1 from unnest(current_site.extra_languages) as l
    where current_site.language_currencies ? l and new_currencies ->> l is distinct from current_site.language_currencies ->> l
  ) then
    raise exception 'The language and currency of a live website can''t change' using errcode = '22023';
  end if;

  update public.sites
  set name = p_site ->> 'name',
      url = nullif(p_site ->> 'url', ''),
      is_live = case when kind = 'main' then true else (p_site ->> 'is_live')::boolean end,
      language = new_language,
      extra_languages = new_extra,
      language_currencies = new_currencies,
      currency = coalesce(nullif(p_site ->> 'currency', ''), currency),
      updated_at = now(),
      updated_by = auth.uid()
  where id = p_site_id
  returning id into saved_id;
  return saved_id;
end;
$function$;

-- save_trek: prices typed in an extra language's own currency.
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
    insert into public.trek_currency_prices as c (trek_id, currency, meal_budget_min, meal_budget_max)
    values (saved_id, price_currency, (typed_trek ->> 'meal_budget_min_usd')::integer, (typed_trek ->> 'meal_budget_max_usd')::integer)
    on conflict (trek_id, currency) do update
    set meal_budget_min = excluded.meal_budget_min, meal_budget_max = excluded.meal_budget_max, updated_at = now();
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

-- Prices in the row's language's currency once typed in it, else the main currency's.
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
        CASE
            WHEN pc.currency = site_currency(tr.site_id) THEN tr.price_from_usd
            ELSE ( SELECT a.price FROM trek_group_prices dg JOIN trek_group_price_amounts a ON a.price_id = dg.id AND a.currency = pc.currency
              WHERE dg.trek_id = tr.id AND dg.is_default LIMIT 1)
        END AS price_from,
    pc.currency,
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
     CROSS JOIN LATERAL ( SELECT trek_price_currency(tr.id, tr.site_id, t.locale) AS currency) pc
  WHERE tr.status = 'published'::trek_status AND tr.site_id = web_site_id() AND (t.locale = site_language(tr.site_id) OR t.is_published AND (t.locale = ANY (site_languages(tr.site_id))));

-- The same for the trek's page: its group prices and meal budget.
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
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('label', pt.label, 'short_label', pt.short_label, 'price_usd', gp.price_usd, 'price', CASE WHEN pc.currency = site_currency(tr.site_id) THEN gp.price_usd ELSE ( SELECT a.price FROM trek_group_price_amounts a WHERE a.price_id = gp.id AND a.currency = pc.currency) END, 'team', pt.team, 'is_default', gp.is_default) ORDER BY gp."position") AS jsonb_agg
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
        CASE WHEN pc.currency = site_currency(tr.site_id) THEN tr.meal_budget_min_usd ELSE cp.meal_budget_min END AS meal_budget_min,
        CASE WHEN pc.currency = site_currency(tr.site_id) THEN tr.meal_budget_max_usd ELSE cp.meal_budget_max END AS meal_budget_max,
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

-- Each language's currency, the main one's included.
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
    site_languages(s.id) AS languages,
    jsonb_build_object(s.language, s.currency) || s.language_currencies AS language_currencies
   FROM sites s
     LEFT JOIN regions r ON r.id = s.region_id
     LEFT JOIN treks t ON t.id = s.home_trek_id AND t.status = 'published'::trek_status AND (EXISTS ( SELECT 1
           FROM trek_days d
          WHERE d.trek_id = t.id))
  WHERE s.id = web_site_id();

