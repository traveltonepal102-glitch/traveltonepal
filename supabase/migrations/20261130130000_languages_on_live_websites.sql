-- Languages on a live website (2026-11-30, after the user added German to a live website and could not take it back):
-- the main language and currency stay fixed, but another language may be removed while nothing is published in it,
-- and its currency may change at any time (prices stay exact: see trek_price_currency). Text typed in a removed
-- language stays in the database, unpublished, and comes back if the language is added again.

-- True when the website has a page published in `p_language`: a trek, a travel guide or a fixed page.
create or replace function public.site_language_published(p_site text, p_language text)
 returns boolean
 language sql
 stable
 set search_path to ''
as $function$
  select exists (
      select 1 from public.trek_translations tt join public.treks t on t.id = tt.trek_id
      where t.site_id = p_site and tt.locale = p_language and tt.is_published
    ) or exists (
      select 1 from public.article_translations at join public.articles a on a.id = at.article_id
      where a.site_id = p_site and at.locale = p_language and at.is_published
    ) or exists (
      select 1 from public.site_page_translations sp where sp.site_id = p_site and sp.locale = p_language and sp.is_published
    );
$function$;

revoke all on function public.site_language_published(text, text) from public, anon;
grant execute on function public.site_language_published(text, text) to authenticated;

-- save_site: the live-website rules above.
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
  -- A live website may drop another language only while nothing is published in it (its addresses may be in Google).
  if current_site.is_live and exists (
    select 1 from unnest(current_site.extra_languages) as l
    where not (l = any (new_extra)) and public.site_language_published(p_site_id, l)
  ) then
    raise exception 'A language with published pages can''t be removed' using errcode = '22023';
  end if;

  -- Each extra language's currency (a valid one; else the main currency), only for the languages kept.
  new_currencies := coalesce((
    select jsonb_object_agg(l, coalesce(
      case when exists (select 1 from public.currencies x where x.code = p_site -> 'language_currencies' ->> l) then p_site -> 'language_currencies' ->> l end,
      current_site.language_currencies ->> l,
      coalesce(nullif(p_site ->> 'currency', ''), current_site.currency)))
    from unnest(new_extra) as l
  ), '{}'::jsonb);
  -- Another language's currency may change on a live website too: a price shows in a language's currency only once
  -- every group price of the trek is typed in it (trek_price_currency), else in the main currency, so it stays exact.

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
