-- Mardi Trekking: the home page's Google description was 168 characters, past the ~155 Google shows. Same words, shorter.
update public.site_pages
set seo_description = 'Private Mardi Himal Treks with a licensed local guide: rhododendron forest, High Camp and the Base Camp viewpoint (4,500 m) in 7 days. Start any day.',
    updated_at = now()
where site_id = 'mardi' and slug = 'home';
