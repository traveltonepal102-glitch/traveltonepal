-- Languages and currencies as reference tables (decided 2026-11-30), so adding a language (French…) or a currency is
-- one row instead of a migration rewriting 20 checks. Every `locale` and `currency` column now has a foreign key to
-- `languages` / `currencies`; the array and object columns (sites.extra_languages, sites.language_currencies,
-- authors.writes_in) are checked by a trigger against them; authors may write in any number of languages. A translated
-- address may not be one of the websites' own addresses, listed in `reserved_addresses` (one row per address, so a new
-- language adds its own). The same values as before: nothing changes for the websites.
--
-- Adding a language later: insert it into `languages` (and its addresses into `reserved_addresses`), add it to the
-- shared config (`SITE_LANGUAGES`, `sitePagePaths`…) and to the websites whose code gets its words.

create table public.languages (
  code text primary key check (code ~ '^[a-z]{2}$'),
  name text not null check (char_length(name) between 1 and 40)
);
create table public.currencies (
  code text primary key check (code ~ '^[A-Z]{3}$'),
  sign text not null check (char_length(sign) between 1 and 4)
);
create table public.reserved_addresses (
  address text primary key check (address ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

comment on table public.languages is 'The languages a website may be in (codes as in @ttn/config/siteLanguage SITE_LANGUAGES).';
comment on table public.currencies is 'The currencies a website''s prices may be typed in.';
comment on table public.reserved_addresses is 'The websites'' own page addresses in every language: no trek or guide may take one as its translated address.';

insert into public.languages (code, name) values ('en', 'English'), ('de', 'German');
insert into public.currencies (code, sign) values ('USD', '$'), ('EUR', '€');
insert into public.reserved_addresses (address) values ('about'), ('contact'), ('blogs'), ('terms'), ('privacy'), ('impressum'), ('cookies'), ('book'), ('treks'), ('ueber-uns'), ('kontakt'), ('blog'), ('agb'), ('datenschutz'), ('buchen'), ('language'), ('api'), ('whatsapp'), ('email'), ('review');

alter table public.languages enable row level security;
alter table public.currencies enable row level security;
alter table public.reserved_addresses enable row level security;
create policy "Admins read languages" on public.languages for select to authenticated using ((select public.is_admin()));
create policy "Admins read currencies" on public.currencies for select to authenticated using ((select public.is_admin()));
create policy "Admins read reserved addresses" on public.reserved_addresses for select to authenticated using ((select public.is_admin()));
grant select on public.languages, public.currencies, public.reserved_addresses to authenticated;

-- ---------------------------------------------------------------------------------------------------------------
-- Every locale and currency column refers to the tables (instead of a fixed list each)

alter table public.article_section_translations drop constraint article_section_translations_locale_check,
  add constraint article_section_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.article_translations drop constraint article_translations_locale_check,
  add constraint article_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.author_translations drop constraint author_translations_locale_check,
  add constraint author_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.region_nearby_trek_translations drop constraint region_nearby_trek_translations_locale_check,
  add constraint region_nearby_trek_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.region_translations drop constraint region_translations_locale_check,
  add constraint region_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.site_page_translations drop constraint site_page_translations_locale_check,
  add constraint site_page_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.trek_day_translations drop constraint trek_day_translations_locale_check,
  add constraint trek_day_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.trek_departure_translations drop constraint trek_departure_translations_locale_check,
  add constraint trek_departure_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.trek_group_price_translations drop constraint trek_group_price_translations_locale_check,
  add constraint trek_group_price_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.trek_translations drop constraint trek_translations_locale_check,
  add constraint trek_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.trekking_guide_translations drop constraint trekking_guide_translations_locale_check,
  add constraint trekking_guide_translations_locale_fkey foreign key (locale) references public.languages (code);
alter table public.sites drop constraint sites_language_check,
  add constraint sites_language_fkey foreign key (language) references public.languages (code);
alter table public.sites drop constraint sites_currency_check,
  add constraint sites_currency_fkey foreign key (currency) references public.currencies (code);
alter table public.trek_currency_prices drop constraint trek_currency_prices_currency_check,
  add constraint trek_currency_prices_currency_fkey foreign key (currency) references public.currencies (code);
alter table public.trek_group_price_amounts drop constraint trek_group_price_amounts_currency_check,
  add constraint trek_group_price_amounts_currency_fkey foreign key (currency) references public.currencies (code);
alter table public.sites drop constraint sites_extra_languages_check,
  add constraint sites_extra_languages_check check (not (language = any (extra_languages)));
alter table public.authors drop constraint authors_writes_in_check,
  add constraint authors_writes_in_check check (cardinality(writes_in) >= 1);

-- The array and object columns: every value a known language or currency.
create function public.check_known_codes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_table_name = 'sites' then
    if exists (select 1 from unnest(new.extra_languages) as l where not exists (select 1 from public.languages x where x.code = l))
       or exists (select 1 from jsonb_each_text(new.language_currencies) as c (language, currency)
                  where not exists (select 1 from public.languages x where x.code = c.language)
                     or not exists (select 1 from public.currencies x where x.code = c.currency)) then
      raise exception 'Unknown language or currency' using errcode = '23514';
    end if;
  elsif tg_table_name = 'authors' then
    if exists (select 1 from unnest(new.writes_in) as l where not exists (select 1 from public.languages x where x.code = l)) then
      raise exception 'Unknown language' using errcode = '23514';
    end if;
  end if;
  return new;
end;
$$;

revoke execute on function public.check_known_codes() from public;

create trigger sites_known_codes before insert or update of extra_languages, language_currencies on public.sites
  for each row execute function public.check_known_codes();
create trigger authors_known_codes before insert or update of writes_in on public.authors
  for each row execute function public.check_known_codes();

-- save_site: any known currency for an extra language.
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
      case when exists (select 1 from public.currencies x where x.code = p_site -> 'language_currencies' ->> l) then p_site -> 'language_currencies' ->> l end,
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

-- check_translation_address: the reserved addresses from their table.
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
  if new.slug is not null and exists (select 1 from public.reserved_addresses r where r.address = new.slug) then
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

