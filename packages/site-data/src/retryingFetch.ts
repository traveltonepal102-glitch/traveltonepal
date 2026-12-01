/**
 * The websites' database reads, tried again when the database was only busy. A website's read times out after 3 s
 * (`anon`'s statement limit), which happens when several websites build at once on the small compute plan
 * (2026-12-01: Manaslu's blog pages, 13 ms alone). Next's own page retries come too fast to help, so each read waits a
 * little longer between tries. Only reads (GET, HEAD) are tried again: a write such as a click count must not run twice.
 */

/** The waits before each new try; with the 3 s timeouts the worst case stays well under a page's 60 s build limit. */
export const RETRY_DELAYS_MS = [1_000, 2_500, 5_000] as const;

// The gateway's answers while the database is busy or restarting.
const BUSY_STATUSES = new Set([502, 503, 504, 520, 522, 524]);
// Postgres "canceling statement due to statement timeout", sent by PostgREST as a 500.
const STATEMENT_TIMEOUT = "57014";

type RetryingFetchOptions = {
  fetchImpl?: typeof fetch;
  delays?: readonly number[];
  wait?: (ms: number) => Promise<void>;
};

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const methodOf = (input: RequestInfo | URL, init?: RequestInit) =>
  (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();

/** Whether the answer says the database was busy rather than that the read was wrong. */
export const isBusyResponse = async (response: Response): Promise<boolean> => {
  if (BUSY_STATUSES.has(response.status)) return true;
  if (response.status !== 500) return false;
  const body: unknown = await response
    .clone()
    .json()
    .catch(() => undefined);
  return typeof body === "object" && body !== null && "code" in body && body.code === STATEMENT_TIMEOUT;
};

export const createRetryingFetch =
  ({ fetchImpl = fetch, delays = RETRY_DELAYS_MS, wait = sleep }: RetryingFetchOptions = {}): typeof fetch =>
  async (input, init) => {
    const method = methodOf(input, init);
    if (method !== "GET" && method !== "HEAD") return fetchImpl(input, init);

    for (let attempt = 0; ; attempt += 1) {
      const isLastTry = attempt >= delays.length;
      try {
        const response = await fetchImpl(input, init);
        if (isLastTry || !(await isBusyResponse(response))) return response;
      } catch (error) {
        // A network failure is tried again too, unless the caller stopped the read.
        if (isLastTry || init?.signal?.aborted) throw error;
      }
      console.warn(`Database busy, reading again in ${delays[attempt]} ms (try ${attempt + 2} of ${delays.length + 1})`);
      await wait(delays[attempt]);
    }
  };
