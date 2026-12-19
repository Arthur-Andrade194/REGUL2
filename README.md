# REGUL — Regulatory Incident Assessment

REGUL is a portfolio MVP for a privacy-conscious, structured first assessment of regulatory incidents under four EU frameworks: GDPR, the EU AI Act, NIS2 and DORA. It guides a user from a short incident summary through a small number of focused questions to a reviewable assessment overview.

> **Decision support only.** REGUL is not legal advice and does not replace a DPO, qualified counsel, formal incident response, or a regulator's interpretation.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without an API key the app uses a clearly marked, deterministic demo flow. To enable model-backed responses, set `OPENAI_API_KEY` in `.env.local`; optionally set `OPENAI_MODEL`. The key stays on the server and is never sent to the browser. The assessment endpoint uses OpenAI's Responses API with structured JSON output and `store: false`.

## Architecture

- `app/page.tsx` — responsive English/Spanish one-page assessment, investigation and report workflow.
- `app/api/assess/route.ts` — stateless server endpoint, request validation, demo mode and optional model orchestration.
- `data/sources.json` — initial official EU legislation catalogue, independent of the model.
- `app/globals.css` — visual system and responsive layouts.

Incident text and answers are held in page memory for the active browser session and sent to the assessment endpoint when the user advances. The app does not intentionally write incident data to a database, cookie, or browser storage. Clearing or ending the active page session removes the in-memory state. With model mode enabled, incident data is sent to OpenAI; `store: false` requests that the response not be stored as an API response, but provider and hosting technical data handling remains subject to their current terms and settings. Vercel or other hosting access logs, retention, regional processing, and provider data controls must be reviewed before using real incident data. Do not enter real personal or confidential information in this portfolio demo.

## Current limitations

- The demo mode asks a fixed short set of questions and intentionally makes no legal determinations.
- The model mode is a prototype, not an expert-validated legal assessment system. The source catalogue links to official legislation but does not yet contain a fully versioned article corpus, amendment monitoring, or verified retrieval. Model-generated article references must be checked against the source before reliance.
- No production rate limiting, abuse controls, or formal security review are included yet.
- Spanish UI text is available; official legal source links currently point to EUR-Lex English texts.
- No incident history, account system, report download or notification submission is implemented.

## Deployment

The app is structured as a Next.js project suitable for Vercel. Add `OPENAI_API_KEY` and, optionally, `OPENAI_MODEL` as server-side environment variables in the deployment settings. Keep the key out of `NEXT_PUBLIC_*` variables. Review hosting and AI-provider privacy, logging, region and retention settings before public launch.

The initial provision allow-list in `data/provisions.json` covers only a small set of articles. Server responses suppress finding citations unless the exact framework/article pair exists in that allow-list. This is a guardrail, not a substitute for checking current consolidated texts, amendments, national implementation, or legal advice; the catalogue requires ongoing legal review before real-world use.
