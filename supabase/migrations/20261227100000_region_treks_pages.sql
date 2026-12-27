-- Every region website has a Treks page now (/treks, "View all treks", decided 2026-12-27, before only Trek Langtang),
-- so each gets its row in Pages: Admin › Pages › List pages edits its photo, label, heading, intro and Google result.
-- save_site_pages only updates rows that exist, so the rows are made here, in each website's main language, with the
-- words its code shows until now (treksPageWords.ts, which stay for a language Pages has no text in). The Google title
-- has the website's name, as a typed title shows exactly as typed. Trek Langtang's row and any other stay as they are.

insert into public.site_pages (site_id, slug, eyebrow, heading, intro, seo_title, seo_description)
select page.site_id, page.slug, page.eyebrow, page.heading, page.intro, page.seo_title, page.seo_description
from (values
  ('manaslu', 'treks', 'Manaslu region · Nepal', 'All our Manaslu treks', 'Every trek is private and starts on the day you choose, with a local guide. Search by name or place, or narrow the list by days and difficulty.', 'All Manaslu treks: days, difficulty and prices · Manaslu Trek', 'Compare every private trek we guide in the Manaslu region, with days, difficulty, highest point and price. Start on the day you choose.'),
  ('narphu', 'treks', 'Nar Phu and Annapurna · Nepal', 'All our treks', 'Every trek is private and starts on the day you choose, with a local guide. Search by name or place, or narrow the list by days and difficulty.', 'All our treks: days, difficulty and prices · Nar Phu Trek', 'Every private trek we guide around the Nar Phu valley, with days, difficulty, highest point and price. Start on the day you choose.'),
  ('annapurna', 'treks', 'Annapurna-Region · Nepal', 'Alle unsere Annapurna-Treks', 'Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen, mit einem einheimischen Guide. Suchen Sie nach Name oder Ort oder filtern Sie nach Dauer und Schwierigkeit.', 'Alle Annapurna-Treks: Dauer, Schwierigkeit und Preise · Annapurna Trekking', 'Alle privaten Treks, die wir in der Annapurna-Region führen, mit Dauer, Schwierigkeit, höchstem Punkt und Preis. Sie wählen den Starttag.'),
  ('everest', 'treks', 'Everest-Region · Nepal', 'Alle unsere Everest-Treks', 'Jeder Trek ist privat und beginnt an dem Tag, den du wählst, mit einem einheimischen Guide. Such nach Name oder Ort oder filtere nach Dauer und Schwierigkeit.', 'Alle Everest-Treks: Dauer, Schwierigkeit und Preise · Everest Trek', 'Alle privaten Treks, die wir in der Everest-Region führen, mit Dauer, Schwierigkeit, höchstem Punkt und Preis. Du wählst den Starttag.'),
  ('mardi', 'treks', 'Mardi Himal and Annapurna · Nepal', 'All our treks', 'Every trek is private and starts on the day you choose, with a local guide. Search by name or place, or narrow the list by days and difficulty.', 'All our treks: Mardi Himal, Poon Hill and Annapurna · Mardi Trekking', 'Compare every private trek we guide around Mardi Himal and Annapurna, with days, difficulty, highest point and price. Start on the day you choose.'),
  ('tamang', 'treks', 'Rasuwa · Nepal', 'All our treks', 'Every trek is private and starts on the day you choose, with a local guide. Search by name or place, or narrow the list by days and difficulty.', 'All our treks: days, difficulty and prices · Tamang Heritage Trail', 'Every private trek we guide around the Tamang villages of Rasuwa, with days, difficulty and price. Start on the day you choose.'),
  ('kanchenjunga', 'treks', 'Far-eastern Nepal', 'All our Kanchenjunga treks', 'Every trek is private and starts on the day you choose, with a local guide. Search by name or place, or narrow the list by days and difficulty.', 'All Kanchenjunga treks: days, difficulty and prices · Trek Kanchenjunga', 'Every private trek we guide in the Kanchenjunga region, with days, difficulty, highest point and price. Start on the day you choose.')
) as page (site_id, slug, eyebrow, heading, intro, seo_title, seo_description)
join public.sites s on s.id = page.site_id
on conflict (site_id, slug) do nothing;

-- A new website's pages: a region website gets a Treks page too, still no Regions page.
create or replace function public.create_site_pages()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.site_pages (site_id, slug, heading)
  select new.id, page.slug, page.heading
  from (values
    ('home', new.name),
    ('treks', 'Treks'),
    ('regions', 'Regions'),
    ('travel-guides', 'Travel guides'),
    ('about', 'About us'),
    ('contact', 'Contact'),
    ('terms', 'Terms and conditions'),
    ('privacy', 'Privacy policy'),
    ('impressum', 'Impressum'),
    ('cookies', 'Cookie settings')
  ) as page (slug, heading)
  where new.kind = 'main' or page.slug <> 'regions'
  on conflict (site_id, slug) do nothing;
  return new;
end;
$$;
