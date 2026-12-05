# Musubi — Progress

## Roadmap
- [x] **M0 Infrastructure** — live at https://musubi-studio.c-notesacc12.workers.dev (`/api/health` 200). Pending for later: Inngest keys (M5), Liveblocks (M4), Upstash (M4), R2 S3 keys (M1)
- [x] M1 Auth, Neon schema & R2 storage — schema applied to Neon, ACL, Clerk webhook, deck + upload routes, R2 presign (14 Vitest tests). Webhook secret set; pending: live R2 upload smoke test with a signed-in user
- [x] M2 FSRS & study technique engine — engine + API done (39 tests). Study UI (flip card, rating buttons, timer, blurt box, Feynman prompt, dual-coding view, mastery ladder) is built with the screens in M3/M4 since `/dashboard` and `/studio` do not exist yet
- [x] M3 Board-exam mock & strategy engine — CBM, strike/trap tags, 90s nudge, two-pass, error journal + Day 1/3/7 re-drill, `/api/exam/*`, exam runner UI, landing + auth + minimal dashboard, Playwright at 375/768/1440 (59 unit + 17 e2e tests). Not yet: study (flashcard) screens, full dashboard (due queue, weak-topic radar, MCP modal), `/community`
- [~] M4 Collaborative studio & MCP — built: `/studio/[id]` (list/editor, undo/redo with Human/AI attribution, presence + soft locks, Yjs rationale editor, comment threads, connect-agent modal), `/api/studio/*`, `/api/mcp` (8 Zod tools, Clerk OAuth + `mus_` token fallback; Code Mode dropped, needs paid plan), personal tokens (sha256), Upstash limits. Verified in production with a seeded `mus_` token (2026-12): tools/list, flashcard + MCQ batch writes to Neon, ACL rejection for a foreign deck, 401 for a bad token, Upstash limit (429 after 30/min). NOT verified: Liveblocks live sync (no WebSockets in the sandbox; broadcast failures are swallowed), completed Clerk OAuth sign-in from an MCP client. Also fixed: OpenNext `cookie@0.7.2` pin (Error 1101).
- [x] **M5 Community & Inngest** — `/community` (search, track/sort filters, Verified only), `/community/[id]` (items with P-value, difficulty band, per-option pick rate, "weak distractor" flag under 5%, errata), votes, fork with attribution (`decks.forked_from_*`, `items.forked_from`), publish from dashboard or MCP, exports (CSV/JSON/Anki TSV → R2 via Inngest), 6-hourly stats recalculation + Verified rule (30+ attempts, score ≥3, zero open errata), nightly Liveblocks→Neon rationale snapshot. Migration `0002_community` applied. Not exercised live: signed-in vote/fork/errata/export (needs a Clerk session).
- [x] **M6 E2E & accessibility** — Playwright against the real Neon db with seeded fixtures (`e2e/global-setup.ts`: 2 users, 1 shared deck, community post; torn down after): all 10 routes × 375/768/1440 with zero horizontal overflow, mock-exam flow, study flows, studio API (auth/ACL/writes), axe WCAG 2.1 AA in light + dark on 9 routes (0 serious/critical). Fixes from the audit: vermilion text/fills now use AA tokens (`seal-ink`, `seal-fill`), radiogroup list semantics, group role on presence avatars, studio logo link name. Opt-in `E2E_REALTIME=1` two-browser sync test (needs WebSockets to api.liveblocks.io; the sandbox proxy cannot do WebSockets, so it has NOT run).

## M0 log
- Deploy target: Cloudflare **Workers** via `@opennextjs/cloudflare` (Pages can't host OpenNext/Next 16).
- Neon: project `still-bird-86777802` (chanchan-new-projects), branch `br-weathered-meadow-b4sbechg`, database `musubi`.
- Clerk: app `app_3MSjQrYvRaNCvxdZlU3ajQgJ8RJ` "musubi", **development** instance.
- R2: bucket `musubi-assets` (ENAM).
- Verified: `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm cf:build` all pass locally.

- Deploy: Cloudflare Workers Builds connected to GitHub `main` (Worker name `musubi-studio`); runtime secrets set in dashboard (`CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`).
- Sandbox env `musubi-studio` allowlists the live host for health checks.

## M1 log
- Neon migration `drizzle/0000_init.sql` applied via Neon MCP in one transaction (drizzle journal table not populated; apply future migrations the same way or with `drizzle-kit migrate` on a machine that can reach Neon).
- R2 S3 credentials: account API token `musubi-r2-s3` (id `54a3973c7d57194a5aa4c0a6dbc10d49`, R2 Write on `musubi-assets` only). Stored as Worker secrets `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY`; also `CLOUDFLARE_ACCOUNT_ID` and `DATABASE_URL`. Not in `.env.local` (secret value never retrieved locally).
- `R2_PUBLIC_URL` intentionally unset: bucket stays private, reads use presigned GET after an ACL check.

## M2 log
- `ts-fsrs` 6.0.1 (FSRS-6), retention default 0.90 (clamped 0.70–0.97), fuzz off for deterministic previews.
- Migration `drizzle/0001_study_engine.sql` (feynman_notes, items.compare_table) applied via Neon MCP.
- Modes: FSRS review (`lib/fsrs.ts`), blurting (`lib/blurt.ts`), interleave mixer (`lib/interleave.ts`, seeded), Feynman (`needsFeynman` + `/study/feynman`), dual coding (`mode=dual` filters items with a diagram; `compare_table` column), Pomodoro/Flowtime + Leitner (`lib/focus.ts`, `lib/leitner.ts`).

## M3 log
- Engine: `lib/cbm.ts`, `lib/exam-fsrs.ts` (dangerous misconception -> stability<=0.5, relearn in 10 min; lucky guess -> due <=1 day), `lib/error-log.ts`, `lib/exam-state.ts` (pure state machine).
- API: `GET /exam/:deckId/questions` (no answers leaked), `POST /exam/submit` (grades server-side, writes attempts, review_states, item_stats distractor counts, error_log), `GET /exam/errors`, `PATCH /exam/errors/:id`, `GET /exam/redrill`.
- UI: `components/ExamRunner.tsx` (also powers the landing sandbox with local grading in `lib/demo.ts`), `CalibrationMatrix.tsx`; pages `/`, `/sign-in`, `/sign-up`, `/dashboard`, `/exam/[id]`.
- Playwright runs against `next start` with `E2E_NO_AUTH=1` (skips Clerk middleware; the sandbox cannot reach Clerk's dev handshake host). Run `pnpm e2e:full`.
- `.env.production` holds public Clerk build-time vars (publishable key + sign-in URLs).
- [x] **Study screens & dashboard** — `/study` (all decks) and `/study/[id]`: five modes (Review, Blurt with key-term scoring and suggested rating, Mixed/interleaved, Feynman, Dual coding), cloze + MCQ faces, rating buttons with FSRS interval previews, keys Space/1–4, 25/5 · 50/10 · Flowtime focus timer with break banner, live velocity, mastery ladder. Dashboard: due-today tile, mastery ladder, weak-topic radar, per-deck due/new counts + Study button. Covered by Playwright (mocked API) at 3 viewports via the test-only `/e2e/study` route. Not exercised live: signed-in `/study` and `/dashboard` render.

- [x] **Hardening pass (2026-12)** — keys rotated and redeploy checked (health, community/Neon, Clerk handshake, Inngest signature, MCP 401 + OAuth metadata). Added `app/not-found.tsx`, `app/error.tsx`, `app/global-error.tsx` (a root `loading.tsx` was tried and removed: it turned real 404s into 200s). axe now also covers 8 routes at 375x812 in light + dark, the 404 page and the connect-agent dialog (fixed: scrollable `<pre>` blocks are keyboard-focusable). Suite: 78 Vitest, 98 Playwright passed, 2 skipped.

- [x] **Design: Hanko (2026-12)** — chosen after a screenshot comparison of three directions (Washi, Lamp, Sticker) and a Washi × Sticker mix. Tokens live in `app/globals.css`: warm paper `#f6f0e3`, sumi ink, one vermilion seal accent, ink outlines (`--line` is the ink colour; `--track` is the pale progress/disabled fill), dark scheme retuned. Fraunces (headings) + Instrument Sans (body) via `@fontsource-variable` (Google Fonts is unreachable from the sandbox and avoids a runtime dependency). Offset shadow (`shadow-hard`) only on primary buttons and the landing demo; decorative pills, tilted tags, numbered circles and rainbow tiles were deliberately removed; exam topic/difficulty and dashboard role are plain text. The Human/AI attribution marker in the studio stays (product requirement). Suite: 84 Vitest, 107 Playwright passed. The exploration branch `design-explore` is unmerged and can be deleted. Not yet reviewed in a real browser: dark mode appearance and studio/community screens beyond the axe pass.
