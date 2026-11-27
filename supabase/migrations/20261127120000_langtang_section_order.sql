-- Trek Langtang's trek pages in the design's order (canvas "Trek Langtang Website", Home): the overview, the highlights,
-- price and dates, the itinerary (with its altitude profile), the route map, what the price covers, the guides, the
-- reviews, then the questions and the booking band. The treks' own content the design has no board for (who the trek
-- suits, the packing list, the field guide) keeps its place among them. The design has no founder, consultation, "why
-- book", credentials or separate booking form section: those keys stay in the order but the website doesn't show them.
-- Saved as data, so the trek editor's "Order of the page sections" shows the same order and can change it.
update treks
set section_order = array[
  'intro', 'overview', 'highlights', 'suitability', 'founder', 'consultation', 'regions',
  'pricing', 'itinerary', 'elevation', 'route_map', 'inclusions', 'packing',
  'guides', 'why_book', 'credentials', 'booking_form', 'reviews', 'field_guide',
  'faq', 'booking_cta', 'similar', 'newsletter'
]
where site_id = 'langtang';

do $$
begin
  if (select count(*) from treks where site_id = 'langtang' and section_order[9] = 'itinerary') <> 3 then
    raise exception 'expected the three Trek Langtang treks to get the design order';
  end if;
end $$;
