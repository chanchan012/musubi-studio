import Link from "next/link";
import { DemoExam } from "./DemoExam";

export const TECHNIQUES = [
  ["FSRS spaced repetition", "Scheduled by memory stability and retrievability, with the exact next interval on every button."],
  ["Blurting", "Write what you know before the answer appears. Retrieval effort, not recognition."],
  ["Interleaved mixer", "Subjects shuffled inside a block so you learn to tell concepts apart."],
  ["Feynman self-explanation", "Explain the misses in plain words; a connected AI agent can sharpen them."],
  ["Dual coding", "A diagram beside a comparison table, so you encode both visually and verbally."],
  ["Focus cadence", "25/5 or 50/10 timers and a four-step mastery ladder from New to Board-Ready."],
];
export const STRATEGY = [
  ["Certainty-based marking", "Rate C1–C3 before you submit. Sure and wrong is a dangerous misconception; a lucky guess stays in rotation."],
  ["Eliminate and tag", "Strike distractors and note the trap: extreme wording, opposite pair, unit slip."],
  ["Two-pass pacing", "A stopwatch per question and a nudge at 90 seconds to flag it and move on."],
  ["Mistake journal", "Misses are logged with a root cause and re-tested on Day 1, 3 and 7."],
];
const SUB = "Build flashcards and board-style questions together, in real time, with classmates and your own AI agent. Then sit mock blocks that train judgement as well as recall.";

/* ── A · Washi ─────────────────────────────────────────── */
export function LandingWashi() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-5 sm:px-8">
        <span aria-hidden className="grid size-9 place-items-center rounded-sm bg-seal-fill text-xl leading-none text-white">結</span>
        <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">Musubi</span>
        <nav className="ml-auto flex items-center gap-1 text-sm">
          <Link href="/community" className="rounded-md px-3 py-2 hover:bg-card">Community</Link>
          <Link href="/sign-in" className="rounded-md px-3 py-2 hover:bg-card">Sign in</Link>
          <Link href="/sign-up" className="rounded-md bg-ink px-4 py-2 font-medium text-paper">Start free</Link>
        </nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-8 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-16">
          <div className="lg:border-r lg:border-line lg:pr-14">
            <h1 className="text-[2.6rem] leading-[1.04] sm:text-6xl">Tie what you know to what you’ll be&nbsp;asked.</h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">{SUB}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/sign-up" className="rounded-md bg-seal-fill px-5 py-3 font-medium text-white">Create a deck</Link>
              <a href="#try" className="rounded-md border border-ink/30 px-5 py-3 font-medium">Try a question</a>
            </div>
            <p className="mt-5 text-sm text-muted">Free. Bring your own agent — Claude, Cursor or any MCP client.</p>
          </div>
          <div id="try" className="scroll-mt-4 self-start overflow-hidden rounded-xl border border-ink/25 bg-card"><DemoExam /></div>
        </section>
        <section className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-4 py-14 sm:px-8 md:grid-cols-2">
            {[["Six ways to learn", TECHNIQUES], ["Sit the exam like the exam", STRATEGY]].map(([h, rows]) => (
              <div key={h as string}>
                <h2 className="text-3xl">{h as string}</h2>
                <dl className="mt-5 divide-y divide-line border-y border-line">
                  {(rows as string[][]).map(([t, d]) => (<div key={t} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"><dt className="font-semibold">{t}</dt><dd className="text-muted">{d}</dd></div>))}
                </dl>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-6xl border-t border-line px-4 py-8 text-sm text-muted sm:px-8">Musubi · 結 “to tie, to bind, to connect”</footer>
    </div>
  );
}

/* ── B · Lamp ──────────────────────────────────────────── */
export function LandingLamp() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-8">
        <span aria-hidden className="text-xl text-seal-ink">結</span>
        <span className="font-semibold tracking-tight">Musubi</span>
        <nav className="ml-auto flex items-center gap-1 text-sm">
          <Link href="/community" className="rounded-md px-3 py-2 text-muted hover:text-ink">Community</Link>
          <Link href="/sign-in" className="rounded-md px-3 py-2 text-muted hover:text-ink">Sign in</Link>
          <Link href="/sign-up" className="rounded-md bg-seal-fill px-3.5 py-2 font-medium">Start free</Link>
        </nav>
      </header>
      <main>
        <section className="mx-auto max-w-4xl px-4 pb-10 pt-14 text-center sm:px-8 sm:pt-24">
          <h1 className="text-[2.5rem] leading-[1.02] sm:text-7xl">Study like the exam is tomorrow.<br /><span className="text-muted">Build it with your agent tonight.</span></h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">{SUB}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/sign-up" className="rounded-lg bg-seal-fill px-5 py-3 font-medium">Create a deck</Link>
            <a href="#try" className="rounded-lg border border-line px-5 py-3 font-medium hover:bg-card">Try a question</a>
          </div>
        </section>
        <section id="try" className="mx-auto max-w-3xl scroll-mt-4 px-4 pb-16 sm:px-8">
          <div className="overflow-hidden rounded-xl border border-line bg-card shadow-[0_1px_0_var(--line),0_12px_30px_-18px_rgba(20,20,19,0.35)]"><DemoExam /></div>
        </section>
        <section className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-px bg-line px-0 sm:grid-cols-2 lg:grid-cols-3">
            {[...TECHNIQUES, ...STRATEGY.slice(0, 0)].map(([t, d], i) => (
              <div key={t} className="bg-paper p-6 sm:p-8">
                <span className="font-mono text-xs text-seal-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg">{t}</h3>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-8">Musubi · 結 “to tie, to bind, to connect”</footer>
    </div>
  );
}

/* ── C · Sticker ───────────────────────────────────────── */
export function LandingSticker() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-8">
        <span aria-hidden className="grid size-10 place-items-center rounded-lg border-2 border-ink bg-[var(--c-lemon)] text-xl leading-none">結</span>
        <span className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight">Musubi</span>
        <nav className="ml-auto flex items-center gap-2 text-sm font-semibold">
          <Link href="/community" className="rounded-lg px-3 py-2 hover:bg-card">Community</Link>
          <Link href="/sign-in" className="rounded-lg px-3 py-2 hover:bg-card">Sign in</Link>
          <Link href="/sign-up" className="rounded-lg bg-ink px-4 py-2 text-paper">Start free</Link>
        </nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-6 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-14">
          <div>
            <h1 className="text-5xl sm:text-7xl">Tie what you know to what you’ll be <span className="rounded-md bg-[var(--c-lemon)] px-2">asked.</span></h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{SUB}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
              {[["NCLEX-RN", "var(--c-sky)", "-2deg"], ["USMLE", "var(--c-mint)", "1.5deg"], ["Board prep", "var(--c-lilac)", "-1deg"], ["AI + humans", "var(--c-lemon)", "2deg"]].map(([t, c, r]) => (
                <li key={t} className="rounded-full border-2 border-ink px-3 py-1" style={{ background: c, transform: `rotate(${r})` }}>{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sign-up" className="rounded-lg bg-seal-fill px-5 py-3 font-bold text-white">Create a deck</Link>
              <a href="#try" className="rounded-lg border-2 border-ink bg-card px-5 py-3 font-bold">Try a question</a>
            </div>
          </div>
          <div id="try" className="scroll-mt-4 self-start overflow-hidden rounded-xl border border-line bg-card shadow-[0_1px_0_var(--line),0_12px_30px_-18px_rgba(20,20,19,0.35)]"><DemoExam /></div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 sm:px-8 md:grid-cols-2">
          {[["Six ways to learn", TECHNIQUES, "var(--c-sky)"], ["Sit the exam like the exam", STRATEGY, "var(--c-mint)"]].map(([h, rows, c]) => (
            <div key={h as string} className="rounded-xl border-2 border-ink p-6" style={{ background: c as string }}>
              <h2 className="text-3xl">{h as string}</h2>
              <dl className="mt-4 space-y-3">
                {(rows as string[][]).map(([t, d]) => (<div key={t}><dt className="font-bold">{t}</dt><dd className="text-sm text-[#2b2a26]">{d}</dd></div>))}
              </dl>
            </div>
          ))}
        </section>
      </main>
      <footer className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-8">Musubi · 結 “to tie, to bind, to connect”</footer>
    </div>
  );
}

const TAGS: [string, string, string][] = [["NCLEX-RN", "var(--c-sky)", "-2deg"], ["USMLE", "var(--c-mint)", "1.5deg"], ["Board prep", "var(--c-lilac)", "-1deg"], ["AI + humans", "var(--c-lemon)", "2deg"]];
const TILE = ["var(--c-sky)", "var(--c-lemon)", "var(--c-mint)", "var(--c-lilac)", "var(--c-blush)", "var(--c-sky)"];

export function LandingFusion() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-8">
        <span aria-hidden className="grid size-10 -rotate-3 place-items-center rounded-lg border-[1.5px] border-ink bg-seal-fill text-xl leading-none text-white shadow-[2px_2px_0_var(--ink)]">結</span>
        <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">Musubi</span>
        <nav className="ml-auto flex items-center gap-1 whitespace-nowrap text-sm font-medium sm:gap-2">
          <Link href="/community" className="hidden rounded-lg px-3 py-2 hover:bg-card sm:block">Community</Link>
          <Link href="/sign-in" className="rounded-lg px-3 py-2 hover:bg-card">Sign in</Link>
          <Link href="/sign-up" className="rounded-lg bg-ink px-4 py-2 text-paper">Start free</Link>
        </nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-6 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:pt-12">
          <div>
            <p className="inline-block -rotate-1 rounded-full border-[1.5px] border-ink bg-[var(--c-lemon)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">Board-exam studio</p>
            <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl">Tie what you know to what you’ll be <span className="whitespace-nowrap bg-[linear-gradient(transparent_62%,var(--c-lemon)_62%,var(--c-lemon)_92%,transparent_92%)]">asked.</span></h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{SUB}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
              {TAGS.map(([t, c, r]) => (<li key={t} className="rounded-full border-[1.5px] border-ink px-3 py-1" style={{ background: c, transform: `rotate(${r})` }}>{t}</li>))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sign-up" className="rounded-lg bg-seal-fill px-5 py-3 font-semibold text-white">Create a deck</Link>
              <a href="#try" className="rounded-lg border-[1.5px] border-ink bg-card px-5 py-3 font-semibold shadow-[2px_2px_0_var(--ink)]">Try a question</a>
            </div>
            <p className="mt-4 text-sm text-muted">Free. Bring your own agent — Claude, Cursor or any MCP client.</p>
          </div>
          <div id="try" className="scroll-mt-4 self-start overflow-hidden rounded-xl border border-line bg-card shadow-[0_1px_0_var(--line),0_12px_30px_-18px_rgba(20,20,19,0.35)]"><DemoExam /></div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-8">
          <h2 className="text-3xl sm:text-4xl">Six ways to learn</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECHNIQUES.map(([t, d], i) => (
              <li key={t} className="rounded-xl border border-line p-5" style={{ background: TILE[i] }}>
                <span className="grid size-8 place-items-center rounded-full border-[1.5px] border-ink bg-card text-sm font-semibold">{i + 1}</span>
                <h3 className="mt-3 text-lg">{t}</h3>
                <p className="mt-1 text-sm text-[#2b2820]">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
          <div className="rounded-xl border border-line bg-card p-6 sm:p-8">
            <h2 className="text-3xl sm:text-4xl">Sit the exam like the exam</h2>
            <dl className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {STRATEGY.map(([t, d]) => (
                <div key={t} className="border-t-[1.5px] border-ink pt-3">
                  <dt className="font-[family-name:var(--font-display)] text-lg font-semibold">{t}</dt>
                  <dd className="mt-1 text-sm text-muted">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <footer className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-8">Musubi · 結 “to tie, to bind, to connect”</footer>
    </div>
  );
}
