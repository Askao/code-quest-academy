import {
  proxyTarget,
  requestHeadersFor,
  responseHeadersFor,
  SUPABASE_PROXY_PREFIX,
} from "./supabase-proxy";

export { SUPABASE_PROXY_PREFIX };

/** Passes a browser's /supabase/... request on to the real Supabase server. */
export async function handleSupabaseProxy(request: Request): Promise<Response> {
  const upstream = process.env["SUPABASE_URL"] || import.meta.env["VITE_SUPABASE_URL"];
  const url = new URL(request.url);
  const target = upstream ? proxyTarget(url.pathname, url.search, upstream) : null;
  if (!target) return new Response("Not found", { status: 404 });

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  try {
    const response = await fetch(target, {
      method: request.method,
      headers: requestHeadersFor(request.headers),
      body: hasBody ? await request.arrayBuffer() : null,
      redirect: "manual",
      signal: AbortSignal.timeout(30_000),
    });
    return new Response(request.method === "HEAD" ? null : response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeadersFor(response.headers),
    });
  } catch (error) {
    console.error("Supabase proxy", request.method, url.pathname, error);
    // 502/504 make supabase-js report a connection problem, which the sign-in
    // page retries and explains.
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    return new Response(JSON.stringify({ message: "Couldn't reach the database server" }), {
      status: timedOut ? 504 : 502,
      headers: { "content-type": "application/json" },
    });
  }
}
