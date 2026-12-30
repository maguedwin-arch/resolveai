import { test, expect } from "vitest";
import { clean, seed, classify, guide } from "./engine.ts";
test("429 remains ambiguous until the named signal arrives", () => {
  expect(classify("HTTP 429").code).toBe("429");
  for (const c of [
    "site_daily_limit",
    "site_busy",
    "account_limit",
    "site_dictation_limit",
    "plan_budget_spent",
  ])
    expect(classify("HTTP 429 " + c).code).toBe(c);
});
test("redacts common identifiers", () =>
  expect(clean("a@example.com sk-123456789 password=abcd")).toBe(
    "[email] [redacted] [redacted]",
  ));
test("demo queue is internally consistent", () => {
  const rows = seed();
  expect(new Set(rows.map((r) => r.id)).size).toBe(32);
  for (const t of rows) {
    expect(guide[t.code]).toBeTruthy();
    expect(!!t.closed).toBe(t.status === "Resolved");
  }
});
