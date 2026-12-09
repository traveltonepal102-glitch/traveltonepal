-- Saving a review changes only the websites whose ticks changed in the form (decided 2026-12-09, after a code review).
--
-- Reviews are shared, so admins working on different websites edit the same review. Until now a save wrote where it
-- shows on every website from the form as it was opened: a typo fixed in an old form took the review off a website
-- another admin had just ticked. `p_websites` now lists only the websites that changed, each
-- `{ site_id, shown, trek_ids }`: `shown` false takes the review off that website (its trek pages go with it), true
-- shows it there on these trek pages, in this order (the first is its main trek: the order they were ticked in).
-- Websites not listed keep what they have.

begin;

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
    -- Only the websites listed change; every other website keeps what it has (another admin may have just changed it).
    delete from public.review_websites w
    using jsonb_array_elements(p_websites) item
    where w.review_id = saved_id
      and w.site_id = item ->> 'site_id'
      and not coalesce((item ->> 'shown')::boolean, true);

    insert into public.review_websites (review_id, site_id)
    select saved_id, item ->> 'site_id'
    from jsonb_array_elements(p_websites) item
    where coalesce((item ->> 'shown')::boolean, true)
    on conflict (review_id, site_id) do nothing;

    delete from public.review_website_treks wt
    using jsonb_array_elements(p_websites) item
    where wt.review_id = saved_id
      and wt.site_id = item ->> 'site_id';

    insert into public.review_website_treks (review_id, site_id, trek_id, position)
    select saved_id, item ->> 'site_id', trek.value::uuid, (trek.ordinality - 1)::smallint
    from jsonb_array_elements(p_websites) item
    cross join lateral jsonb_array_elements_text(coalesce(item -> 'trek_ids', '[]'::jsonb)) with ordinality as trek (value, ordinality)
    where coalesce((item ->> 'shown')::boolean, true);
  end if;

  update public.reviews set updated_at = now(), updated_by = auth.uid() where id = saved_id and p_review is null;

  return saved_id;
end;
$$;

notify pgrst, 'reload schema';

commit;
