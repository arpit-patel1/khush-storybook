// Build: fetch published posts from Supabase → render markdown → bake into index.html
// Usage: node scripts/build.mjs [author=khush] [outDir=repo root]
//   e.g. node scripts/build.mjs vansh ../vansh-storybook   (ENV_FILE overrides .env.local path)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { Marked } from "marked";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const who = process.argv[2] ?? "khush";
const outDir = path.resolve(process.argv[3] ?? root);
const { AUTHOR, APP, LIBRARY, SAGAS, COMING_SOON = [], FIXUPS = [] } = await import(path.join(root, "authors", `${who}.mjs`));
const envFile = process.env.ENV_FILE ?? path.resolve(root, "../network-element-ai/.env.local");
const env = Object.fromEntries(
  fs.readFileSync(envFile, "utf8").split("\n")
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")]; }),
);
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ?? env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) throw new Error("Missing Supabase URL/key in " + envFile);

const sb = createClient(url, key);
const { data: users, error: ue } = await sb.from("users").select("id,name").eq("name", AUTHOR.userName);
if (ue || !users?.length) throw new Error("Author not found: " + (ue?.message ?? AUTHOR.userName));
const { data: posts, error } = await sb.from("posts")
  .select("id,created_at,title,content")
  .eq("author_id", users[0].id).eq("is_published", true)
  .order("created_at");
if (error) throw error;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = new Marked({ gfm: true, breaks: false });
md.use({ renderer: { html: (t) => esc(typeof t === "string" ? t : t.text) } }); // no raw HTML

const plain = (s) => s.replace(/[#*_>`|~\-]+/g, " ").replace(/\s+/g, " ").trim();
const wordCount = (s) => plain(s).split(" ").filter(Boolean).length;
function cliffhanger(content) {
  const paras = content.trim().split(/\n\s*\n/).map(plain).filter((p) => p.length > 30);
  const last = paras.at(-1) ?? "";
  const sentences = last.match(/[^.!?]+[.!?]+[\s"”'😱🔥⏳🌎🗺️😈🧐⛰️⚔️🎮❤️]*/gu) ?? [last];
  let out = "";
  for (let i = sentences.length - 1; i >= 0; i--) {
    const next = (sentences[i] + out).trim();
    if (out && next.length > 230) break;
    out = " " + sentences[i].trim() + out;
  }
  return out.trim();
}

const byTitle = new Map(posts.map((p) => [p.title.trim(), p]));
const sagas = SAGAS.map((saga) => {
  let n = 0;
  const parts = saga.parts.map((part) => ({
    title: part.title, emoji: part.emoji, bonus: !!part.bonus,
    chapters: part.chapters.filter(([title]) => byTitle.has(title) || (console.warn(`⚠️  skipped (not published): "${title}"`), false)).map(([title, emoji]) => {
      const p = byTitle.get(title);
      let content = FIXUPS.reduce((t, [a, b]) => t.split(a).join(b), p.content).replace(/\r\n?/g, "\n").trim().replace(/^#{1,2}[ \t]+[^\n]*\n/, ""); // drop leading H1 (shown in header)
      return {
        id: p.id, n: part.bonus ? null : ++n, title, emoji,
        date: p.created_at.slice(0, 10),
        words: wordCount(content),
        html: md.parse(content),
        cliff: cliffhanger(content),
      };
    }),
  }));
  const all = parts.flatMap((p) => p.chapters);
  const main = parts.filter((p) => !p.bonus).flatMap((p) => p.chapters);
  const castCount = (name) => {
    const re = new RegExp(`\\b${name}\\b`, name === name.toUpperCase() ? "" : "i");
    const hits = main.filter((c) => re.test(c.html));
    return hits.length ? { name, chapters: hits.length, first: hits[0].n, firstTitle: hits[0].title } : null;
  };
  const cast = {
    heroes: (saga.cast?.heroes ?? []).map(castCount).filter(Boolean),
    villains: (saga.cast?.villains ?? []).map(castCount).filter(Boolean),
    labels: saga.cast?.labels ?? ["⭐ Heroes & friends", "😈 Villains"],
  };
  return {
    id: saga.id, title: saga.title, subtitle: saga.subtitle, tagline: saga.tagline, theme: saga.theme, kind: saga.kind ?? "saga", emoji: saga.emoji, colors: saga.colors,
    parts, cast,
    stats: {
      chapters: main.length,
      words: all.reduce((a, c) => a + c.words, 0),
      first: main[0].date, last: main.at(-1).date,
      perMonth: Object.entries(main.reduce((m, c) => ((m[c.date.slice(0, 7)] = (m[c.date.slice(0, 7)] ?? 0) + 1), m), {})),
    },
  };
});

const blog = {
  posts: posts.length,
  words: posts.reduce((a, p) => a + wordCount(p.content), 0),
  first: posts[0].created_at.slice(0, 10),
  perMonth: Object.entries(posts.reduce((m, p) => ((m[p.created_at.slice(0, 7)] = (m[p.created_at.slice(0, 7)] ?? 0) + 1), m), {})),
};
const data = { author: AUTHOR.name, library: LIBRARY, blog, builtAt: new Date().toISOString().slice(0, 10), sagas, comingSoon: COMING_SOON };
const tpl = fs.readFileSync(path.join(root, "src/template.html"), "utf8");
const json = JSON.stringify({ ...data, app: APP }).replace(/</g, "\\u003c");
const html = tpl.replace("/*__DATA__*/null", json).replaceAll("__APP_NAME__", esc(APP.name)).replaceAll("__THEME__", APP.themeColor);
new Function(html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"))); // syntax check (throws on error)
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), html);
fs.writeFileSync(path.join(outDir, "manifest.webmanifest"), JSON.stringify({
  name: APP.name, short_name: APP.name, start_url: "./", scope: "./", display: "standalone",
  background_color: APP.themeColor, theme_color: APP.themeColor,
  icons: [{ src: "icon-192.png", sizes: "192x192", type: "image/png" }, { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }],
}, null, 2) + "\n");
for (const f of [".nojekyll", "robots.txt"]) if (outDir !== root) fs.copyFileSync(path.join(root, f), path.join(outDir, f));
for (const s of sagas) {
  console.log(`${s.title}: ${s.stats.chapters} chapters, ${s.stats.words} words`);
  console.log("cast:", [...s.cast.heroes, ...s.cast.villains].map((c) => `${c.name}(${c.chapters})`).join(" "));
}
console.log("wrote", path.join(outDir, "index.html"));
