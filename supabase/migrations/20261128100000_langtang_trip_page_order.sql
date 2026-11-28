-- Trek Langtang's trek pages in the order of the updated design (canvas "Trek Langtang Website", Home, the trip-page
-- layout of 2026-11-28): the introduction (with the highlights), the founder's story, the questions card, who the trek
-- suits, the itinerary, what the price covers, the reviews, the guides, the trip map (with the altitude profile), the
-- best months (the "pricing" key: the price itself is the card beside the sections), useful info (the field guide
-- with the packing list), the questions, the other treks and the booking band. The keys the design has no block for
-- stay in the order, so the trek editor's "Order of the page sections" keeps them, but the website doesn't show them.
update treks
set section_order = array[
  'intro', 'overview', 'highlights', 'founder', 'consultation', 'suitability', 'regions',
  'itinerary', 'elevation', 'inclusions', 'reviews', 'guides', 'route_map', 'pricing',
  'why_book', 'credentials', 'booking_form', 'packing', 'field_guide', 'faq',
  'similar', 'booking_cta', 'newsletter'
]
where site_id = 'langtang';

do $$
begin
  if (select count(*) from treks where site_id = 'langtang' and section_order[8] = 'itinerary' and section_order[21] = 'similar') <> 3 then
    raise exception 'expected the three Trek Langtang treks to get the trip-page order';
  end if;
end $$;
