-- Nar Phu Trek: "Why book your trek with us" (Pages › About's promises, shown on every trek page of the website),
-- reworded by the client on 2026-11-22. Only the heading and the six promises change; the intro stays blank.
update public.site_pages
set content = content
    || jsonb_build_object(
      'promisesHeading', 'Why Book Your Trek With Us?',
      'promises', jsonb_build_array(
        jsonb_build_object(
          'icon', 'hiking',
          'title', 'Expert trail knowledge',
          'text', 'Our team and guides know the Nar Phu Valley route inside out. We know which sections need extra care, where the best viewpoints are, and which side trips make the trek more rewarding.'
        ),
        jsonb_build_object(
          'icon', 'cottage',
          'title', 'Long-standing teahouse partnerships',
          'text', 'We’ve worked with the same teahouse owners for years, and those relationships help us secure good rooms even in peak season.'
        ),
        jsonb_build_object(
          'icon', 'landscape',
          'title', 'Up-to-date trail information',
          'text', 'Our guides walk this route every week during the trekking season, so we get first-hand updates on weather, landslides, and snow. We use this to plan safer trekking days for you.'
        ),
        jsonb_build_object(
          'icon', 'tune',
          'title', 'Itineraries built around you',
          'text', 'Before suggesting a plan, we ask about your fitness level, travel dates, budget, and interests. You then receive a custom day-by-day itinerary. The process is quick, and we respond promptly.'
        ),
        jsonb_build_object(
          'icon', 'calendar_month',
          'title', '100% guaranteed departures',
          'text', 'Once you book, your trek is confirmed, even if you’re traveling solo. Only natural disasters or government closures can change it.'
        ),
        jsonb_build_object(
          'icon', 'price_check',
          'title', 'Transparent pricing',
          'text', 'The price you see is the price you pay. We list all inclusions and exclusions clearly before you book.'
        )
      )
    ),
  updated_at = now()
where site_id = 'narphu'
  and slug = 'about';
