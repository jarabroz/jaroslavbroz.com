// Syncs The Brož Code (LinkedIn newsletter) with content/insights.
//
//   npm run sync:newsletter                 list posts the site does not have yet (adds link cards)
//   npm run sync:newsletter -- --native     add new posts as full native articles, with images
//   npm run sync:newsletter -- --native --reimport
//                                           also convert existing link cards to native articles
//
// Native articles keep a "Originally published on LinkedIn" link (front matter: source).
// Review the generated Markdown before committing: LinkedIn videos cannot be copied,
// so they become links back to the original post.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { parse } from "node-html-parser";

const NEWSLETTER =
  "https://www.linkedin.com/newsletters/the-bro%C5%BE-code-7425515013760598016/";
const DIR = path.join("content", "insights");
const args = new Set(process.argv.slice(2));
const native = args.has("--native");
const reimport = args.has("--reimport");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126 Safari/537.36";

const norm = (u) => u.split("?")[0].replace(/\/+$/, "");
const get = async (url) => {
  const r = await fetch(url, { headers: { "user-agent": UA } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
};

// --- what the site already has -------------------------------------------------
const existing = new Map(); // normalised LinkedIn URL -> file name
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith(".md"))) {
  const { data } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
  for (const key of ["external", "source"]) {
    if (data[key]) existing.set(norm(String(data[key])), { file: f, data });
  }
}

// --- the newsletter -----------------------------------------------------------
const nl = await (await get(NEWSLETTER)).text();
const urls = [
  ...new Set([...nl.matchAll(/https:\/\/www\.linkedin\.com\/pulse\/[^"?\s]+/g)].map((m) => norm(m[0]))),
];
console.log(`Newsletter lists ${urls.length} posts.`);

// --- HTML -> Markdown ----------------------------------------------------------
const unwrapLink = (href) => {
  try {
    const u = new URL(href, "https://www.linkedin.com");
    if (u.pathname.startsWith("/redir/redirect")) return u.searchParams.get("url") ?? href;
    for (const k of [...u.searchParams.keys()]) if (/^(trk|trackingId|lipi|midToken)/.test(k)) u.searchParams.delete(k);
    return u.toString();
  } catch {
    return href;
  }
};

function inline(node) {
  let out = "";
  for (const c of node.childNodes) {
    if (c.nodeType === 3) out += c.rawText.replace(/\s+/g, " ");
    else if (c.nodeType === 1) {
      const t = c.tagName?.toLowerCase();
      const inner = inline(c);
      if (t === "strong" || t === "b") out += inner.trim() ? `**${inner.trim()}** ` : "";
      else if (t === "em" || t === "i") out += inner.trim() ? `*${inner.trim()}* ` : "";
      else if (t === "a") out += `[${inner.trim()}](${unwrapLink(c.getAttribute("href") ?? "")})`;
      else if (t === "br") out += "  \n";
      else out += inner;
    }
  }
  return out;
}

async function toMarkdown(root, slug) {
  const lines = [];
  let img = 0;
  const assets = path.join("public", "insights", slug);
  async function block(node) {
    if (node.nodeType !== 1) return;
    const t = node.tagName?.toLowerCase();
    if (t === "h1" || t === "h2") lines.push(`## ${inline(node).trim()}`);
    else if (t === "h3" || t === "h4") lines.push(`### ${inline(node).trim()}`);
    else if (t === "p") {
      const s = inline(node).replace(/\s+\n/g, "\n").replace(/ {2,}/g, " ").trim();
      if (s) lines.push(s);
    } else if (t === "ul" || t === "ol") {
      lines.push(
        node
          .querySelectorAll("li")
          .map((li, i) => `${t === "ol" ? `${i + 1}.` : "-"} ${inline(li).trim()}`)
          .join("\n"),
      );
    } else if (t === "blockquote") lines.push(`> ${inline(node).trim()}`);
    else if (t === "figure") {
      const im = node.querySelector("img");
      const src = im?.getAttribute("data-delayed-url") ?? im?.getAttribute("src");
      const video = node.querySelector("video, iframe");
      if (src && !video) {
        fs.mkdirSync(assets, { recursive: true });
        img += 1;
        const file = `${String(img).padStart(2, "0")}.jpg`;
        const buf = Buffer.from(await (await get(src.replaceAll("&amp;", "&"))).arrayBuffer());
        fs.writeFileSync(path.join(assets, file), buf);
        const alt = (im.getAttribute("alt") ?? "").replace(/[\[\]\n]/g, " ").trim();
        lines.push(`![${alt}](/insights/${slug}/${file})`);
        const cap = node.querySelector("figcaption");
        if (cap) lines.push(`*${inline(cap).trim()}*`);
      } else if (video) {
        lines.push(`*(Video: see the [original post on LinkedIn](SOURCE).)*`);
      }
    } else for (const c of node.childNodes) await block(c);
  }
  await block(root);
  return lines.filter((l, i) => l !== lines[i - 1]).join("\n\n");
}

// --- import one article -------------------------------------------------------
async function importArticle(url, prior) {
  const html = await (await get(url + "/")).text();
  const doc = parse(html);
  const meta = (p) => doc.querySelector(`meta[property="${p}"]`)?.getAttribute("content") ?? "";
  const title = meta("og:title");
  const summary = meta("og:description");
  const date =
    prior?.data.date ?? (html.match(/"datePublished":"(\d{4}-\d{2}-\d{2})/)?.[1] ?? "");
  const slug = prior
    ? prior.file.replace(/\.md$/, "")
    : new URL(url).pathname
        .split("/")
        .pop()
        .replace(/-jaroslav-broz-[a-z0-9]+$/, "")
        .replace(/^copy-/, "");
  const data = {
    title: prior?.data.title ?? title,
    date: prior ? new Date(prior.data.date).toISOString().slice(0, 10) : date,
    category: prior?.data.category ?? "AI in engineering",
    summary: prior?.data.summary ?? summary,
    ...(prior?.data.featured ? { featured: true } : {}),
  };
  if (native) {
    const blocks = doc.querySelector('[data-test-id="article-content-blocks"]');
    if (!blocks) throw new Error("article body not found: " + url);
    let body = await toMarkdown(blocks, slug);
    body = body.replaceAll("(SOURCE)", `(${url}/)`);
    data.source = url + "/";
    fs.writeFileSync(path.join(DIR, `${slug}.md`), matter.stringify(body + "\n", data));
    console.log(`  native  ${slug}.md  (${body.split(/\s+/).length} words)`);
  } else {
    data.external = url + "/";
    fs.writeFileSync(path.join(DIR, `${slug}.md`), matter.stringify("", data));
    console.log(`  card    ${slug}.md`);
  }
}

let changed = 0;
for (const url of urls) {
  const prior = existing.get(url);
  if (!prior) {
    console.log(`NEW  ${url}`);
    await importArticle(url, undefined);
    changed++;
  } else if (native && reimport && prior.data.external) {
    console.log(`CONVERT  ${prior.file}`);
    await importArticle(url, prior);
    changed++;
  }
}
console.log(changed ? `Done: ${changed} file(s) written. Review them with git diff.` : "Nothing new. The site is up to date.");
