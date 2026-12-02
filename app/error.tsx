"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main role="alert" className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-sm text-muted">This is on our side. Your work is saved, so you can try again.</p>
      {error.digest && <p className="text-xs text-muted">Reference: <code>{error.digest}</code></p>}
      <div className="flex flex-wrap justify-center gap-2">
        <button onClick={reset} className="min-h-10 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-paper">Try again</button>
        <Link href="/dashboard" className="min-h-10 rounded-lg border border-line px-4 py-2 text-sm font-medium">Dashboard</Link>
      </div>
    </main>
  );
}
