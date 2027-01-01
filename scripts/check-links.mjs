// Checks every external link in the built site (out/). Usage: npm run build && npm run check:links
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") && files.push(p);
  }
})(OUT);

const urls = new Map(); // url -> first page found on
for (const f of files) {
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(/href="(https?:\/\/[^"]+)"/g)) {
    const u = m[1].replaceAll("&amp;", "&");
    if (/^https?:\/\/(www\.)?jaroslavbroz\.com/.test(u)) continue;
    if (/fonts\.(googleapis|gstatic)\.com|cloudflareinsights/.test(u)) continue;
    if (!urls.has(u)) urls.set(u, f.replace(/\\/g, "/"));
  }
}

const UA = "Mozilla/5.0 (compatible; link-checker)";
async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const r = await fetch(url, {
        method,
        redirect: "follow",
        headers: { "user-agent": UA },
        signal: AbortSignal.timeout(20000),
      });
      if (r.ok) return { ok: true, status: r.status };
      if (method === "GET") return { ok: false, status: r.status };
    } catch (e) {
      if (method === "GET") return { ok: false, status: String(e.cause?.code ?? e.message) };
    }
  }
}

const list = [...urls.keys()];
const bad = [];
let i = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (i < list.length) {
      const u = list[i++];
      const r = await check(u);
      if (!r.ok) bad.push({ u, status: r.status, page: urls.get(u) });
    }
  }),
);

console.log(`Checked ${list.length} external links on ${files.length} pages.`);
for (const b of bad) console.log(`BROKEN ${b.status}  ${b.u}  (on ${b.page})`);
// 401/403/429 usually mean the site blocks bots, not a dead link.
const hard = bad.filter((b) => ![401, 403, 429, 999].includes(b.status));
console.log(hard.length ? `${hard.length} link(s) need a look.` : "No broken links.");
process.exit(hard.length ? 1 : 0);
