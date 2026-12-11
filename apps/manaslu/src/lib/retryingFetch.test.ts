import { createRetryingFetch, isBuilding, isBusyResponse, RETRY_DELAYS_MS, retryDelays } from "@ttn/site-data/retryingFetch";
import { describe, expect, it, vi } from "vitest";

const timeout = () => new Response(JSON.stringify({ code: "57014", message: "canceling statement due to statement timeout" }), { status: 500 });
const ok = () => new Response("[]", { status: 200 });

const setup = (...answers: (() => Response | Error)[]) => {
  const fetchImpl = vi.fn(async () => {
    const answer = answers.shift()?.() ?? ok();
    if (answer instanceof Error) throw answer;
    return answer;
  });
  const wait = vi.fn(async () => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  return { fetchImpl, wait, retryingFetch: createRetryingFetch({ fetchImpl, wait, delays: [10, 20] }) };
};

describe("isBusyResponse", () => {
  it("knows a statement timeout and the gateway's busy answers", async () => {
    expect(await isBusyResponse(timeout())).toBe(true);
    expect(await isBusyResponse(new Response("", { status: 503 }))).toBe(true);
  });

  it("leaves real failures and good answers alone", async () => {
    expect(await isBusyResponse(new Response(JSON.stringify({ code: "42P01" }), { status: 500 }))).toBe(false);
    expect(await isBusyResponse(new Response("not json", { status: 500 }))).toBe(false);
    expect(await isBusyResponse(new Response(JSON.stringify({ code: "PGRST116" }), { status: 406 }))).toBe(false);
    expect(await isBusyResponse(ok())).toBe(false);
  });
});

describe("createRetryingFetch", () => {
  it("reads again after a timeout, waiting longer each time", async () => {
    const { fetchImpl, wait, retryingFetch } = setup(timeout, timeout, ok);
    const response = await retryingFetch("https://db.test/rest/v1/web_treks");
    expect(response.status).toBe(200);
    expect(fetchImpl).toHaveBeenCalledTimes(3);
    expect(wait.mock.calls).toEqual([[10], [20]]);
  });

  it("returns the last answer once the tries run out", async () => {
    const { fetchImpl, retryingFetch } = setup(timeout, timeout, timeout, ok);
    const response = await retryingFetch("https://db.test/rest/v1/web_treks", { method: "GET" });
    expect(response.status).toBe(500);
    expect(fetchImpl).toHaveBeenCalledTimes(3);
  });

  it("tries again after a network failure, and throws the last one", async () => {
    const { fetchImpl, retryingFetch } = setup(() => new TypeError("fetch failed"), ok);
    expect((await retryingFetch("https://db.test/a")).status).toBe(200);

    const failing = setup(() => new TypeError("a"), () => new TypeError("b"), () => new TypeError("c"));
    await expect(failing.retryingFetch("https://db.test/a")).rejects.toThrow("c");
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it("never sends a write twice", async () => {
    const { fetchImpl, retryingFetch } = setup(timeout);
    const response = await retryingFetch("https://db.test/rest/v1/rpc/record_contact_click", { method: "POST", body: "{}" });
    expect(response.status).toBe(500);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("doesn't read again once the caller stopped", async () => {
    const controller = new AbortController();
    controller.abort();
    const { fetchImpl, retryingFetch } = setup(() => new DOMException("aborted", "AbortError"));
    await expect(retryingFetch("https://db.test/a", { signal: controller.signal })).rejects.toThrow("aborted");
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });
});

describe("when reads are tried again", () => {
  it("knows a build from a visitor's page", () => {
    expect(isBuilding({ NEXT_PHASE: "phase-production-build" })).toBe(true);
    expect(isBuilding({ NEXT_PHASE: "phase-production-server" })).toBe(false);
    expect(isBuilding({ NEXT_PHASE: "phase-development-server" })).toBe(false);
    expect(isBuilding({})).toBe(false);
  });

  it("waits between tries during a build only", () => {
    expect(retryDelays(true)).toEqual(RETRY_DELAYS_MS);
    expect(retryDelays(false)).toEqual([]);
  });

  it("reads once for a visitor, even when the database is busy", async () => {
    const fetchImpl = vi.fn(async () => timeout());
    const wait = vi.fn(async () => {});
    const response = await createRetryingFetch({ fetchImpl, wait, delays: retryDelays(false) })("https://db.test/rest/v1/web_treks");
    expect(response.status).toBe(500);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(wait).not.toHaveBeenCalled();

    const failing = vi.fn(async () => Promise.reject(new TypeError("fetch failed")));
    await expect(createRetryingFetch({ fetchImpl: failing, wait, delays: retryDelays(false) })("https://db.test/a")).rejects.toThrow("fetch failed");
    expect(failing).toHaveBeenCalledTimes(1);
  });
});
