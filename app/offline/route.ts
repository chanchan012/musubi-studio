/** Self-contained offline fallback (no external CSS/JS) so it renders with no network. Precached by public/sw.js. */
const HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline · Musubi</title>
<style>
:root{color-scheme:light dark;--paper:#f6f0e3;--ink:#1c1a16;--muted:#5e5749;--seal:#b8321b}
@media(prefers-color-scheme:dark){:root{--paper:#14130f;--ink:#efe9da;--muted:#aaa391;--seal:#e0583e}}
body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:24px;background:var(--paper);color:var(--ink);font:16px/1.5 ui-sans-serif,system-ui,sans-serif}
main{max-width:28rem}h1{font:600 2rem/1.1 Georgia,"Hiragino Mincho ProN",serif;margin:0 0 .5rem}p{color:var(--muted);margin:.25rem 0 1.25rem}
button{font:inherit;font-weight:600;padding:.7rem 1.1rem;border-radius:.5rem;border:1.5px solid var(--ink);background:var(--seal);color:#fff;box-shadow:2px 2px 0 var(--ink);cursor:pointer}
.mark{font:2.5rem Georgia,"Hiragino Mincho ProN",serif;color:var(--seal)}
</style></head><body><main>
<div class="mark" aria-hidden="true">結</div>
<h1>You’re offline</h1>
<p>Musubi needs a connection to load decks and save your reviews. Reconnect and try again — nothing you’ve already saved is lost.</p>
<button onclick="location.reload()">Try again</button>
</main></body></html>
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
}
