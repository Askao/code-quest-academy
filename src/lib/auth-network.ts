/**
 * When the browser can't reach the sign-in service at all (a dropped
 * connection, a school web filter, the service briefly down), Supabase
 * reports it as "Failed to fetch", which tells nobody what to do. This
 * spots those errors, retries the request a couple of times, and gives a
 * message people can act on. Kept free of Supabase imports so it's testable.
 */

/** True for "couldn't reach the server" errors, not wrong-password ones. */
export function isNetworkError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as { name?: unknown; message?: unknown };
  // Supabase's own name for a request that never got an answer, or got a
  // 502/503/504 from in front of the service.
  if (e.name === "AuthRetryableFetchError") return true;
  const message = typeof e.message === "string" ? e.message : "";
  // What browsers themselves say: Chrome, Firefox, Safari.
  return /failed to fetch|networkerror|load failed|network request failed/i.test(message);
}

export const NETWORK_ERROR_MESSAGE =
  "We couldn't reach the sign-in service. Check your internet connection and try again. If you're on a school network, its web filter may be blocking the site: please tell your teacher.";

/** The message to show for an error from sign-in, sign-up or a password reset. */
export function authErrorMessage(err: unknown): string {
  if (isNetworkError(err)) return NETWORK_ERROR_MESSAGE;
  if (err instanceof Error && err.message) return err.message;
  return "Something went wrong. Please try again.";
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Runs a Supabase auth call, trying again after a short pause (twice at most)
 * while the only problem is reaching the server. Only for calls that are safe
 * to repeat, such as signing in: a sign-up that did arrive but whose answer
 * got lost would come back the second time as "already registered".
 */
export async function withNetworkRetry<T extends { error: unknown }>(
  call: () => Promise<T>,
  delaysMs: number[] = [800, 2000],
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    let result: T;
    try {
      result = await call();
    } catch (err) {
      if (!isNetworkError(err) || attempt >= delaysMs.length) throw err;
      await wait(delaysMs[attempt]!);
      continue;
    }
    if (!isNetworkError(result.error) || attempt >= delaysMs.length) return result;
    await wait(delaysMs[attempt]!);
  }
}
