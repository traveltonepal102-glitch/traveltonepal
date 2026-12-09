-- Shared reviews (decided 2026-12-09).
--
-- Until now each website had its own copies of a review: the same Google review was typed (or copied) up to nine
-- times, and a fix had to be made on each copy. From now on:
--   * `reviews` holds each review once. `site_id` stays as the website it was added on: its photos come from that
--     website's photo library (check_photo_website keeps that), and its words and photos are edited while working on it.
--   * `review_websites` says which websites show it, each with its own trek (optional; one of that website's treks).
--     No row: that website doesn't show it.
--   * `review_profiles` are the review pages a review comes from (e.g. Trek Langtang Private Limited on Google), with
--     their overall rating typed from the review site. Every review names its profile, so a website showing a review
--     of another business says whose review it is.
--   * `site_review_settings` gives each website its own profile (its rating above the reviews; reviews from it are
--     "ours") and how its reviews look: the website's own cards ('site') or Google's look ('google').
-- The views the websites read keep every column they had (new ones are added at the end), so websites deployed before
-- this keep working.

-- 1. Review profiles -----------------------------------------------------------------------------------------------

-- One transaction: all of it or nothing (the CLI runs a file's statements one by one).
begin;

-- The websites read these tables through their views while this runs: taking every lock first, in one order, makes a
-- read wait a moment instead of deadlocking with the changes below (a read locks the view first, then its tables).
lock table public.web_reviews, public.web_review_ratings, public.reviews, public.review_photos, public.review_ratings in access exclusive mode;

create table public.review_profiles (
  id uuid primary key default gen_random_uuid(),
  source public.review_source not null default 'google',
  -- The business as the review site names it.
  name text not null check (char_length(btrim(name)) between 1 and 120),
  -- Its reviews page on the review site (where "See all reviews" goes).
  url text not null check (url ~ '^https://' and char_length(url) <= 500),
  -- The overall rating and count, copied from the review site; both or neither.
  rating numeric(2, 1) check (rating between 1 and 5),
  review_count integer check (review_count between 1 and 100000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null,
  constraint review_profiles_url_key unique (url),
  constraint review_profiles_rating_pair check ((rating is null) = (review_count is null))
);

alter table public.review_profiles enable row level security;
revoke all on public.review_profiles from anon, authenticated;
grant select, insert, update, delete on public.review_profiles to authenticated;
create policy "Admins read review profiles" on public.review_profiles for select to authenticated using ((select public.is_admin()));
create policy "Admins add review profiles" on public.review_profiles for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit review profiles" on public.review_profiles for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Super admins remove review profiles" on public.review_profiles for delete to authenticated using ((select public.is_super_admin()));

-- Every review checked so far is a Google review of one of these two (2026-12-09: all of Trek Langtang's links open its
-- place 0x1301a856d347f7cd; Manaslu's samples and "Eric" link to Travel To Nepal). The ratings move here from
-- review_ratings, which only Trek Langtang had.
insert into public.review_profiles (id, source, name, url, rating, review_count)
values
  (
    '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d01',
    'google',
    'Trek Langtang Private Limited',
    'https://www.google.com/maps/place/Trek+Langtang+Private+Limited/@27.7024015,85.3068566,17z/data=!4m8!3m7!1s0x39eb19e4fae1c935:0x1301a856d347f7cd!8m2!3d27.7024015!4d85.3068566!9m1!1b1!16s%2Fg%2F11nbjk67dd',
    (select rating from public.review_ratings where site_id = 'langtang' and source = 'google'),
    (select review_count from public.review_ratings where site_id = 'langtang' and source = 'google')
  ),
  ('6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d02', 'google', 'Travel To Nepal', 'https://share.google/osOdPzOqwlhdHFzsm', null, null);

alter table public.reviews add column profile_id uuid references public.review_profiles (id) on delete restrict;

update public.reviews
set profile_id = case when site_id = 'manaslu' then '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d02'::uuid else '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d01'::uuid end;

alter table public.reviews alter column profile_id set not null;
create index reviews_profile_id_idx on public.reviews (profile_id);

-- 2. Which websites show a review ----------------------------------------------------------------------------------

create table public.review_websites (
  review_id uuid not null references public.reviews (id) on delete cascade,
  site_id text not null references public.sites (id) on delete cascade,
  -- The trek it is about on that website; null: about the company.
  trek_id uuid,
  created_at timestamptz not null default now(),
  primary key (review_id, site_id),
  constraint review_websites_trek_fkey foreign key (trek_id, site_id) references public.treks (id, site_id) on delete set null (trek_id)
);

create index review_websites_site_id_idx on public.review_websites (site_id);
create index review_websites_trek_id_idx on public.review_websites (trek_id) where trek_id is not null;

alter table public.review_websites enable row level security;
revoke all on public.review_websites from anon, authenticated;
grant select, insert, update, delete on public.review_websites to authenticated;
create policy "Admins read review websites" on public.review_websites for select to authenticated using ((select public.is_admin()));
create policy "Admins add review websites" on public.review_websites for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit review websites" on public.review_websites for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins remove review websites" on public.review_websites for delete to authenticated using ((select public.is_admin()));

-- 3. One review instead of its copies --------------------------------------------------------------------------------

-- Trek Langtang's copies of Cody Simpson's and Akanksha Agrawal's reviews had each other's words; the copies on the
-- seven other websites (typed from Google on 2026-10-28) agree, so theirs are kept.
update public.reviews kept
set quote = other.quote
from public.reviews other
where kept.site_id = 'langtang'
  and other.site_id = 'ttn'
  and lower(btrim(kept.reviewer_name)) = lower(btrim(other.reviewer_name))
  and kept.quote <> other.quote
  and exists (
    select 1 from public.reviews twin
    where lower(btrim(twin.reviewer_name)) <> lower(btrim(kept.reviewer_name)) and twin.quote = kept.quote
  );

-- The copies of one review: same profile, same review site, same reviewer. Trek Langtang's copy is kept (its links were
-- checked against Google on 2026-12-08; two of them are other share links of the same review), else Travel To Nepal's.
create temporary table review_merge as
select
  id as old_id,
  first_value(id) over (
    partition by profile_id, source, lower(btrim(reviewer_name))
    order by (site_id = 'langtang') desc, (site_id = 'ttn') desc, created_at, id
  ) as keep_id
from public.reviews
where profile_id = '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d01';

-- Each website keeps showing what it showed, about the same trek.
insert into public.review_websites (review_id, site_id, trek_id)
select coalesce(m.keep_id, r.id), r.site_id, r.trek_id
from public.reviews r
left join review_merge m on m.old_id = r.id
where r.is_shown
on conflict (review_id, site_id) do nothing;

-- The copies go (with their photo rows; the photo files stay in each website's library, now unused).
delete from public.reviews where id in (select old_id from review_merge where old_id <> keep_id);
drop table review_merge;

-- A review is in the list once, whichever website added it.
alter table public.reviews drop constraint reviews_site_url_key;
alter table public.reviews add constraint reviews_url_key unique (url);

comment on column public.reviews.site_id is 'The website the review was added on: its photos come from that website''s library and its words are edited there. Where it shows: review_websites.';

-- 4. Each website's review settings ---------------------------------------------------------------------------------

create table public.site_review_settings (
  site_id text primary key references public.sites (id) on delete cascade,
  -- The website's own profile: its rating shows above the reviews, and its reviews are the website's own.
  profile_id uuid references public.review_profiles (id) on delete set null,
  -- 'site': the website's own cards; 'google': Google's look (as on Trek Langtang, 2026-12-08).
  style text not null default 'site' check (style in ('site', 'google')),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id) on delete set null
);

alter table public.site_review_settings enable row level security;
revoke all on public.site_review_settings from anon, authenticated;
grant select, insert, update, delete on public.site_review_settings to authenticated;
create policy "Admins read review settings" on public.site_review_settings for select to authenticated using ((select public.is_admin()));
create policy "Admins add review settings" on public.site_review_settings for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit review settings" on public.site_review_settings for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

insert into public.site_review_settings (site_id, profile_id, style)
values
  ('langtang', '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d01', 'google'),
  ('ttn', '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d02', 'site');

-- 5. What the websites read --------------------------------------------------------------------------------------------

-- The reviews the website shows; the old columns in their old order, then the review's profile and whether it is the
-- website's own.
create or replace view public.web_reviews as
select
  r.id,
  r.source,
  r.url,
  r.reviewer_name,
  r.reviewer_country,
  r.rating,
  r.title,
  r.quote,
  r.reviewed_on,
  tr.slug as trek_slug,
  t.name as trek_name,
  p.id as photo_id,
  p.variant_widths as photo_variant_widths,
  p.placeholder as photo_placeholder,
  p.file_name as photo_file_name,
  coalesce((
    select jsonb_agg(jsonb_build_object(
      'cover_id', rp_p.id, 'cover_width', rp_p.width, 'cover_height', rp_p.height, 'cover_variant_widths', rp_p.variant_widths,
      'cover_file_name', rp_p.file_name, 'cover_placeholder', rp_p.placeholder, 'cover_place', rp_p.place,
      'cover_alt_text', rp_p.alt_text, 'cover_caption', rp_p.description
    ) order by rp.position)
    from public.review_photos rp
    join public.photos rp_p on rp_p.id = rp.photo_id
    where rp.review_id = r.id
  ), '[]'::jsonb) as photos,
  coalesce((
    select jsonb_object_agg(tn.locale, tn.name)
    from public.trek_translations tn
    where tn.trek_id = tr.id
      and (tn.locale = public.site_language(tr.site_id) or (tn.is_published and tn.locale = any (public.site_languages(tr.site_id))))
  ), '{}'::jsonb) as trek_names,
  pr.name as profile_name,
  pr.url as profile_url,
  coalesce(pr.id = srs.profile_id, false) as is_own_profile
from public.review_websites w
join public.reviews r on r.id = w.review_id
join public.review_profiles pr on pr.id = r.profile_id
left join public.site_review_settings srs on srs.site_id = w.site_id
left join public.treks tr on tr.id = w.trek_id and tr.status = 'published' and tr.site_id = w.site_id
left join public.trek_translations t on t.trek_id = tr.id and t.locale = public.site_language(w.site_id)
left join public.photos p on p.id = r.photo_id
where w.site_id = public.web_site_id();

-- The website's own profile's rating (as before: one row per review site with a rating), for websites deployed before
-- web_review_settings.
create or replace view public.web_review_ratings as
select pr.source, pr.rating, pr.review_count, pr.url as profile_url
from public.site_review_settings srs
join public.review_profiles pr on pr.id = srs.profile_id
where srs.site_id = public.web_site_id()
  and pr.rating is not null;

-- One row: how the website shows its reviews and its own profile (all null without one).
create view public.web_review_settings as
select
  coalesce(srs.style, 'site') as style,
  pr.source as profile_source,
  pr.name as profile_name,
  pr.url as profile_url,
  pr.rating as profile_rating,
  pr.review_count as profile_review_count
from public.sites s
left join public.site_review_settings srs on srs.site_id = s.id
left join public.review_profiles pr on pr.id = srs.profile_id
where s.id = public.web_site_id();

revoke all on public.web_review_settings from public, authenticated;
grant select on public.web_review_settings to anon;

-- 6. Saving -------------------------------------------------------------------------------------------------------------

drop function public.save_review(uuid, jsonb);
drop function public.save_review_ratings(jsonb, text);
drop table public.review_ratings;

alter table public.reviews drop column is_shown;
alter table public.reviews drop column trek_id;

-- Saves a review in one transaction. `p_review`: the review itself (null: leave it, e.g. when only the websites change);
-- a new review needs it, with `site_id` (the website it is added on) and `profile_id`. `p_websites`: every website that
-- shows it, [{ site_id, trek_id }] (null: leave them).
create function public.save_review(p_review_id uuid, p_review jsonb, p_websites jsonb)
returns uuid
language plpgsql
set search_path = ''
as $$
declare
  saved_id uuid;
begin
  if p_review_id is null and p_review is null then
    raise exception 'A new review needs its text' using errcode = '22023';
  end if;

  if p_review is null then
    select id into saved_id from public.reviews where id = p_review_id;
    if saved_id is null then
      raise exception 'Review not found' using errcode = 'P0002';
    end if;
  elsif p_review_id is null then
    insert into public.reviews (site_id, profile_id, source, url, reviewer_name, reviewer_country, rating, title, quote, reviewed_on, photo_id, updated_by)
    values (
      p_review ->> 'site_id',
      (p_review ->> 'profile_id')::uuid,
      (p_review ->> 'source')::public.review_source,
      p_review ->> 'url',
      p_review ->> 'reviewer_name',
      p_review ->> 'reviewer_country',
      (p_review ->> 'rating')::smallint,
      p_review ->> 'title',
      p_review ->> 'quote',
      (p_review ->> 'reviewed_on')::date,
      nullif(p_review ->> 'photo_id', '')::uuid,
      auth.uid()
    )
    returning id into saved_id;
  else
    update public.reviews
    set profile_id = (p_review ->> 'profile_id')::uuid,
        source = (p_review ->> 'source')::public.review_source,
        url = p_review ->> 'url',
        reviewer_name = p_review ->> 'reviewer_name',
        reviewer_country = p_review ->> 'reviewer_country',
        rating = (p_review ->> 'rating')::smallint,
        title = p_review ->> 'title',
        quote = p_review ->> 'quote',
        reviewed_on = (p_review ->> 'reviewed_on')::date,
        photo_id = nullif(p_review ->> 'photo_id', '')::uuid,
        updated_at = now(),
        updated_by = auth.uid()
    where id = p_review_id
    returning id into saved_id;

    if saved_id is null then
      raise exception 'Review not found' using errcode = 'P0002';
    end if;
  end if;

  if p_review is not null and jsonb_typeof(p_review -> 'photo_ids') = 'array' then
    delete from public.review_photos where review_id = saved_id;
    insert into public.review_photos (review_id, photo_id, position)
    select saved_id, photo.value::uuid, (photo.ordinality - 1)::smallint
    from jsonb_array_elements_text(p_review -> 'photo_ids') with ordinality as photo (value, ordinality);
  end if;

  if jsonb_typeof(p_websites) = 'array' then
    delete from public.review_websites w
    where w.review_id = saved_id
      and w.site_id not in (select item ->> 'site_id' from jsonb_array_elements(p_websites) item);

    insert into public.review_websites (review_id, site_id, trek_id)
    select saved_id, item ->> 'site_id', nullif(item ->> 'trek_id', '')::uuid
    from jsonb_array_elements(p_websites) item
    on conflict (review_id, site_id) do update set trek_id = excluded.trek_id;
  end if;

  update public.reviews set updated_at = now(), updated_by = auth.uid() where id = saved_id and p_review is null;

  return saved_id;
end;
$$;

revoke execute on function public.save_review(uuid, jsonb, jsonb) from public, anon;
grant execute on function public.save_review(uuid, jsonb, jsonb) to authenticated;

notify pgrst, 'reload schema';

commit;
