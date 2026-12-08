-- Website reads (role anon, through PostgREST) may run 8 seconds instead of Supabase's default 3 (decided 2026-12-08).
--
-- Every read takes well under a second when the database is quiet, but a push that changes shared code builds all nine
-- websites at once, and their reads queue on the small compute. A read killed at 3 s threw its work away and was sent
-- again (the websites' retrying fetch, then Next's page retries), which added load until Langtang's trek page and Tamang
-- Heritage Trail's blog page failed their builds on 2026-12-08. 8 s is the limit `authenticator` already has; a read
-- that is really stuck is still stopped. The websites read on their servers only (their key never reaches a browser).
alter role anon set statement_timeout = '8s';

-- PostgREST applies a role's settings once it reloads them.
notify pgrst, 'reload config';
