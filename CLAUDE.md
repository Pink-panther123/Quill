# CLAUDE.md

## Project purpose

**Quill** — a demo/portfolio editorial dashboard for a newsletter operator,
with an AI writing assistant layered on top: streaming subject-line
suggestions, an inline paragraph-rewrite tool, a per-session cost tracker,
and a hard $2.00 spending limit that disables AI features when reached.

**This project never calls the real Anthropic API.** Every "AI" response is
fabricated by plain string logic in `lib/mockAi.ts` and streamed back through
a real `ReadableStream`/SSE-shaped `Response`, so the architecture matches
what a real Vercel AI SDK integration would look like — only the content
generation is fake. See "Swapping in the real integration" below for exactly
what would change.

## Tech stack

- Next.js 14, App Router, TypeScript, functional components only.
- Styling: **Tailwind CSS** (utility classes directly in components), with a
  custom color/shadow/radius palette defined in `tailwind.config.ts`
  (`ink`, `accent`, `success`/`warning`/`danger`, `card`/`card-hover`
  shadows, `xl2` radius). `app/globals.css` holds only the Tailwind
  directives + a small `@layer base` for font defaults and focus rings — no
  other project-specific CSS files exist. This supersedes an earlier
  CSS-Modules-only version of this project; Tailwind was adopted at the
  user's explicit request for a more polished, animated dashboard look.
- **Framer Motion** for animation: entrance fades/slides on cards and panels,
  hover lift on cards/buttons (all gated behind `useReducedMotion()` so
  `prefers-reduced-motion` is respected), and the animated cost progress bar.
- **Recharts** for the subscriber-growth sparkline in `StatCard`/`SubscriberChart`
  (mock data only, same spirit as `DraftsList`).
- Fonts: `Source Serif 4` (display/headings) + `Inter` (body/UI), loaded via
  `next/font/google` in `app/layout.tsx`, exposed to Tailwind via
  `fontFamily.display` / `fontFamily.body` in `tailwind.config.ts`.
- Two React Contexts, no external state library: `CostProvider` and
  `AiAvailabilityProvider`.

## Where the mocking lives (and how to swap in the real thing)

| Piece | File | Real-integration swap |
|---|---|---|
| Content generation | `lib/mockAi.ts` (`generateSubjectLines`, `generateRewrites`) | Replace calls to these with a real Anthropic call via the Vercel AI SDK's `streamText()`. |
| Streaming envelope | `lib/sse.ts` (`createMockSSEStream`) | Keep the SSE event shape (`chunk` / `line-done` / `done` / `error`) the same so the client needs no changes — swap what feeds the stream, not how it's consumed. |
| Route handlers | `app/api/suggest-subjects/route.ts`, `app/api/improve-paragraph/route.ts` | Replace the body of each handler with `streamText({ model: anthropic("claude-haiku-4-5"), ... }).toDataStreamResponse()` (`npm install ai @ai-sdk/anthropic`). |
| Token usage | Currently estimated via `lib/tokenEstimate.ts` (`text.length / 4`) | A real integration would read actual `usage` from the Anthropic response instead of estimating. |
| Client consumption | `lib/useAiStream.ts` | No changes needed — it already reads a generic SSE stream and reports `{inputTokens, outputTokens}` on `done`. |

## Cost tracking mechanism

`context/CostProvider.tsx` accumulates `totalInputTokens` / `totalOutputTokens`
across the session and derives `sessionCostUsd` from `lib/pricing.ts`'s
illustrative, clearly-commented-as-demo rates:

- `HAIKU_INPUT_PRICE_PER_M_TOKENS = $1.00` / 1M input tokens
- `HAIKU_OUTPUT_PRICE_PER_M_TOKENS = $5.00` / 1M output tokens
- `SPENDING_LIMIT_USD = $2.00`

These are not fetched live from Anthropic — they exist purely so the sidebar
has realistic math to display. Update them if this is ever wired to a real
integration with current published Haiku pricing.

`isLimitReached` is derived (`sessionCostUsd >= SPENDING_LIMIT_USD`), never
stored redundantly. Both AI buttons read it via `lib/useAiGateStatus.ts` and
disable themselves with a tooltip when true.

The sidebar's **"Simulate heavy usage"** button adds one large fabricated
token batch (900K input / 220K output) so the $2.00 limit can be demonstrated
in one click instead of requiring hundreds of real AI calls. This is a
demo-only affordance — remove it if this project is ever turned into a real
product.

## Graceful degradation

The sidebar's **"Simulate AI outage"** toggle (`context/AiAvailabilityProvider.tsx`)
is a demo-only control that makes both mock route handlers return a `503`
immediately. It exists so the disabled-button/tooltip behavior can be shown
on demand (e.g. in a recorded walkthrough) without actually breaking
anything. Real transient failures (network errors, non-2xx responses) are
independently handled by `lib/useAiStream.ts`'s try/catch, which surfaces a
plain "AI features temporarily unavailable" message — the two failure paths
are independent by design, not a single shared flag, since one is a real
runtime failure and the other is a demo affordance.

## Model-selection rationale

Every mocked call is labeled and priced as **Claude Haiku**
(`claude-haiku-4-5`) — the cheapest Claude model — because subject-line
suggestions and paragraph rewrites are high-frequency, low-stakes requests
where Haiku's quality is more than sufficient. If this were a real
integration and a future feature demanded materially higher-quality output
(e.g. a "deep edit" mode doing structural rewrites of an entire newsletter),
that would be the one place to consider switching the `model` parameter in
the route handler to Sonnet — not a blanket upgrade.

## Coding conventions

- Functional components only. No class components.
- Tailwind utility classes directly in JSX; reuse the palette defined in
  `tailwind.config.ts` (`ink`, `accent`, `success`/`warning`/`danger`, etc.)
  instead of hardcoding raw hex/rgb values in a component.
- Keep components single-purpose (mirrors the existing split between
  `SuggestSubjectsButton`/`SubjectSuggestionsList` and
  `ImproveToolbar`/`ImproveOptionsPopover`, and `StatCard`/`SubscriberChart`).
  If a component starts doing more than one job, split it.
- Both AI-triggering components share `lib/useAiStream.ts` (fetch + SSE
  parsing + cost reporting) and `lib/useAiGateStatus.ts` (disabled/tooltip
  logic) — don't duplicate that logic in a new component; extend the shared
  hooks instead.
- Any new animation should use Framer Motion and gate itself behind
  `useReducedMotion()`, consistent with every existing animated component.
- **Do not refactor existing components — add new ones only**, when
  extending this project with further features. The dashboard chrome
  (`TopNav`, `Sidebar`, `DraftsList`, `StatsRow`/`StatCard`/`SubscriberChart`)
  is static/mock data by design; don't wire it to a real backend without
  discussing scope first.
