-- Trek Langtang's Treks page (/treks, decided 2026-11-27) gets its row in Pages (decided 2026-12-09): its top (label,
-- heading, intro) and Google result were written in the website's code (apps/langtang treksPageWords.ts), so the admin
-- couldn't change them. Admin › Pages › List pages now shows "Treks" for this website (REGION_TREKS_PAGE_SITE_IDS),
-- and the website reads this row, the code's words only while the row has no text in the page's language.
-- The row starts with the words the website showed until now, in English and in German (German is offered there;
-- its Google description is shortened to the 200 characters a page's description may have).
-- save_site_pages only updates rows that exist, so the row has to be made here. web_site_pages sends every row of the
-- website, so no view changes.

insert into public.site_pages (site_id, slug, eyebrow, heading, intro, seo_title, seo_description, seo_keyword)
values (
  'langtang',
  'treks',
  'Langtang National Park · Nepal',
  'Our Langtang treks',
  'Every trek is private and starts on the day you choose, with a local guide from the Langtang region. Pick the valley, the sacred lakes or the Tamang villages.',
  'Langtang treks: Langtang Valley, Gosaikunda and Tamang Heritage',
  'All our private Langtang treks with local guides: the Langtang Valley Trek in 8 days, the Langtang Gosaikunda Trek and the Tamang Heritage Trail, with days, difficulty and prices.',
  'Langtang treks'
)
on conflict (site_id, slug) do nothing;

insert into public.site_page_translations (site_id, slug, locale, eyebrow, heading, intro, seo_title, seo_description, seo_keyword, is_published)
values (
  'langtang',
  'treks',
  'de',
  'Langtang-Nationalpark · Nepal',
  'Unsere Langtang-Treks',
  'Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen, mit einem einheimischen Guide aus der Langtang-Region. Wählen Sie das Tal, die heiligen Seen oder die Dörfer der Tamang.',
  'Langtang-Treks: Langtang Valley, Gosaikunda und Tamang Heritage',
  'Alle unsere privaten Langtang-Treks mit einheimischen Guides: Langtang Valley Trek in 8 Tagen, Langtang Gosaikunda Trek und Tamang Heritage Trail, mit Tagesablauf, Schwierigkeitsgrad und Preisen.',
  'Langtang Treks',
  true
)
on conflict (site_id, slug, locale) do nothing;
