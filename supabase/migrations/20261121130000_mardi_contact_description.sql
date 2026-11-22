-- Mardi Trekking: the Contact page's Google description (copied from Travel To Nepal) was 165 characters, past the ~155
-- Google shows, and named Kathmandu. A shorter one about this website's treks.
update public.site_pages
set seo_description = 'Ask a local about the Mardi Himal Trek and other treks from Pokhara: routes, permits, seasons and prices. Free, with no obligation to book.',
    updated_at = now()
where site_id = 'mardi' and slug = 'contact';
