import { test } from "node:test";
import assert from "node:assert/strict";
import {
  authErrorMessage,
  isNetworkError,
  NETWORK_ERROR_MESSAGE,
  withNetworkRetry,
} from "./auth-network.ts";

const networkError = () =>
  Object.assign(new Error("Failed to fetch"), { name: "AuthRetryableFetchError" });

test("connection failures are told apart from wrong passwords", () => {
  assert.equal(isNetworkError(networkError()), true);
  assert.equal(isNetworkError(new TypeError("Failed to fetch")), true);
  assert.equal(
    isNetworkError(new TypeError("NetworkError when attempting to fetch resource.")),
    true,
  );
  assert.equal(isNetworkError(new TypeError("Load failed")), true);
  assert.equal(isNetworkError(new Error("Invalid login credentials")), false);
  assert.equal(isNetworkError(null), false);
});

test("people see a message they can act on", () => {
  assert.equal(authErrorMessage(networkError()), NETWORK_ERROR_MESSAGE);
  assert.equal(
    authErrorMessage(new Error("Invalid login credentials")),
    "Invalid login credentials",
  );
  assert.equal(authErrorMessage("??"), "Something went wrong. Please try again.");
});

test("a blip is retried and the second answer is used", async () => {
  let calls = 0;
  const result = await withNetworkRetry(async () => {
    calls++;
    return calls === 1 ? { error: networkError() } : { error: null };
  }, [1, 1]);
  assert.equal(calls, 2);
  assert.equal(result.error, null);
});

test("a wrong password is not retried", async () => {
  let calls = 0;
  const result = await withNetworkRetry(async () => {
    calls++;
    return { error: new Error("Invalid login credentials") };
  }, [1, 1]);
  assert.equal(calls, 1);
  assert.match(String(result.error), /Invalid login/);
});

test("it gives up after two retries and passes the error back", async () => {
  let calls = 0;
  const result = await withNetworkRetry(async () => {
    calls++;
    return { error: networkError() };
  }, [1, 1]);
  assert.equal(calls, 3);
  assert.equal(isNetworkError(result.error), true);
});

test("a thrown network error is retried too", async () => {
  let calls = 0;
  const result = await withNetworkRetry(async () => {
    calls++;
    if (calls === 1) throw new TypeError("Failed to fetch");
    return { error: null };
  }, [1, 1]);
  assert.equal(calls, 2);
  assert.equal(result.error, null);
});
