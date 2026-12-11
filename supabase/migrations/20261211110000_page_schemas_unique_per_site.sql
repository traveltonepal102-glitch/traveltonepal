-- Structured data: a block's place on a page is unique per website (2026-12-11).
--
-- page_schemas got site_id on 2026-11-03 (each website has its own blocks), but its unique rule stayed
-- (site_page_slug, trek_id, region_id, article_id, position) without the website. A fixed page's slug is the same on
-- every website ("home", "about"…), so once one website had a block on its Home, every other website's first block on
-- its Home was a duplicate (23505) and save_page_schemas failed ("The structured data couldn't be saved"). Treks,
-- regions and guides have their own ids, so only fixed pages were hit.

alter table public.page_schemas
  drop constraint page_schemas_site_page_slug_trek_id_region_id_article_id_po_key;

alter table public.page_schemas
  add constraint page_schemas_page_position_key
  unique nulls not distinct (site_id, site_page_slug, trek_id, region_id, article_id, position);
