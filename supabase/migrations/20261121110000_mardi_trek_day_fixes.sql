-- Mardi Trekking: three days copied from Travel To Nepal didn't follow the day editor's rule ("Place" is where the night
-- is spent; a day that climbs higher than it sleeps names that point in "High place", with the night's altitude in
-- "Sleep altitude"). The website's itinerary, altitude curve and overnight stops read them that way. Only this
-- website's copies change.

-- Mardi Himal Trek, day 6: the dawn hike to the Base Camp viewpoint, then down to Low Camp for the night.
update public.trek_day_translations dt
set place = 'Low Camp', high_place = 'Mardi Himal Base Camp viewpoint'
from public.trek_days d
join public.treks t on t.id = d.trek_id
where dt.day_id = d.id and t.site_id = 'mardi' and t.slug = 'mardi-himal-trek'
  and d.sleep_altitude_m is not null and dt.place = 'Mardi Base Camp';

-- Poon Hill Trek, day 3: sunrise on Poon Hill, then the night in Tadapani.
update public.trek_day_translations dt
set place = 'Tadapani', high_place = 'Poon Hill'
from public.trek_days d
join public.treks t on t.id = d.trek_id
where dt.day_id = d.id and t.site_id = 'mardi' and t.slug = 'poon-hill-trek'
  and d.sleep_altitude_m is not null and dt.place = 'Poon Hill';

-- Annapurna Base Camp Trek: the high point is the night at the base camp (4,130 m), not the day down to Bamboo.
update public.trek_days d
set is_high_point = (d.altitude_m = (select max(x.altitude_m) from public.trek_days x where x.trek_id = d.trek_id)
                     and d.position = (select min(y.position) from public.trek_days y
                                       where y.trek_id = d.trek_id
                                         and y.altitude_m = (select max(z.altitude_m) from public.trek_days z where z.trek_id = d.trek_id)))
from public.treks t
where t.id = d.trek_id and t.site_id = 'mardi' and t.slug = 'annapurna-base-camp-trek';
