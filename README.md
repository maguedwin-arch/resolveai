# ResolveAI
A support desk simulation for TensorPass AI Connect. Built with React, TypeScript and Vite. Independent demo with fictional data. No customer messages, incident notifications or GitHub issues are sent.

## Try it
1. Open the first ticket about HTTP 429. Without the named signal, the draft asks for clarification.
2. Select site_busy or site_daily_limit. Compare the two recovery paths. Edit the draft or export the Engineering handoff.
3. Resolve a ticket, review Analytics, and export the summary. Dashboard bars group tickets by age in two-day intervals, oldest first. Resolution time uses closed cases and satisfaction uses rated cases.
4. Reset demo clears local ticket edits. Only enter fictional data. Browser storage is local and unencrypted.

## Development
Use Node 24 and npm ci, then npm test and npm run dev. Run npm run build for type checking and static dist output. On Render use npm ci --include=dev && npm run build and publish dist.

## Live drafting
Register the deployment host at https://plan.tensorpass.app/sites and supply its public tpk_ key as VITE_TENSORPASS_SITE_KEY at build time or in AI Wallet settings. Never use a provider secret. Enable the wallet extension and approve the site in a supported browser. The SDK connects on request. Check the preview before approving each live draft. Only the sample customer message, guidance and draft instructions are included. Redaction is best effort. Requests may consume provider quota. All drafts require human review.
Demo mode uses deterministic rules and templates. No live provider is needed for the included tests. No background messaging, account collection or backend.
References: https://tensorpass.app/docs/quickstart/javascript and https://tensorpass.app/docs/protocol/wallet-provider#errors

AI assistance: OpenAI GPT-6 (Codex) generated application code, tests and documentation with Edwin Magu's support workflow requirements.
