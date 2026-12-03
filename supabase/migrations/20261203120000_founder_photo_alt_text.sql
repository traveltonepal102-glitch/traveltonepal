-- The founder's photo sends its alt text to the websites (2026-12-03, after the client found typed alt texts missing
-- on the pages): until now the About and trek pages could only show the founder's name, or nothing, as the photo's
-- image text. Same view as 20261129100000, with founder_photo_alt_text added at the end (only with photo consent).
create or replace view public.web_site_pages as
 SELECT s.slug,
    x.eyebrow,
    x.heading,
    x.intro,
    x.seo_title,
    x.seo_description,
    x.seo_keyword,
    x.content,
    x.updated_at,
    p.id AS cover_id,
    p.width AS cover_width,
    p.height AS cover_height,
    p.variant_widths AS cover_variant_widths,
    p.placeholder AS cover_placeholder,
    p.place AS cover_place,
    fa.name AS founder_name,
    ft.job_title AS founder_role,
        CASE
            WHEN fa.photo_consent THEN fp.id
            ELSE NULL::uuid
        END AS founder_photo_id,
        CASE
            WHEN fa.photo_consent THEN fp.variant_widths
            ELSE NULL::integer[]
        END AS founder_photo_variant_widths,
        CASE
            WHEN fa.photo_consent THEN fp.placeholder
            ELSE NULL::text
        END AS founder_photo_placeholder,
    COALESCE(( SELECT jsonb_agg(jsonb_build_object('id', sp.id, 'width', sp.width, 'height', sp.height, 'variant_widths', sp.variant_widths, 'file_name', sp.file_name, 'placeholder', sp.placeholder, 'place', sp.place, 'alt_text', sp.alt_text, 'caption', sp.description, 'position', pp."position") ORDER BY pp."position") AS jsonb_agg
           FROM site_page_photos pp
             JOIN photos sp ON sp.id = pp.photo_id
          WHERE pp.site_id = s.site_id AND pp.page_slug = s.slug), '[]'::jsonb) AS story_photos,
    sh.id AS share_id,
    sh.variant_widths AS share_variant_widths,
    sh.place AS share_place,
    p.file_name AS cover_file_name,
        CASE
            WHEN fa.photo_consent THEN fp.file_name
            ELSE NULL::text
        END AS founder_photo_file_name,
    sh.file_name AS share_file_name,
    s.created_at AS published_at,
    p.alt_text AS cover_alt_text,
    p.description AS cover_caption,
    sh.alt_text AS share_alt_text,
    sh.description AS share_caption,
    x.locale,
        CASE
            WHEN fa.photo_consent THEN fp.alt_text
            ELSE NULL::text
        END AS founder_photo_alt_text
   FROM site_pages s
     CROSS JOIN LATERAL ( SELECT site_language(s.site_id) AS locale,
            s.eyebrow,
            s.heading,
            s.intro,
            s.seo_title,
            s.seo_description,
            s.seo_keyword,
            s.content,
            s.updated_at
        UNION ALL
         SELECT pt.locale,
            pt.eyebrow,
            pt.heading,
            pt.intro,
            pt.seo_title,
            pt.seo_description,
            pt.seo_keyword,
            pt.content,
            pt.updated_at
           FROM site_page_translations pt
          WHERE pt.site_id = s.site_id AND pt.slug = s.slug AND pt.is_published AND (pt.locale = ANY (site_languages(s.site_id)))) x
     LEFT JOIN photos p ON p.id = s.photo_id
     LEFT JOIN authors fa ON fa.id = s.founder_author_id
     LEFT JOIN author_translations ft ON ft.author_id = fa.id AND ft.locale = x.locale
     LEFT JOIN photos fp ON fp.id = fa.photo_id
     LEFT JOIN photos sh ON sh.id = s.share_photo_id
  WHERE s.site_id = web_site_id();
