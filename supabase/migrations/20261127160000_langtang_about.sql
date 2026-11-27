-- Trek Langtang's About page: the parts that came with the copy of Travel To Nepal's page and don't fit this company.
-- The founder's story becomes treklangtang.com's own "Our Story" (one paragraph left out to fit the editor's 2,400
-- characters), the photo a Langtang one from its library (Machapuchare is in the Annapurna region), the founding year
-- 2024 (its team page: "we started this company in 2024"), and the "trekkers guided" figure is blank (so left out of the
-- page) until the office types this company's own.

update public.site_pages p
set photo_id = '67bb3fb3-1283-4d9f-afee-dd47d13e1db5',
    content = p.content || jsonb_build_object('trekkersGuided', '', 'storyText', $j${"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Our story begins with our founder, Sandip Kshetri. Born in the lap of the Annapurna Himalayas in the Tanahun District, the towering peaks were a constant presence throughout his childhood. Yet, like many families in Nepal, Sandip’s early life was shaped by sacrifice. His father, Surya Bahadur Kshetri, spent much of his life working abroad to provide for Sandip, his mother, and his siblings. At one point, his father worked in Malaysia for seven consecutive years without returning home."}]},{"type":"paragraph","content":[{"type":"text","text":"However, his father intervened. Having endured the profound hardship of living far away from his loved ones and his homeland, Surya Bahadur envisioned a different future for his son. He urged Sandip to stay, study, and build a life in Nepal. He told his son that even a modest living at home, surrounded by his own people, was worth more than lucrative dollars earned in isolation abroad."}]},{"type":"paragraph","content":[{"type":"text","text":"Honoring his father’s wish, Sandip stayed. He went on to earn his Bachelor’s degree in Business Management with excellent marks. Still, like many young graduates, he found himself searching for a clear sense of direction."}]},{"type":"paragraph","content":[{"type":"text","text":"The answer finally came where it all began: in the mountains. While on the Mardi Trek, Sandip experienced a profound, awe-inspiring realization. Surrounded by the majestic peaks, he felt as though the mountains were speaking directly to him. In that undeniable “eureka” moment, his purpose became clear: his future belonged in tourism."}]},{"type":"paragraph","content":[{"type":"text","text":"Driven by this newfound clarity, Sandip began working in the tourism industry. Along the way, he connected with passionate local guides from the Langtang region who shared a common vision: to showcase the beauty of Langtang in an authentic, community-focused way. Finally, he founded “Trek Langtang” and “"},{"type":"text","text":"Travel To Nepal","marks":[{"type":"link","attrs":{"href":"https://traveltonepal.com/"}}]},{"type":"text","text":"“."}]},{"type":"paragraph","content":[{"type":"text","text":"Today, Trek Langtang Private Limited is an officially registered travel company dedicated to exploring the Langtang region including the Langtang Valley from a fresh perspective. We are deeply committed to taking travelers off the beaten path, promoting incredible, lesser-known trails like Gosaikunda, the Tamang Heritage Trail, and the Ruby Valley."}]},{"type":"paragraph","content":[{"type":"text","text":"Our company was born from a father’s wish, a son’s dedication to his homeland, and a deep love for the Himalayas. And this is just the beginning of our journey."}]}]}$j$::jsonb),
    updated_at = now()
where p.site_id = 'langtang' and p.slug = 'about';

update public.site_settings set founded_year = 2024, updated_at = now() where site_id = 'langtang';

do $$
begin
  if (select p.photo_id from public.site_pages p where p.site_id = 'langtang' and p.slug = 'about') is distinct from '67bb3fb3-1283-4d9f-afee-dd47d13e1db5'::uuid then
    raise exception 'The Trek Langtang About photo was not changed';
  end if;
end;
$$;
