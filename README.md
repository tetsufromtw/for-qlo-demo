# Underwriting Workstation — Concept Prototype

A working front-end prototype of an AI-native underwriting workstation for commercial P&C MGAs, built to explore one idea end to end:

> **A broker email becomes a legally-ready quote letter in six clicks — and the underwriter never stops being the one who decides.**

> **Disclaimer:** This is an independent concept prototype built by a candidate as part of a job application. It is not affiliated with, endorsed by, or built for production use by Qlo. All data is fictional.

## The flow

One realistic submission — a craft brewery in New York — is wired through the entire journey:

1. **Submission Inbox** — every broker email already read, classified, and triaged by AI. Type, effective date, and attachments are extracted before a human ever opens it.
2. **AI Extraction** — a split view: source documents on the left, structured fields on the right. Hover any field and the exact sentence it came from lights up in the source. Every value carries a confidence score; anything below 85% is flagged for human review.
3. **Underwriting Worksheet** — AI-prefilled fields are visually distinct from human-owned judgment fields, which are never pre-filled. A risk summary surfaces facts and gaps — deliberately without a recommendation.
4. **Quote Letter** — a literal six-click flow with a live letter preview that grows section by section, ending with a compliance check and a send-ready letter.

There is also a **/design-system** page documenting the tokens and component rules.

## Design principles

1. **Augment, not replace.** Everything the AI does is visible, editable, and reversible. The decision stays human.
2. **Trust through transparency.** Every extracted value shows its provenance and its confidence. The AI never guesses silently.
3. **Zero workflow disruption.** Underwriting runs on email — the UI reads as a natural extension of the inbox, not a new system to learn.

One rule anchors the visual language: **brand orange marks whatever the AI produced.** Trust becomes a visual primitive instead of a footnote.

## Deliberate non-goals

Scope control is part of the design. This prototype intentionally has no backend, no real AI integration (the pipeline is simulated), no auth, and no mobile optimization. One submission is wired end to end; the remaining inbox rows illustrate queue states.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to the inbox. Click **Hudson Valley Brewing Co.** to walk the full flow.

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) — design tokens defined in `app/globals.css`
- [Framer Motion](https://www.framer.com/motion/) — extraction and letter-preview animations
- [Lucide](https://lucide.dev) icons

## Structure

```
app/
├── inbox/                  # Screen 1 — submission inbox + throughput metrics
├── submission/[id]/        # Screen 2 — AI extraction (split view, source highlighting)
│   ├── worksheet/          # Screen 3 — underwriting worksheet + risk summary
│   └── quote/              # Screen 4 — six-click quote letter flow
├── design-system/          # Tokens + component library
└── globals.css             # Design tokens (Tailwind v4 @theme)
components/
├── ui/                     # Button, badges, card, confidence score
├── submission/             # ExtractionView, QuoteFlow, SubmissionCard
└── layout/                 # AppShell (sidebar + topbar)
lib/
├── types.ts                # Domain types
└── mock-data.ts            # All fictional data, one source of truth
```
