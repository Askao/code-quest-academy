/**
 * Browsers reach Supabase through our own domain: www.hcodeacademy.co.uk/supabase/...
 * is passed on to the real Supabase server, which lives on a *.railway.app
 * address. School web filters block *.railway.app as a category, so before
 * this, signing in (and every save after it) failed at school with "Failed to
 * fetch", while the site itself loaded fine. Our own domain is already allowed.
 *
 * Only Supabase's public APIs are passed on. Server code (emails, reports)
 * still talks to Supabase directly. Pure helpers here, so they're testable;
 * the request handling is in supabase-proxy.server.ts.
 */

export const SUPABASE_PROXY_PREFIX = "/supabase";

// What supabase-js calls. Anything else on the Supabase server (its admin
// dashboard, the database meta API) stays out of reach through this route.
const ALLOWED = ["/auth/v1/", "/rest/v1/", "/storage/v1/", "/functions/v1/"];

/** The Supabase URL a proxied request goes to, or null if it isn't one we pass on. */
export function proxyTarget(pathname: string, search: string, upstream: string): string | null {
  if (!pathname.startsWith(`${SUPABASE_PROXY_PREFIX}/`)) return null;
  const rest = pathname.slice(SUPABASE_PROXY_PREFIX.length);
  if (rest.includes("..") || !ALLOWED.some((p) => rest.startsWith(p))) return null;
  return `${upstream.replace(/\/$/, "")}${rest}${search}`;
}

// Hop-by-hop headers, and ones fetch() sets itself. The response is already
// decompressed by the time we have it, so its content-encoding and length
// would be wrong if passed back.
const DROP_REQUEST = [
  "host",
  "connection",
  "content-length",
  "accept-encoding",
  "keep-alive",
  "transfer-encoding",
  "upgrade",
];
const DROP_RESPONSE = [
  "content-encoding",
  "content-length",
  "transfer-encoding",
  "connection",
  "keep-alive",
];

export function requestHeadersFor(incoming: Headers): Headers {
  const out = new Headers();
  incoming.forEach((value, key) => {
    if (!DROP_REQUEST.includes(key.toLowerCase())) out.set(key, value);
  });
  return out;
}

export function responseHeadersFor(upstream: Headers): Headers {
  const out = new Headers();
  upstream.forEach((value, key) => {
    if (!DROP_RESPONSE.includes(key.toLowerCase())) out.append(key, value);
  });
  return out;
}

/**
 * supabase-js files a login under a key made from the server's address. The
 * browser now uses our address, so keep the key the old address gave, or
 * everyone would be signed out once by the switch.
 */
export function authStorageKey(supabaseUrl: string): string {
  return `sb-${new URL(supabaseUrl).hostname.split(".")[0]}-auth-token`;
}
