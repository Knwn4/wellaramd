#!/usr/bin/env node
/**
 * Daily SEO health check for www.wellaramd.com. Runs every morning on GitHub Actions
 * (.github/workflows/seo-daily.yml), so it does not depend on a laptop being on, and stays
 * quiet unless something is wrong. It can also run locally.
 *
 * What it checks:
 *  - robots.txt allows crawling and points at the sitemap
 *  - every sitemap URL returns 200 directly, has a <title>, a canonical that
 *    matches itself, no noindex, and a share image that loads
 *  - the sitemap did not shrink since the last run
 *  - the apex domain still redirects to www
 *  - llms.txt is live and lists every guide in the sitemap
 *  - compliance guards: brand drug names only on the pages that carry the
 *    compliant "same as? No." FAQ, no removed products or banned claims, and the
 *    ad-tracking allowlist (src/lib/tracked-paths.ts) is still only /, /start, /faq
 *
 * What it does:
 *  - sends new or changed pages (by sitemap lastmod) to IndexNow (Bing and others)
 *  - on any problem: Telegram message (if TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID
 *    are set in the environment) plus a macOS notification
 *  - on Mondays: a short "all good" heartbeat so you know it's still running
 *
 * Usage:
 *   node scripts/seo-daily.mjs              normal run
 *   node scripts/seo-daily.mjs --dry-run    print only: no IndexNow, no messages, no state saved
 *   node scripts/seo-daily.mjs --heartbeat  send the heartbeat today even if it isn't Monday
 *
 * State and log live outside the repo in ~/.config/knwn4/seo-wellaramd/.
 * No secrets in this file: the IndexNow key is public by design (see indexnow.mjs).
 */
import { readFile, writeFile, mkdir, appendFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "www.wellaramd.com";
const ORIGIN = `https://${HOST}`;
const INDEXNOW_KEY = "87847f51fe2a28a73aa0433eccc4086a";
const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
// SEO_STATE_DIR lets the GitHub Actions run keep its state in a cached folder.
const STATE_DIR = process.env.SEO_STATE_DIR || join(homedir(), ".config", "knwn4", "seo-wellaramd");
const STATE_FILE = join(STATE_DIR, "state.json");
const LOG_FILE = join(STATE_DIR, "daily.log");

const args = new Set(process.argv.slice(2));
const DRY = args.has("--dry-run");
const FORCE_HEARTBEAT = args.has("--heartbeat");

// Pages allowed to name brand drugs: each carries the one compliant
// "Is compounded X the same as [brand]? No." answer.
const BRAND_OK = new Set([
  "/start",
  "/treatments/semaglutide",
  "/treatments/tirzepatide",
  "/resources/tirzepatide-vs-semaglutide",
]);
const BRANDS = /\b(ozempic|wegovy|mounjaro|zepbound|saxenda)\b/i;
// Removed products and banned claim phrases (see .agents/product-marketing.md).
const BANNED = [
  /clinically proven/i,
  /fda[- ]registered/i,
  /physician[- ]led/i,
  /guaranteed results/i,
  /\bbpc-?157\b/i,
  /\btb-?500\b/i,
  /\bretatrutide\b/i,
  /\benclomiphene\b/i,
  /\btestosterone\b/i,
  /hormone (replacement )?therapy/i,
];
// Banned phrases that a page uses as a warning to readers, not as a claim.
// Add a page here only after reading the sentence in context.
const BANNED_OK = {
  "/resources/how-to-choose-an-online-weight-clinic": [/guaranteed results/i], // "Red flags at a glance" list
};
// /ritual is the neutral peptide ad landing page TJ shipped Dec 1 2026 (d38b739).
const EXPECTED_TRACKED = ["/^\\/$/", "/^\\/start\\/?$/", "/^\\/faq\\/?$/", "/^\\/ritual\\/?$/"];

const problems = [];
const notes = [];
const problem = (msg) => problems.push(msg);

async function get(url, opts = {}) {
  const t0 = Date.now();
  try {
    const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "WellaraMD-SEO-check/1.0" }, ...opts });
    const body = opts.method === "HEAD" ? "" : await res.text();
    return { status: res.status, location: res.headers.get("location"), body, ms: Date.now() - t0 };
  } catch (e) {
    return { status: 0, error: String(e), body: "", ms: Date.now() - t0 };
  }
}

/** Visible-ish text: drop scripts, styles and tags so JSON payloads don't double count. */
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

const norm = (u) => u.replace(/\/+$/, "") || u;

async function loadState() {
  try {
    return JSON.parse(await readFile(STATE_FILE, "utf8"));
  } catch {
    return null;
  }
}

async function notify(text) {
  if (DRY) {
    console.log(`[dry-run] would send:\n${text}`);
    return;
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
      });
    } catch {
      /* the log still has it */
    }
  }
  if (process.platform === "darwin") {
    const first = text.split("\n")[0].replace(/"/g, "'");
    execFile("osascript", ["-e", `display notification "${first}" with title "WellaraMD SEO check"`], () => {});
  }
}

async function main() {
  const prev = await loadState();
  const today = new Date();

  // robots.txt
  const robots = await get(`${ORIGIN}/robots.txt`);
  if (robots.status === 0) {
    // No answer at all: check whether this machine is offline before calling the site down.
    const probe = await get("https://www.gstatic.com/generate_204");
    if (probe.status === 0) {
      console.log(`${new Date().toISOString().slice(0, 16).replace("T", " ")} skipped: no internet on this machine`);
      return;
    }
  }
  if (robots.status !== 200) problem(`robots.txt returned ${robots.status}`);
  else {
    if (/^\s*disallow:\s*\/\s*$/im.test(robots.body)) problem("robots.txt blocks the whole site (Disallow: /)");
    if (!/sitemap:\s*https:\/\/www\.wellaramd\.com\/sitemap\.xml/i.test(robots.body)) problem("robots.txt no longer points at the sitemap");
  }

  // sitemap
  const sm = await get(`${ORIGIN}/sitemap.xml`);
  if (sm.status !== 200) {
    problem(`sitemap.xml returned ${sm.status}`);
    return finish(prev, {});
  }
  const entries = [...sm.body.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({
    url: m[1].trim(),
    lastmod: (m[2] || "").trim(),
  }));
  if (!entries.length) problem("sitemap.xml has no URLs");
  if (prev?.count && entries.length < prev.count) problem(`sitemap shrank from ${prev.count} to ${entries.length} URLs`);

  // each page
  const slow = [];
  for (const { url } of entries) {
    const path = new URL(url).pathname.replace(/\/+$/, "") || "/";
    const r = await get(url);
    if (r.status !== 200) {
      problem(`${path} returned ${r.status}${r.location ? ` (redirects to ${r.location})` : ""}`);
      continue;
    }
    if (r.ms > 4000) slow.push(`${path} ${Math.round(r.ms / 100) / 10}s`);
    const html = r.body;
    if (!/<title>[^<]{5,}<\/title>/i.test(html)) problem(`${path} has no title`);
    const canon = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1];
    if (!canon) problem(`${path} has no canonical`);
    else if (norm(canon) !== norm(url)) problem(`${path} canonical points at ${canon}`);
    if (/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html)) problem(`${path} is set to noindex but is in the sitemap`);
    const og = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i)?.[1];
    if (og) {
      const img = await get(og.startsWith("http") ? og : ORIGIN + og, { method: "HEAD" });
      if (img.status !== 200) problem(`${path} share image returned ${img.status}`);
    }
    const text = visibleText(html);
    if (!BRAND_OK.has(path) && BRANDS.test(text)) problem(`${path} names a brand drug (${text.match(BRANDS)[0]}) outside the allowed FAQ pages`);
    const okHere = (BANNED_OK[path] ?? []).map(String);
    for (const re of BANNED) {
      if (re.test(text) && !okHere.includes(String(re))) problem(`${path} contains banned wording: "${text.match(re)[0]}"`);
    }
    // guide hero image
    if (path.startsWith("/resources/")) {
      const slug = path.split("/").pop();
      const hero = await get(`${ORIGIN}/guides/${slug}.webp`, { method: "HEAD" });
      if (hero.status !== 200) problem(`${path} hero photo returned ${hero.status}`);
    }
  }
  if (slow.length) notes.push(`slow pages: ${slow.join(", ")}`);

  // apex redirect
  const apex = await get("https://wellaramd.com/");
  if (![301, 307, 308].includes(apex.status) || !String(apex.location).startsWith(ORIGIN)) {
    problem(`wellaramd.com no longer redirects to www (status ${apex.status})`);
  }

  // llms.txt lists every guide
  const llms = await get(`${ORIGIN}/llms.txt`);
  if (llms.status !== 200) problem(`llms.txt returned ${llms.status}`);
  else {
    const missing = entries
      .map((e) => e.url)
      .filter((u) => new URL(u).pathname.startsWith("/resources/") && !llms.body.includes(norm(u)));
    if (missing.length) problem(`llms.txt is missing ${missing.length} guide(s): ${missing.map((u) => new URL(u).pathname).join(", ")}`);
  }

  // tracking allowlist in the local checkout
  try {
    const src = await readFile(join(REPO, "src/lib/tracked-paths.ts"), "utf8");
    const arr = src.match(/const TRACKED = \[([^\]]*)\]/)?.[1] ?? "";
    const found = arr.split(",").map((s) => s.trim()).filter(Boolean);
    const extra = found.filter((f) => !EXPECTED_TRACKED.includes(f));
    if (!found.length) problem("could not read the tracking allowlist in src/lib/tracked-paths.ts");
    else if (extra.length) problem(`ad tracking allowlist now includes ${extra.join(", ")}. Only /, /start and /faq may be tracked`);
  } catch {
    notes.push("tracking allowlist not checked (local checkout not found)");
  }

  // IndexNow for new or changed pages
  const lastmods = Object.fromEntries(entries.map((e) => [e.url, e.lastmod]));
  let pinged = [];
  if (prev?.lastmods) {
    pinged = entries.filter((e) => prev.lastmods[e.url] !== e.lastmod).map((e) => e.url);
    if (pinged.length && !DRY) {
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `${ORIGIN}/${INDEXNOW_KEY}.txt`, urlList: pinged }),
      }).catch(() => null);
      if (!res || ![200, 202].includes(res.status)) problem(`IndexNow submit failed (${res ? res.status : "network"}) for ${pinged.length} page(s)`);
    }
  } else {
    notes.push("first run: recorded the sitemap, nothing sent to IndexNow");
  }

  return finish(prev, { count: entries.length, lastmods, pinged });
}

async function finish(prev, cur) {
  const today = new Date();
  const stamp = today.toISOString().slice(0, 16).replace("T", " ");
  const weekPinged = [...(prev?.weekPinged ?? []), ...(cur.pinged ?? [])];
  const summary =
    `${stamp} pages:${cur.count ?? "?"} problems:${problems.length} indexnow:${cur.pinged?.length ?? 0}` +
    (notes.length ? ` notes: ${notes.join("; ")}` : "") +
    (problems.length ? `\n  - ${problems.join("\n  - ")}` : "");
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, "```\n" + summary + "\n```\n").catch(() => {});

  if (problems.length) {
    await notify(`WellaraMD SEO check found ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  } else if (today.getDay() === 1 || FORCE_HEARTBEAT) {
    const sent = weekPinged.length ? `, ${weekPinged.length} changed page(s) sent to Bing this week` : "";
    await notify(`WellaraMD SEO check: all ${cur.count} pages healthy${sent}.`);
  }

  if (DRY) return;
  await mkdir(STATE_DIR, { recursive: true });
  await appendFile(LOG_FILE, summary + "\n");
  if (cur.lastmods) {
    const resetWeek = today.getDay() === 1 || FORCE_HEARTBEAT;
    await writeFile(
      STATE_FILE,
      JSON.stringify({ count: cur.count, lastmods: cur.lastmods, weekPinged: resetWeek ? [] : weekPinged, lastRun: today.toISOString() }, null, 2),
    );
  }
  if (problems.length) process.exitCode = 1;
}

main().catch(async (e) => {
  problem(`the check itself crashed: ${e?.message ?? e}`);
  await finish(await loadState(), {});
});
