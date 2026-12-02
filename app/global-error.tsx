"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ background: "#FAF8F5", color: "#141413", fontFamily: "system-ui, sans-serif" }}>
        <main role="alert" style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: 24, textAlign: "center" }}>
          <h1 style={{ fontSize: 20, margin: 0 }}>Something went wrong</h1>
          <p style={{ fontSize: 14, margin: 0 }}>Please reload the page.</p>
          <button onClick={reset} style={{ minHeight: 40, padding: "8px 16px", borderRadius: 8, border: 0, background: "#141413", color: "#FAF8F5", fontSize: 14 }}>Try again</button>
        </main>
      </body>
    </html>
  );
}
