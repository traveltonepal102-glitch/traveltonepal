import postgres from "postgres";
const sql = postgres(process.env.DB, { max: 1, prepare: false });
console.table(await sql`select conname, pg_get_constraintdef(oid) as def from pg_constraint where conrelid='public.page_schemas'::regclass and contype in ('u','c') order by 1`);
console.table(await sql`select site_id, site_page_slug, position, label, is_shown from public.page_schemas where site_page_slug='home' order by site_id, position`);
await sql.end();
