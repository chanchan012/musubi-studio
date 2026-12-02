import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-4xl" aria-hidden="true">結</p>
      <h1 className="text-xl font-semibold">We couldn&apos;t find that page</h1>
      <p className="text-sm text-muted">The link may be wrong, or the deck may be private or deleted.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link href="/dashboard" className="min-h-10 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-paper">Go to dashboard</Link>
        <Link href="/community" className="min-h-10 rounded-lg border border-line px-4 py-2 text-sm font-medium">Browse community</Link>
      </div>
    </main>
  );
}
