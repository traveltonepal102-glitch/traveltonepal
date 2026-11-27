-- Trek Langtang (decided 2026-11-27): the sixth region website, "langtang" (treklangtang.com), for the Langtang Valley
-- Trek, built from Nar Phu Trek's app structure to the design canvas "Trek Langtang Website" (apps/langtang). English with
-- US dollars. Like Mardi Trekking (20261121100000), it starts with its own copies of what Travel To Nepal has about the
-- Langtang region; what only treklangtang.com had (its 38 blog posts, the Langtang Gosaikunda Trek, its own legal texts and
-- contact details) comes in 20261127110000_langtang_content.sql.
--
--   1. The website row; its settings, fixed pages and adventure section come with it (the sites triggers).
--   2. Its own copies of the photos the copies show (photo_file_copies lists the files to copy, done by
--      apps/admin/scripts/copy-photo-files.mjs).
--   3. The people: the treks' guides and the founder (Sandip, who writes every treklangtang.com post).
--   4. The Langtang Valley Trek (its main trek) and the Tamang Heritage Trail, published, with their photos, days, prices
--      and guides, at the addresses treklangtang.com used ("/tamang-heritage-trek"). Their PDF maps stay with Travel To
--      Nepal (files belong to one trek).
--   5. The company's reviews, settings and the About, Contact and legal pages, with "Travel To Nepal" in their words
--      changed to "Trek Langtang". No adventure cards: a region website starts without them.
--
-- The copies are new rows with new ids and no link back: afterwards the two websites are edited apart.
-- The website isn't live until a Super admin types its address and switches on "Live" in Sites.

-- 1. The website -------------------------------------------------------------------------------------------------------

insert into public.sites (id, kind, region_id, name, url, is_live, position, language, currency)
values (
  'langtang', 'region', (select r.id from public.regions r where r.slug = 'langtang-region'),
  'Trek Langtang', null, false, (select coalesce(max(s.position), 0) + 1 from public.sites s), 'en', 'USD'
);

-- What is copied ------------------------------------------------------------------------------------------------------

create temporary table src_treks on commit drop as
select t.id as old_id, gen_random_uuid() as new_id,
       case t.slug when 'langtang-valley' then 'langtang-valley-trek' when 'tamang-heritage-trail' then 'tamang-heritage-trek' end as new_slug
from public.treks t
where t.site_id = 'ttn' and t.slug in ('langtang-valley', 'tamang-heritage-trail');

create temporary table day_map on commit drop as
select d.id as old_id, gen_random_uuid() as new_id, m.new_id as trek_id
from public.trek_days d
join src_treks m on m.old_id = d.trek_id;

-- The founder (the About page's and the author of every treklangtang.com post).
create temporary table src_authors on commit drop as
select au.id as old_id, gen_random_uuid() as new_id
from public.authors au
where au.site_id = 'ttn'
  and au.id = (select p.founder_author_id from public.site_pages p where p.site_id = 'ttn' and p.slug = 'about');

-- The treks' guides and the founder's guide profile.
create temporary table src_guides on commit drop as
select g.id as old_id, gen_random_uuid() as new_id
from public.trekking_guides g
where g.site_id = 'ttn'
  and (g.id in (select tg.guide_id from public.trek_guides tg where tg.trek_id in (select old_id from src_treks))
    or g.id in (select au.guide_id from public.authors au where au.id in (select old_id from src_authors) and au.guide_id is not null));

-- 2. Photos -------------------------------------------------------------------------------------------------------------

create temporary table photo_map on commit drop as
select distinct p.id as old_id, gen_random_uuid() as new_id
from (
  select t.cover_photo_id as id from public.treks t where t.id in (select old_id from src_treks)
  union select t.intro_photo_id from public.treks t where t.id in (select old_id from src_treks)
  union select tt.share_photo_id from public.trek_translations tt where tt.trek_id in (select old_id from src_treks)
  union select public.photo_ids_in(to_jsonb(tt)) from public.trek_translations tt where tt.trek_id in (select old_id from src_treks)
  union select tp.photo_id from public.trek_photos tp where tp.trek_id in (select old_id from src_treks)
  union select d.photo_id from public.trek_days d where d.id in (select old_id from day_map)
  union select public.photo_ids_in(to_jsonb(dt)) from public.trek_day_translations dt where dt.day_id in (select old_id from day_map)
  union select g.photo_id from public.trekking_guides g where g.id in (select old_id from src_guides)
  union select au.photo_id from public.authors au where au.id in (select old_id from src_authors)
  union select r.photo_id from public.reviews r where r.site_id = 'ttn'
  union select x.photo_id from public.site_settings s cross join lateral (values (s.share_photo_id), (s.certificate_photo_id), (s.pan_certificate_photo_id)) as x (photo_id) where s.site_id = 'ttn'
  union select p.photo_id from public.site_pages p where p.site_id = 'ttn' and p.slug in ('about', 'contact', 'terms', 'privacy', 'impressum', 'cookies')
  union select p.share_photo_id from public.site_pages p where p.site_id = 'ttn' and p.slug in ('about', 'contact', 'terms', 'privacy', 'impressum', 'cookies')
  union select public.photo_ids_in(p.content) from public.site_pages p where p.site_id = 'ttn' and p.slug in ('about', 'contact', 'terms', 'privacy', 'impressum', 'cookies')
  union select pp.photo_id from public.site_page_photos pp where pp.site_id = 'ttn' and pp.page_slug in ('about', 'contact')
) as refs
join public.photos p on p.id = refs.id;

create function pg_temp.map_photos(p_value jsonb)
returns jsonb
language plpgsql
as $$
declare
  m record;
  value text := p_value::text;
begin
  for m in select old_id, new_id from photo_map loop
    value := replace(value, m.old_id::text, m.new_id::text);
  end loop;
  return value::jsonb;
end;
$$;

create function pg_temp.map_photo(p_id uuid)
returns uuid
language sql
as $$ select coalesce((select m.new_id from photo_map m where m.old_id = p_id), p_id) $$;

create function pg_temp.rename(p_value text)
returns text
language sql
as $$ select replace(replace(p_value, 'Travel To Nepal', 'Trek Langtang'), 'Travel to Nepal', 'Trek Langtang') $$;

insert into public.photos
select (jsonb_populate_record(null::public.photos, to_jsonb(p) || jsonb_build_object(
  'id', m.new_id, 'site_id', 'langtang', 'master_key', 'masters/' || m.new_id || '.jpg', 'created_at', now(), 'updated_at', now()
))).*
from photo_map m
join public.photos p on p.id = m.old_id;

insert into public.photo_file_copies (photo_id, source_id) select m.new_id, m.old_id from photo_map m;

-- 3. People -------------------------------------------------------------------------------------------------------------

insert into public.trekking_guides
select (jsonb_populate_record(null::public.trekking_guides, pg_temp.map_photos(to_jsonb(g)) || jsonb_build_object(
  'id', m.new_id, 'site_id', 'langtang', 'created_at', now(), 'updated_at', now(), 'updated_by', null::uuid
))).*
from src_guides m
join public.trekking_guides g on g.id = m.old_id;

insert into public.trekking_guide_translations
select (jsonb_populate_record(null::public.trekking_guide_translations, pg_temp.map_photos(to_jsonb(t)) || jsonb_build_object('guide_id', m.new_id))).*
from src_guides m
join public.trekking_guide_translations t on t.guide_id = m.old_id and t.locale = 'en';

insert into public.trekking_guide_regions (guide_id, region_id)
select m.new_id, r.region_id from src_guides m join public.trekking_guide_regions r on r.guide_id = m.old_id;

insert into public.authors
select (jsonb_populate_record(null::public.authors, pg_temp.map_photos(to_jsonb(au)) || jsonb_build_object(
  'id', m.new_id, 'site_id', 'langtang', 'writes_in', '{en}'::text[], 'created_at', now(), 'updated_at', now(), 'updated_by', null::uuid,
  'guide_id', (select gm.new_id from src_guides gm where gm.old_id = au.guide_id)
))).*
from src_authors m
join public.authors au on au.id = m.old_id;

insert into public.author_translations
select (jsonb_populate_record(null::public.author_translations, pg_temp.map_photos(to_jsonb(t)) || jsonb_build_object('author_id', m.new_id))).*
from src_authors m
join public.author_translations t on t.author_id = m.old_id and t.locale = 'en';

-- 4. Treks --------------------------------------------------------------------------------------------------------------

insert into public.treks
select (jsonb_populate_record(null::public.treks, pg_temp.map_photos(to_jsonb(t)) || jsonb_build_object(
  'id', m.new_id, 'site_id', 'langtang', 'slug', m.new_slug, 'pdf_map_path', null::text, 'gpx_track_path', null::text,
  'featured_article_id', null::uuid, 'created_at', now(), 'updated_at', now(), 'updated_by', null::uuid
))).*
from src_treks m
join public.treks t on t.id = m.old_id;

insert into public.trek_translations
select (jsonb_populate_record(null::public.trek_translations, pg_temp.rename(pg_temp.map_photos(to_jsonb(tt))::text)::jsonb || jsonb_build_object(
  'trek_id', m.new_id, 'canonical_path', '', 'hide_from_google', false, 'updated_at', now()
))).*
from src_treks m
join public.trek_translations tt on tt.trek_id = m.old_id and tt.locale = 'en';

insert into public.trek_days
select (jsonb_populate_record(null::public.trek_days, pg_temp.map_photos(to_jsonb(d)) || jsonb_build_object('id', m.new_id, 'trek_id', m.trek_id))).*
from day_map m
join public.trek_days d on d.id = m.old_id;

insert into public.trek_day_translations
select (jsonb_populate_record(null::public.trek_day_translations, pg_temp.map_photos(to_jsonb(dt)) || jsonb_build_object('day_id', m.new_id))).*
from day_map m
join public.trek_day_translations dt on dt.day_id = m.old_id and dt.locale = 'en';

create temporary table price_map on commit drop as
select p.id as old_id, gen_random_uuid() as new_id, m.new_id as trek_id
from public.trek_group_prices p join src_treks m on m.old_id = p.trek_id;

insert into public.trek_group_prices
select (jsonb_populate_record(null::public.trek_group_prices, to_jsonb(p) || jsonb_build_object('id', m.new_id, 'trek_id', m.trek_id))).*
from price_map m
join public.trek_group_prices p on p.id = m.old_id;

insert into public.trek_group_price_translations
select (jsonb_populate_record(null::public.trek_group_price_translations, to_jsonb(pt) || jsonb_build_object('price_id', m.new_id))).*
from price_map m
join public.trek_group_price_translations pt on pt.price_id = m.old_id and pt.locale = 'en';

insert into public.trek_photos (trek_id, photo_id, position)
select m.new_id, pg_temp.map_photo(tp.photo_id), tp.position from src_treks m join public.trek_photos tp on tp.trek_id = m.old_id;

insert into public.trek_regions (trek_id, region_id, position)
select m.new_id, tr.region_id, tr.position from src_treks m join public.trek_regions tr on tr.trek_id = m.old_id;

insert into public.trek_guides (trek_id, guide_id, position)
select m.new_id, gm.new_id, tg.position
from src_treks m join public.trek_guides tg on tg.trek_id = m.old_id join src_guides gm on gm.old_id = tg.guide_id;

-- 5. Reviews, settings and pages --------------------------------------------------------------------------------------

-- The company's real reviews, on this website too (one about a trek it doesn't have is about the company).
insert into public.reviews
select (jsonb_populate_record(null::public.reviews, pg_temp.map_photos(to_jsonb(r)) || jsonb_build_object(
  'id', gen_random_uuid(), 'site_id', 'langtang',
  'trek_id', (select tm.new_id from src_treks tm where tm.old_id = r.trek_id),
  'created_at', now(), 'created_by', null::uuid, 'updated_at', now(), 'updated_by', null::uuid
))).*
from public.reviews r
where r.site_id = 'ttn';


-- The same company (a sister company of Travel To Nepal): its licences and review profile; treklangtang.com's own
-- email, office and social profiles. Check the legal name and licence numbers in Settings before going live.
update public.site_settings s
set (phone_country_code, phone_number, email, office_address, office_days, office_opens, office_closes, reply_languages,
     legal_name, legal_form, founded_year, tourism_registration, tourism_licence, company_registration, pan_number,
     taan_number, memberships, staff_insurer, payments_note, certificate_photo_id, facebook_url, instagram_url,
     youtube_url, tripadvisor_url, google_business_url, share_photo_id, linkedin_url, google_review_url,
     pan_certificate_photo_id, google_maps_url, google_maps_embed_url, updated_at) =
    ('977', '9847693070', 'inquiry@treklangtang.com', 'Jhochhen Tole, Basantapur, Kathmandu, Nepal', m.office_days, '10:00', '18:00', m.reply_languages,
     m.legal_name, m.legal_form, m.founded_year, m.tourism_registration, m.tourism_licence, m.company_registration, m.pan_number,
     m.taan_number, m.memberships, m.staff_insurer, m.payments_note, pg_temp.map_photo(m.certificate_photo_id),
     'https://www.facebook.com/treklangtang', 'https://www.instagram.com/treklangtang.official/',
     '', m.tripadvisor_url, m.google_business_url, pg_temp.map_photo(m.share_photo_id), 'https://www.linkedin.com/company/treklangtang/', m.google_review_url,
     pg_temp.map_photo(m.pan_certificate_photo_id), m.google_maps_url, m.google_maps_embed_url, now())
from public.site_settings m
where m.site_id = 'ttn' and s.site_id = 'langtang';

update public.site_pages p
set (eyebrow, heading, intro, seo_title, seo_description, seo_keyword, photo_id, share_photo_id, founder_author_id, content, updated_at) =
    (pg_temp.rename(m.eyebrow), pg_temp.rename(m.heading), pg_temp.rename(m.intro), pg_temp.rename(m.seo_title),
     pg_temp.rename(m.seo_description), m.seo_keyword, pg_temp.map_photo(m.photo_id), pg_temp.map_photo(m.share_photo_id),
     (select am.new_id from src_authors am where am.old_id = m.founder_author_id),
     pg_temp.rename(pg_temp.map_photos(m.content)::text)::jsonb, now())
from public.site_pages m
where m.site_id = 'ttn' and m.slug in ('about', 'contact', 'terms', 'privacy', 'impressum', 'cookies')
  and p.site_id = 'langtang' and p.slug = m.slug;

insert into public.site_page_photos (site_id, page_slug, position, photo_id)
select 'langtang', pp.page_slug, pp.position, pg_temp.map_photo(pp.photo_id)
from public.site_page_photos pp
where pp.site_id = 'ttn' and pp.page_slug in ('about', 'contact');

update public.sites
set home_trek_id = (select t.id from public.treks t where t.site_id = 'langtang' and t.slug = 'langtang-valley-trek'),
    updated_at = now()
where id = 'langtang';

do $$
begin
  if exists (
    select 1 from public.treks t join public.photos p on p.id = t.cover_photo_id where t.site_id = 'langtang' and p.site_id <> 'langtang'
    union all
    select 1 from public.trek_guides tg join public.treks t on t.id = tg.trek_id join public.trekking_guides g on g.id = tg.guide_id
    where t.site_id = 'langtang' and g.site_id <> 'langtang'
  ) then
    raise exception 'The Trek Langtang website still points at another website''s photo or person';
  end if;
  if (select home_trek_id from public.sites where id = 'langtang') is null then
    raise exception 'The Trek Langtang website has no main trek';
  end if;
end;
$$;
