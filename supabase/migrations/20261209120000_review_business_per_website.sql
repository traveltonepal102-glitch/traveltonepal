-- Each website's own Google business, typed on that website (decided 2026-12-09, replacing the shared review pages of
-- 20261209100000).
--
-- The admin's Reviews screen now shows one section for the website "Working on" shows: the cards' look and its Google
-- business (name, link to its reviews, overall rating and number of reviews), saved for that website only. So:
--   * `site_review_settings` holds the business itself (`business_name`, `business_url`, `rating`, `review_count`);
--     `review_profiles` and `site_review_settings.profile_id` go.
--   * a review says whose business it is with `reviews.business_site_id` (the website whose Google business it is of;
--     "Review of" in the review editor), replacing `reviews.profile_id`. A card names that website's business (its
--     typed name, else the website's name), and the review is a website's own when it is that website's business or
--     both websites have the same Google link.
-- The data moves over: Trek Langtang gets Trek Langtang Private Limited (5.0 from 10 reviews; it had been set to Travel
-- To Nepal's page by mistake), Travel To Nepal its own page; reviews of those pages become theirs.
-- The views keep their columns, so the websites need no change.

begin;

-- Views before tables, as the websites read them (no deadlock with a read in between).
lock table public.web_reviews, public.web_review_settings, public.web_review_ratings, public.reviews, public.site_review_settings, public.review_profiles in access exclusive mode;

-- 1. The website's business ------------------------------------------------------------------------------------------

alter table public.site_review_settings
  add column business_name text check (char_length(btrim(business_name)) between 1 and 120),
  add column business_url text check (business_url ~ '^https://' and char_length(business_url) <= 500),
  add column rating numeric(2, 1) check (rating between 1 and 5),
  add column review_count integer check (review_count between 1 and 100000),
  add constraint site_review_settings_business_pair check ((business_name is null) = (business_url is null)),
  add constraint site_review_settings_rating_pair check ((rating is null) = (review_count is null)),
  add constraint site_review_settings_rating_needs_business check (rating is null or business_url is not null);

comment on column public.site_review_settings.business_name is 'The website''s business as Google names it (with business_url, or neither).';
comment on column public.site_review_settings.business_url is 'Its reviews page on Google: "See all reviews" goes there.';
comment on column public.site_review_settings.rating is 'The overall rating copied from Google (with review_count, or neither); never worked out from the reviews.';

insert into public.site_review_settings (site_id) values ('langtang'), ('ttn') on conflict (site_id) do nothing;

update public.site_review_settings s
set business_name = p.name, business_url = p.url, rating = p.rating, review_count = p.review_count
from public.review_profiles p
where (s.site_id = 'langtang' and p.id = '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d01')
   or (s.site_id = 'ttn' and p.id = '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d02');

-- 2. Whose business a review is of ----------------------------------------------------------------------------------

alter table public.reviews add column business_site_id text references public.sites (id) on delete restrict;

update public.reviews
set business_site_id = case profile_id
  when '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d01' then 'langtang'
  when '6f0c1c8e-52a4-4b7e-9d0e-2a1f3b7c5d02' then 'ttn'
  else site_id
end;

alter table public.reviews alter column business_site_id set not null;
create index reviews_business_site_id_idx on public.reviews (business_site_id);
comment on column public.reviews.business_site_id is 'The website whose Google business the review is of ("Review of"): its business name labels the card elsewhere.';

-- 3. The views (same columns) ---------------------------------------------------------------------------------------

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
  coalesce(bs.business_name, b.name) as profile_name,
  bs.business_url as profile_url,
  (r.business_site_id = w.site_id or coalesce(bs.business_url = srs.business_url, false)) as is_own_profile,
  coalesce((
    select array_agg(pt.slug order by wt.position, pt.slug)
    from public.review_website_treks wt
    join public.treks pt on pt.id = wt.trek_id and pt.status = 'published'
    where wt.review_id = w.review_id and wt.site_id = w.site_id
  ), '{}'::text[]) as trek_slugs
from public.review_websites w
join public.reviews r on r.id = w.review_id
join public.sites b on b.id = r.business_site_id
left join public.site_review_settings bs on bs.site_id = r.business_site_id
left join public.site_review_settings srs on srs.site_id = w.site_id
left join lateral (
  select ft.id, ft.slug, ft.site_id
  from public.review_website_treks wt
  join public.treks ft on ft.id = wt.trek_id and ft.status = 'published'
  where wt.review_id = w.review_id and wt.site_id = w.site_id
  order by wt.position, ft.slug
  limit 1
) tr on true
left join public.trek_translations t on t.trek_id = tr.id and t.locale = public.site_language(w.site_id)
left join public.photos p on p.id = r.photo_id
where w.site_id = public.web_site_id();

create or replace view public.web_review_ratings as
select 'google'::public.review_source as source, srs.rating, srs.review_count, srs.business_url as profile_url
from public.site_review_settings srs
where srs.site_id = public.web_site_id()
  and srs.rating is not null;

create or replace view public.web_review_settings as
select
  coalesce(srs.style, 'site') as style,
  case when srs.business_url is not null then 'google'::public.review_source end as profile_source,
  srs.business_name as profile_name,
  srs.business_url as profile_url,
  srs.rating as profile_rating,
  srs.review_count as profile_review_count
from public.sites s
left join public.site_review_settings srs on srs.site_id = s.id
where s.id = public.web_site_id();

-- 4. Saving: `p_review.business_site_id` instead of `profile_id` --------------------------------------------------------

create or replace function public.save_review(p_review_id uuid, p_review jsonb, p_websites jsonb)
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
    insert into public.reviews (site_id, business_site_id, source, url, reviewer_name, reviewer_country, rating, title, quote, reviewed_on, photo_id, updated_by)
    values (
      p_review ->> 'site_id',
      p_review ->> 'business_site_id',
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
    set business_site_id = p_review ->> 'business_site_id',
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
    -- A website left out stops showing it (its trek pages go with it).
    delete from public.review_websites w
    where w.review_id = saved_id
      and w.site_id not in (select item ->> 'site_id' from jsonb_array_elements(p_websites) item);

    insert into public.review_websites (review_id, site_id)
    select saved_id, item ->> 'site_id'
    from jsonb_array_elements(p_websites) item
    on conflict (review_id, site_id) do nothing;

    delete from public.review_website_treks where review_id = saved_id;
    insert into public.review_website_treks (review_id, site_id, trek_id, position)
    select saved_id, item ->> 'site_id', trek.value::uuid, (trek.ordinality - 1)::smallint
    from jsonb_array_elements(p_websites) item
    cross join lateral jsonb_array_elements_text(coalesce(item -> 'trek_ids', '[]'::jsonb)) with ordinality as trek (value, ordinality);
  end if;

  update public.reviews set updated_at = now(), updated_by = auth.uid() where id = saved_id and p_review is null;

  return saved_id;
end;
$$;

-- 5. The shared review pages go ------------------------------------------------------------------------------------

alter table public.reviews drop column profile_id;
alter table public.site_review_settings drop column profile_id;
drop table public.review_profiles;

notify pgrst, 'reload schema';

commit;
