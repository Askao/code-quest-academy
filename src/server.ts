import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { AUTH_EMAIL_HOOK_PATH, handleAuthEmailHook } from "./lib/auth-email-hook.server";
import { WEEKLY_REPORTS_PATH, handleSendWeeklyReports } from "./lib/weekly-reports.server";
import { VISIT_PATH, handleVisit } from "./lib/visitor-location.server";
import { CONTACT_PATH, handleContact } from "./lib/contact.server";
import { SUPABASE_PROXY_PREFIX, handleSupabaseProxy } from "./lib/supabase-proxy.server";
import {
  HOMEWORK_MESSAGE_PATH,
  HOMEWORK_NOTIFY_PATH,
  HOMEWORK_REMINDERS_PATH,
  handleHomeworkMessage,
  handleHomeworkNotify,
  handleHomeworkReminders,
} from "./lib/homework-emails.server";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// The apex domain (added as its own Railway custom domain so it resolves
// at all - some school networks/browsers otherwise fail outright on a bare
// domain typed without "www") now serves the identical app as
// www.hcodeacademy.co.uk. Left as two live copies, that's duplicate content
// to search engines and splits SEO signal across two hostnames for no
// reason. A 301 here picks www as the one canonical host: the apex still
// resolves and loads correctly (one redirect hop), but only www ever gets
// indexed or credited.
const APEX_HOST = "hcodeacademy.co.uk";
const CANONICAL_HOST = "www.hcodeacademy.co.uk";

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const url = new URL(request.url);
    if (url.hostname === APEX_HOST) {
      url.hostname = CANONICAL_HOST;
      // Railway terminates TLS in front of this container and forwards the
      // request over plain HTTP, so request.url (and the "http:" it carries)
      // doesn't reflect what the visitor's browser actually used. Redirecting
      // with that scheme sends them to http://www... for one extra hop before
      // Railway's own edge upgrades it back to https - forcing https here
      // skips that hop instead of momentarily downgrading a secure request.
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname.startsWith(`${SUPABASE_PROXY_PREFIX}/`)) {
      return handleSupabaseProxy(request);
    }
    if (request.method === "POST") {
      try {
        const pathname = new URL(request.url).pathname;
        if (pathname === AUTH_EMAIL_HOOK_PATH) {
          return await handleAuthEmailHook(request);
        }
        if (pathname === WEEKLY_REPORTS_PATH) {
          return await handleSendWeeklyReports(request);
        }
        if (pathname === HOMEWORK_NOTIFY_PATH) {
          return await handleHomeworkNotify(request);
        }
        if (pathname === HOMEWORK_REMINDERS_PATH) {
          return await handleHomeworkReminders(request);
        }
        if (pathname === HOMEWORK_MESSAGE_PATH) {
          return await handleHomeworkMessage(request);
        }
        if (pathname === CONTACT_PATH) {
          return await handleContact(request);
        }
        if (pathname === VISIT_PATH) {
          return await handleVisit(request);
        }
      } catch (error) {
        console.error(error);
        return new Response(JSON.stringify({ error: "Internal error" }), {
          status: 500,
          headers: { "content-type": "application/json" },
        });
      }
    }
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
