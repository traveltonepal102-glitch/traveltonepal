-- Trek Langtang: the Langtang Valley Trek's field-guide topic "Alternative 12-Day Langtang Valley and Gosaikunda Itinerary"
-- showed Travel To Nepal's route map (its logo is on the picture), copied with the trek. It becomes treklangtang.com's own
-- Langtang Gosaikunda photo, already in this website's library (20261127110000_langtang_content.sql).

update public.trek_translations tt
set know_topics = replace(tt.know_topics::text, '"photoId": "' || p.id || '"', '"photoId": "13c6fe4a-2673-4303-a2cf-a5c0765e2fe8"')::jsonb,
    updated_at = now()
from public.treks t, public.photos p
where t.id = tt.trek_id and t.site_id = 'langtang' and tt.locale = 'en'
  and p.site_id = 'langtang' and p.file_name = 'langtang-gosaikunda-helambu-trek-map-mini-overview-map-1';

do $$
begin
  if exists (
    select 1 from public.trek_translations tt join public.treks t on t.id = tt.trek_id join public.photos p on p.site_id = t.site_id
    where t.site_id = 'langtang' and p.file_name = 'langtang-gosaikunda-helambu-trek-map-mini-overview-map-1' and to_jsonb(tt)::text like '%' || p.id || '%'
  ) then
    raise exception 'A Trek Langtang trek still shows Travel To Nepal''s Gosaikunda map';
  end if;
end;
$$;
