export const guide: Record<string, string[]> = {
  "429": [
    "Limit needs clarification",
    "Look for the named error beside 429.",
    "Check whether the failure affects chat or dictation.",
    "If only the number appears, record the action and time. Avoid repeated retries.",
  ],
  site_busy: [
    "Too many requests",
    "Pause new prompts and let active conversations finish.",
    "Try one short prompt after a pause.",
    "If it persists, note the number of active tabs and the time.",
  ],
  site_daily_limit: [
    "Site token allowance",
    "Check the daily allowance for this site in AI Wallet.",
    "Wait for the daily reset.",
    "Try a shorter conversation after reset.",
  ],
  site_dictation_limit: [
    "Voice allowance reached",
    "Check the daily minutes used by this site.",
    "Switch to typed messages for now.",
    "Try dictation after the allowance resets.",
  ],
  account_limit: [
    "Provider account limit",
    "Check which provider is selected in AI Wallet.",
    "Review the usage limit on that provider’s account page.",
    "Try again after the provider’s reset time.",
  ],
  plan_budget_spent: [
    "Monthly plan exhausted",
    "Check usage in the TensorPass plan dashboard.",
    "Confirm the next monthly renewal date.",
    "Retry when budget is available.",
  ],
  wallet_locked: [
    "Wallet is locked",
    "Open the extension in the current browser profile.",
    "Unlock it privately on your device.",
    "Return to the site and select Connect again.",
  ],
  site_declined: [
    "Site approval declined",
    "Check the site address before approving access.",
    "Choose Connect again only if you trust the site.",
    "Confirm the wallet shows the intended site.",
  ],
  noWallet: [
    "Wallet unavailable",
    "Check that AI Wallet is installed and enabled in this browser profile.",
    "Reload the page after enabling the extension.",
    "Try connecting from a regular browser window.",
  ],
  provider_down: [
    "Provider unavailable",
    "Check the AI provider’s status page.",
    "Note when requests began failing and who is affected.",
    "Retry once the provider reports recovery.",
  ],
  unknown: [
    "More information needed",
    "Describe the last action before the problem.",
    "Note the device, browser version and time.",
    "Share the exact error without passwords, keys or account details.",
  ],
};
export function classify(m: string) {
  const code =
    Object.keys(guide).find(
      (k) => k !== "429" && m.toLowerCase().includes(k.toLowerCase()),
    ) ||
    (/429/.test(m)
      ? "429"
      : /extension.*missing/i.test(m)
        ? "noWallet"
        : "unknown");
  const category = /bill|charge|invoice|subscription|budget/i.test(m)
    ? "Billing"
    : /unlock|login|account|sign in|approval/i.test(m)
      ? "Account"
      : /connect|outage|offline|extension|unavailable/i.test(m)
        ? "Connectivity"
        : "Technical";
  const priority =
    /everyone|team|outage|all users|blocked|urgent|cannot|can't/i.test(m)
      ? "High"
      : /how do|where can/i.test(m)
        ? "Low"
        : "Medium";
  return { category, priority, code };
}
export function clean(s: string) {
  return s
    .replace(/[\w.+-]+@[\w.-]+/g, "[email]")
    .replace(
      /(?:bearer|password|token|api.?key)\s*[:= ]+\S+|(?:sk-|tpk_)\S+|\+?\d[\d -]{7,}\d/gi,
      "[redacted]",
    );
}
export type Ticket = {
  id: number;
  name: string;
  title: string;
  msg: string;
  channel: string;
  status: string;
  code: string;
  priority: string;
  category: string;
  opened: number;
  closed?: number;
  score?: number;
  drafts: Record<string, string>;
};
const cases = [
  [
    "Maya Chen",
    "Error 429 on active subscription",
    "I pay for ChatGPT but I keep seeing error 429 when I ask a question. I can’t get any replies and my team is blocked.",
    "Email",
  ],
  [
    "Oliver Grant",
    "Wallet won’t connect",
    "I see wallet_locked when I try to connect after restarting Chrome.",
    "Chat",
  ],
  [
    "Amara Bello",
    "Missing browser extension",
    "My extension is missing from the toolbar after switching profiles.",
    "Store review",
  ],
  [
    "Noah Patel",
    "Voice input stopped working",
    "I see site_dictation_limit when dictating messages. Typing works.",
    "Email",
  ],
  [
    "Sofia Diaz",
    "Daily limit reached",
    "Why does the site show site_daily_limit after a long chat?",
    "Chat",
  ],
  [
    "Leo Kim",
    "Service unavailable",
    "Everyone sees provider_down and our workspace is unavailable.",
    "Email",
  ],
  [
    "Ava Singh",
    "Request denied",
    "I declined site approval and see site_declined. How do I reconnect?",
    "Chat",
  ],
  [
    "Sam Lane",
    "Repeated 429 errors",
    "I see site_busy 429 when I send prompts in several tabs.",
    "Email",
  ],
  [
    "Zara Ali",
    "No monthly budget",
    "My plan shows plan_budget_spent. How do I check my budget?",
    "Email",
  ],
  [
    "Theo Moss",
    "Account allowance",
    "Why do I see account_limit with my selected account?",
    "Chat",
  ],
  [
    "Eli Ford",
    "Microphone limit",
    "I reached site_dictation_limit when recording.",
    "Email",
  ],
  [
    "Ana Ruiz",
    "Extension missing",
    "The extension is missing on Firefox.",
    "Chat",
  ],
];
export function seed(): Ticket[] {
  return Array.from({ length: 32 }, (_, i) => {
    const [name, title, msg, channel] = cases[i % cases.length],
      opened =
        Date.now() -
        (i < 10 ? [4, 12, 23, 38, 52, 70, 92, 112, 130, 145][i] : i * 945) *
          60000;
    return {
      id: 1048 - i,
      name,
      title,
      msg,
      channel,
      ...classify(msg),
      status: i < 8 ? "Open" : i < 10 ? "Escalated" : "Resolved",
      opened,
      closed: i >= 10 ? opened + (12 + (i % 13)) * 60000 : undefined,
      score: i >= 10 ? (i % 6 ? 5 : 4) : undefined,
      drafts: {},
    };
  });
}
