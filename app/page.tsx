import Link from "next/link";
import { DemoExam } from "@/components/DemoExam";

const TECHNIQUES = [
  ["FSRS spaced repetition", "Scheduled by memory stability and retrievability, with the exact next interval shown on every button."],
  ["Blurting", "Write what you know before the answer appears. Retrieval effort, not recognition."],
  ["Interleaved mixer", "Subjects shuffled inside a block so you learn to tell concepts apart."],
  ["Feynman self-explanation", "Explain the misses in plain words; a connected AI agent can sharpen them."],
  ["Dual coding", "Diagram beside a comparison table, so you encode both visually and verbally."],
  ["Focus cadence", "25/5 or 50/10 timers and a four-step mastery ladder from New to Board-Ready."],
];

const STRATEGY = [
  ["Certainty-based marking", "Rate C1–C3 before you submit. Sure and wrong is a dangerous misconception; a lucky guess stays in rotation."],
  ["Eliminate and tag", "Strike distractors with X and note the trap: extreme wording, opposite pair, unit slip."],
  ["Two-pass pacing", "A stopwatch per question and a nudge at 90 seconds to flag it and move on."],
  ["Mistake journal", "Misses are logged with a root cause and re-tested on Day 1, 3 and 7."],
];

export default function Home() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-8">
        <span aria-hidden className="grid size-9 place-items-center rounded-lg border border-line bg-seal-fill text-lg leading-none text-white">結</span>
        <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">Musubi</span>
        <nav className="ml-auto flex items-center gap-1 whitespace-nowrap text-sm font-medium sm:gap-2">
          <Link href="/community" className="hidden rounded-lg px-3 py-2 hover:bg-card sm:block">Community</Link>
          <Link href="/sign-in" className="rounded-lg px-3 py-2 hover:bg-card">Sign in</Link>
          <Link href="/sign-up" className="rounded-lg bg-ink px-4 py-2 text-paper">Start free</Link>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-6 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:pt-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-seal-ink">Board-exam studio</p>
            <h1 className="mt-4 text-5xl sm:text-6xl lg:text-7xl">Tie what you know to what you’ll be <span className="text-seal-ink">asked.</span></h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Build flashcards and board-style questions together, in real time, with classmates and your own AI coding agent. Then sit mock blocks that train judgement as well as recall.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sign-up" className="rounded-lg bg-seal-fill px-5 py-3 font-semibold text-white">Create a deck</Link>
              <a href="#try" className="rounded-lg border border-line px-5 py-3 font-semibold hover:bg-card">Try a question</a>
            </div>
            <p className="mt-4 text-sm text-muted">Free to use. Bring your own agent — Claude Code, Claude Desktop or Cursor — over MCP.</p>
          </div>
          <div id="try" className="scroll-mt-4 overflow-hidden rounded-xl border border-line bg-card shadow-hard">
            <DemoExam />
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-12 border-t border-line px-4 py-14 sm:px-8 md:grid-cols-2 md:gap-16">
          <Guide title="Six ways to learn" rows={TECHNIQUES} />
          <Guide title="Sit the exam like the exam" rows={STRATEGY} />
        </section>
      </main>

      <footer className="mx-auto max-w-6xl border-t border-line px-4 py-6 text-sm text-muted sm:px-8">Musubi · 結 “to tie, to bind, to connect”</footer>
    </div>
  );
}

function Guide({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div>
      <h2 className="text-3xl">{title}</h2>
      <dl className="mt-6 divide-y divide-line/40 border-y border-line/40">
        {rows.map(([t, d]) => (
          <div key={t} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="font-[family-name:var(--font-display)] text-lg font-semibold">{t}</dt>
            <dd className="text-sm text-muted">{d}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
