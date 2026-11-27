-- Trek Langtang: the Langtang Valley Trek's cover (its cards, the booking summary and shared links) was Travel To Nepal's
-- photo of trekkers holding its banner, copied with the trek. It becomes treklangtang.com's own photo of Langtang Lirung,
-- the one at the top of Home (20261127110000_langtang_content.sql). The banner photo stays among the trek's photos.

update public.treks t
set cover_photo_id = p.id, updated_at = now()
from public.photos p
where t.site_id = 'langtang' and t.slug = 'langtang-valley-trek'
  and p.site_id = 'langtang' and p.file_name = 'langtang-lirung-east-side';

do $$
begin
  if not exists (
    select 1 from public.treks t join public.photos p on p.id = t.cover_photo_id
    where t.site_id = 'langtang' and t.slug = 'langtang-valley-trek' and p.file_name = 'langtang-lirung-east-side'
  ) then
    raise exception 'The Langtang Valley Trek''s cover was not changed';
  end if;
end;
$$;
