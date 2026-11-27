-- Trek Langtang: the map in the Langtang Valley Trek's itinerary introduction was Travel To Nepal's (its logo is on the
-- picture), copied with the trek. It becomes treklangtang.com's own map of the new route from Thulosyabru, already in this
-- website's library (20261127110000_langtang_content.sql). Travel To Nepal's map copy stays in the library, unused.

update public.trek_translations tt
set itinerary_intro = replace(
      tt.itinerary_intro::text,
      '{"alt": "Langtang Valley Trek Map (Kathmandu - Thulosyabru - Kyanjin Gompa)", "width": 1200, "height": 820, "photoId": "' || p.id || '", "fileName": "langtang-valley-trek-map-mini-overview-map", "variantWidths": [400, 800, 1200]}',
      '{"alt": "Langtang Valley Trek map with the new start at Thulosyabru", "width": 1500, "height": 1500, "photoId": "ecf5bed9-b615-4d66-a082-1ce46b595518", "fileName": "updated-langtang-trek-map-1", "variantWidths": [400, 800, 1200, 1500]}'
    )::jsonb,
    updated_at = now()
from public.treks t, public.photos p
where t.id = tt.trek_id and t.site_id = 'langtang' and t.slug = 'langtang-valley-trek' and tt.locale = 'en'
  and p.site_id = 'langtang' and p.file_name = 'langtang-valley-trek-map-mini-overview-map';

do $$
begin
  if not exists (
    select 1 from public.trek_translations tt join public.treks t on t.id = tt.trek_id
    where t.site_id = 'langtang' and t.slug = 'langtang-valley-trek' and tt.itinerary_intro::text like '%ecf5bed9-b615-4d66-a082-1ce46b595518%'
  ) then
    raise exception 'The Langtang Valley Trek''s itinerary map was not replaced';
  end if;
end;
$$;
