-- Faster travel guide lists (2026-11-28). The website builds failed with "canceling statement due to statement timeout":
-- web_travel_guides worked out every guide's reading time on every read, splitting every word of every section
-- (about 4 ms a guide: 110 ms for Travel To Nepal's list, 358 ms for Trek Langtang's 38 long posts), and the websites
-- read that list for nearly every page they build. With several websites building at once on the small database,
-- the reads queued and others (even 1 ms ones) passed anon's 3 s limit.
--
-- Now the reading time is stored with the guide's translation and kept current by triggers when its intro or its
-- sections' words change; the view reads the stored number. Same formula (200 words a minute, at least 1).

alter table public.article_translations add column read_minutes integer not null default 1 check (read_minutes >= 1);

-- A guide's reading time in one language: the words of its intro and of its sections' text (not the rich text's node
-- names or link addresses), at 200 words a minute.
create or replace function public.article_read_minutes(p_article_id uuid, p_locale text, p_intro text)
returns integer
language sql
stable
set search_path = public
as $$
  select greatest(1::numeric, ceil((( SELECT count(*) AS count
           FROM ( SELECT regexp_split_to_table(text_value.value #>> '{}'::text[], '\s+'::text) AS word
                   FROM article_sections s
                     JOIN article_section_translations st ON st.section_id = s.id AND st.locale = p_locale
                     CROSS JOIN LATERAL jsonb_path_query(st.content, 'strict $.**'::jsonpath) text_value(value)
                  WHERE s.article_id = p_article_id AND jsonb_typeof(text_value.value) = 'string'::text AND ((text_value.value #>> '{}'::text[]) <> ALL (ARRAY['doc'::text, 'paragraph'::text, 'text'::text, 'heading'::text, 'bulletList'::text, 'orderedList'::text, 'listItem'::text, 'bold'::text, 'italic'::text, 'link'::text, 'hardBreak'::text])) AND (text_value.value #>> '{}'::text[]) !~ '^(/|https?:|mailto:)'::text
                UNION ALL
                 SELECT regexp_split_to_table(p_intro, '\s+'::text) AS regexp_split_to_table) words
          WHERE words.word <> ''::text))::numeric / 200.0))::integer ::integer
$$;

-- The intro is on the row itself: counted before it is saved.
create or replace function public.article_translations_read_minutes()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.read_minutes := public.article_read_minutes(new.article_id, new.locale, new.intro);
  return new;
end;
$$;

create trigger article_translations_read_minutes
before insert or update of intro on public.article_translations
for each row execute function public.article_translations_read_minutes();

-- Sections changed: count each guide and language they belong to again, once per statement (a save replaces many).
create or replace function public.article_sections_read_minutes()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  update public.article_translations t
  set read_minutes = public.article_read_minutes(t.article_id, t.locale, t.intro)
  from (
    select distinct s.article_id, c.locale
    from changed_sections c
    join public.article_sections s on s.id = c.section_id
  ) changed
  where t.article_id = changed.article_id and t.locale = changed.locale;
  return null;
end;
$$;

create trigger article_section_translations_read_minutes_insert
after insert on public.article_section_translations
referencing new table as changed_sections
for each statement execute function public.article_sections_read_minutes();

create trigger article_section_translations_read_minutes_update
after update on public.article_section_translations
referencing new table as changed_sections
for each statement execute function public.article_sections_read_minutes();

create trigger article_section_translations_read_minutes_delete
after delete on public.article_section_translations
referencing old table as changed_sections
for each statement execute function public.article_sections_read_minutes();

-- A section removed: its words go too. (Its words' rows are deleted with it, after it is gone, so the triggers above
-- can't find its guide any more: this one reads the guide from the section itself.)
create or replace function public.article_sections_removed_read_minutes()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  update public.article_translations t
  set read_minutes = public.article_read_minutes(t.article_id, t.locale, t.intro)
  where t.article_id in (select distinct removed.article_id from removed_sections removed);
  return null;
end;
$$;

create trigger article_sections_read_minutes_delete
after delete on public.article_sections
referencing old table as removed_sections
for each statement execute function public.article_sections_removed_read_minutes();

-- Today's guides.
update public.article_translations
set read_minutes = public.article_read_minutes(article_id, locale, intro);

create or replace view public.web_travel_guides as
SELECT a.id,
    a.slug,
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
    p.description AS cover_caption
   FROM articles a
     JOIN article_translations t ON t.article_id = a.id
     LEFT JOIN regions r ON r.id = a.site_region_id
     LEFT JOIN photos p ON p.id = a.cover_photo_id
     LEFT JOIN authors au ON au.id = a.author_id
     LEFT JOIN trekking_guides ag ON ag.id = au.guide_id
  WHERE a.status = 'published'::article_status AND a.site_id = web_site_id() AND a.published_on <= (now() AT TIME ZONE 'Asia/Kathmandu'::text)::date;

do $$
begin
  if exists (select 1 from public.article_translations where read_minutes <> public.article_read_minutes(article_id, locale, intro)) then
    raise exception 'a stored reading time differs from the counted one';
  end if;
end $$;
