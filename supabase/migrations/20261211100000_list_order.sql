-- "Order on the website" (decided 2026-12-11): each website pins the treks and the travel guides it wants first in its
-- lists, in order. `list_position` is 0, 1, 2… for the pinned ones, null for the rest, which follow in the website's
-- usual order (treks: popular, then A–Z; guides: newest first). One order per website, shared by its languages. Set
-- only by save_trek_list_order / save_guide_list_order, never by the editors' saves, so it doesn't change
-- updated_at (the pages' modified date) either.

alter table public.treks add column list_position smallint check (list_position >= 0);
alter table public.articles add column list_position smallint check (list_position >= 0);

create unique index treks_list_position_key on public.treks (site_id, list_position) where list_position is not null;
create unique index articles_list_position_key on public.articles (site_id, list_position) where list_position is not null;

-- A new trek or guide starts unpinned, also a copy: copy_trek copies every column of the original (of another website).
create or replace function public.clear_list_position()
returns trigger
language plpgsql
set search_path to ''
as $function$
begin
  new.list_position := null;
  return new;
end;
$function$;

create trigger treks_clear_list_position before insert on public.treks for each row execute function public.clear_list_position();
create trigger articles_clear_list_position before insert on public.articles for each row execute function public.clear_list_position();

-- Pins the website's treks `p_trek_ids` in this order and unpins its others, in one transaction. Runs as the admin
-- (Row Level Security applies). Every id must be one of the website's treks, each once.
create or replace function public.save_trek_list_order(p_site_id text, p_trek_ids uuid[])
returns void
language plpgsql
set search_path to ''
as $function$
declare
  ids uuid[] := coalesce(p_trek_ids, '{}');
begin
  if cardinality(ids) > 200 then
    raise exception 'Up to 200 treks can be pinned' using errcode = '22023';
  end if;
  if cardinality(ids) <> (select count(distinct id) from unnest(ids) as x (id)) then
    raise exception 'A trek is pinned twice' using errcode = '22023';
  end if;
  if exists (select 1 from unnest(ids) as x (id) where not exists (select 1 from public.treks t where t.id = x.id and t.site_id = p_site_id)) then
    raise exception 'Not a trek of this website' using errcode = 'P0002';
  end if;

  -- Unpin first: the positions are unique per website, so they can't be swapped in one update.
  update public.treks set list_position = null where site_id = p_site_id and list_position is not null;
  update public.treks t set list_position = (array_position(ids, t.id) - 1)::smallint where t.site_id = p_site_id and t.id = any (ids);
end;
$function$;

-- The same for the website's travel guides.
create or replace function public.save_guide_list_order(p_site_id text, p_article_ids uuid[])
returns void
language plpgsql
set search_path to ''
as $function$
declare
  ids uuid[] := coalesce(p_article_ids, '{}');
begin
  if cardinality(ids) > 200 then
    raise exception 'Up to 200 travel guides can be pinned' using errcode = '22023';
  end if;
  if cardinality(ids) <> (select count(distinct id) from unnest(ids) as x (id)) then
    raise exception 'A travel guide is pinned twice' using errcode = '22023';
  end if;
  if exists (select 1 from unnest(ids) as x (id) where not exists (select 1 from public.articles a where a.id = x.id and a.site_id = p_site_id)) then
    raise exception 'Not a travel guide of this website' using errcode = 'P0002';
  end if;

  update public.articles set list_position = null where site_id = p_site_id and list_position is not null;
  update public.articles a set list_position = (array_position(ids, a.id) - 1)::smallint where a.site_id = p_site_id and a.id = any (ids);
end;
$function$;

revoke all on function public.save_trek_list_order(text, uuid[]) from public, anon;
grant execute on function public.save_trek_list_order(text, uuid[]) to authenticated;
revoke all on function public.save_guide_list_order(text, uuid[]) from public, anon;
grant execute on function public.save_guide_list_order(text, uuid[]) to authenticated;
revoke all on function public.clear_list_position() from public, anon, authenticated;

-- The websites read the position at the end of the list views (their definitions as live, plus the column).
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
            ELSE ( SELECT a.price
               FROM trek_group_prices dg
                 JOIN trek_group_price_amounts a ON a.price_id = dg.id AND a.currency = pc.currency
              WHERE dg.trek_id = tr.id AND dg.is_default
             LIMIT 1)
        END AS price_from,
    pc.currency,
    tr.slug AS main_slug,
    tr.list_position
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
    a.slug AS main_slug,
    a.list_position
   FROM articles a
     JOIN article_translations t ON t.article_id = a.id
     LEFT JOIN regions r ON r.id = a.site_region_id
     LEFT JOIN photos p ON p.id = a.cover_photo_id
     LEFT JOIN authors au ON au.id = a.author_id
     LEFT JOIN trekking_guides ag ON ag.id = au.guide_id
  WHERE a.status = 'published'::article_status AND a.site_id = web_site_id() AND (t.locale = site_language(a.site_id) OR t.is_published AND (t.locale = ANY (site_languages(a.site_id)))) AND a.published_on <= (now() AT TIME ZONE 'Asia/Kathmandu'::text)::date;

