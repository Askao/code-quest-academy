import { test } from "node:test";
import assert from "node:assert/strict";
import {
  authStorageKey,
  proxyTarget,
  requestHeadersFor,
  responseHeadersFor,
} from "./supabase-proxy.ts";

const UP = "https://supabase-kong-production-1234.up.railway.app";

test("Supabase's public APIs are passed on, with the query string", () => {
  assert.equal(
    proxyTarget("/supabase/auth/v1/token", "?grant_type=password", UP),
    `${UP}/auth/v1/token?grant_type=password`,
  );
  assert.equal(
    proxyTarget("/supabase/rest/v1/skills", "?select=*&user_id=eq.1", `${UP}/`),
    `${UP}/rest/v1/skills?select=*&user_id=eq.1`,
  );
  assert.equal(
    proxyTarget("/supabase/rest/v1/rpc/admin_exists", "", UP),
    `${UP}/rest/v1/rpc/admin_exists`,
  );
});

test("nothing else on the Supabase server is reachable through it", () => {
  assert.equal(proxyTarget("/supabase/pg/tables", "", UP), null);
  assert.equal(proxyTarget("/supabase/", "", UP), null);
  assert.equal(proxyTarget("/supabase/auth/v1/../../pg/tables", "", UP), null);
  assert.equal(proxyTarget("/supabasefoo/auth/v1/token", "", UP), null);
  assert.equal(proxyTarget("/dashboard", "", UP), null);
});

test("hop-by-hop headers are dropped, the API key and login are kept", () => {
  const out = requestHeadersFor(
    new Headers({
      host: "www.hcodeacademy.co.uk",
      apikey: "k",
      authorization: "Bearer t",
      "accept-encoding": "gzip",
      "x-forwarded-for": "1.2.3.4",
    }),
  );
  assert.equal(out.get("host"), null);
  assert.equal(out.get("accept-encoding"), null);
  assert.equal(out.get("apikey"), "k");
  assert.equal(out.get("authorization"), "Bearer t");
  assert.equal(out.get("x-forwarded-for"), "1.2.3.4");
  const back = responseHeadersFor(
    new Headers({
      "content-encoding": "gzip",
      "content-length": "9",
      "content-type": "application/json",
    }),
  );
  assert.equal(back.get("content-encoding"), null);
  assert.equal(back.get("content-length"), null);
  assert.equal(back.get("content-type"), "application/json");
});

test("logins stay filed under the real server's key, so nobody is signed out", () => {
  assert.equal(authStorageKey(UP), "sb-supabase-kong-production-1234-auth-token");
});
