-- A review on several trek pages of a website (decided 2026-12-09).
--
-- Until now a website showing a review picked one of its treks for it, or none ("about the company"). A review often
-- speaks for the company and for more than one trek, so a website now picks any number of its treks:
--   * every website that shows a review (`review_websites`) shows it on its home page (and About), as before;
--   * `review_website_treks` lists the trek pages of that website that show it too, in the admin's order.
-- `web_reviews` keeps one row per review and every column it had: `trek_slug`, `trek_name` and `trek_names` are the
-- first trek's, so websites deployed before this keep working (they show it on its first trek's page only); the new
-- `trek_slugs` (at the end) lists every trek's main address.

begin;

-- Views before tables, as the websites read them (no deadlock with a read in between).
lock table public.web_reviews, public.review_websites in access exclusive mode;

create table public.review_website_treks (
  review_id uuid not null,
  site_id text not null,
  trek_id uuid not null,
  position smallint not null default 0,
  created_at timestamptz not null default now(),
  primary key (review_id, site_id, trek_id),
  constraint review_website_treks_website_fkey foreign key (review_id, site_id) references public.review_websites (review_id, site_id) on delete cascade,
  constraint review_website_treks_trek_fkey foreign key (trek_id, site_id) references public.treks (id, site_id) on delete cascade
);

comment on table public.review_website_treks is 'The trek pages of a website that show a review, besides its home page (review_websites).';

create index review_website_treks_trek_id_idx on public.review_website_treks (trek_id);
create index review_website_treks_site_id_idx on public.review_website_treks (site_id);

alter table public.review_website_treks enable row level security;
revoke all on public.review_website_treks from anon, authenticated;
grant select, insert, update, delete on public.review_website_treks to authenticated;
create policy "Admins read review trek pages" on public.review_website_treks for select to authenticated using ((select public.is_admin()));
create policy "Admins add review trek pages" on public.review_website_treks for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit review trek pages" on public.review_website_treks for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins remove review trek pages" on public.review_website_treks for delete to authenticated using ((select public.is_admin()));

insert into public.review_website_treks (review_id, site_id, trek_id, position)
select review_id, site_id, trek_id, 0
from public.review_websites
where trek_id is not null;

-- The same columns (the first trek's slug and names), plus `trek_slugs`: every published trek's main address, in order.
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
  coalesce(pr.id = srs.profile_id, false) as is_own_profile,
  coalesce((
    select array_agg(pt.slug order by wt.position, pt.slug)
    from public.review_website_treks wt
    join public.treks pt on pt.id = wt.trek_id and pt.status = 'published'
    where wt.review_id = w.review_id and wt.site_id = w.site_id
  ), '{}'::text[]) as trek_slugs
from public.review_websites w
join public.reviews r on r.id = w.review_id
join public.review_profiles pr on pr.id = r.profile_id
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

alter table public.review_websites drop constraint review_websites_trek_fkey;
drop index public.review_websites_trek_id_idx;
alter table public.review_websites drop column trek_id;

comment on table public.review_websites is 'The websites that show a review (on their home page; review_website_treks adds trek pages).';

-- `p_websites`: every website that shows the review, [{ site_id, trek_ids: [...] }] in the order the trek pages were
-- picked (null: leave them). The rest as before.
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

notify pgrst, 'reload schema';

commit;
