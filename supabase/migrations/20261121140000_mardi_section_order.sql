-- Mardi Trekking's trek pages in the approved design's order (canvas "Booking style (new)", V2Home): the overview with
-- the highlights, the itinerary (with the altitude profile), the route map, the cost breakdown, the dates, "Useful
-- information" (suitability, packing, field guide), the guides, the reviews, then the FAQ. The design has no
-- credentials or booking form section; they keep their place before the FAQ (hide them in the trek editor if wanted).
-- The treks were copied with Travel To Nepal's default order. Saved as data, so the trek editor's "Order of the page
-- sections" shows the same order and can change it.
update treks
set section_order = array[
  'intro', 'overview', 'highlights', 'founder', 'consultation', 'regions',
  'itinerary', 'elevation', 'route_map', 'inclusions', 'pricing',
  'suitability', 'packing', 'field_guide',
  'guides', 'reviews', 'credentials', 'booking_form', 'why_book',
  'faq', 'booking_cta', 'similar', 'newsletter'
]
where site_id = 'mardi';

do $$
begin
  if (select count(*) from treks where site_id = 'mardi' and section_order[7] = 'itinerary') <> 4 then
    raise exception 'expected the four Mardi treks to get the design order';
  end if;
end $$;
