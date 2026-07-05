# Quill

A demo editorial/newsletter dashboard with a mocked AI writing assistant:
streaming subject-line suggestions, inline paragraph rewrites, and a
per-session cost tracker with a hard $2.00 spending limit.

**No real Anthropic API calls happen in this project** — see
[CLAUDE.md](./CLAUDE.md) for exactly where the AI behavior is simulated and
what would change to wire up a real integration.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What to try

- Type a newsletter draft in the body, click **Suggest subject lines**.
- Highlight any text in the body, click **Improve selection**.
- Watch the **AI Usage** panel in the sidebar update after each call.
- Click **Simulate heavy usage** to see the $2.00 hard limit disable both AI
  buttons.
- Toggle **Simulate AI outage** to see graceful degradation (disabled
  buttons with a tooltip, not a broken page).
