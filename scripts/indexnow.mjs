#!/usr/bin/env node
/**
 * Tell IndexNow search engines (Bing, Yandex, Naver, Seznam, Yep) that pages
 * changed, so they recrawl in minutes instead of days. Google does not use
 * IndexNow; use Search Console for Google.
 *
 * Run AFTER a deploy is live (the key file must be reachable on the site):
 *   node scripts/indexnow.mjs                      # every URL in the live sitemap
 *   node scripts/indexnow.mjs /about /faq          # only these paths
 *
 * The key is public by design: IndexNow verifies ownership by fetching
 * https://www.wellaramd.com/<KEY>.txt, which lives in /public.
 * Only public page URLs are sent. Never add patient, intake or portal URLs.
 */
const HOST = "www.wellaramd.com";
const KEY = "87847f51fe2a28a73aa0433eccc4086a";
const ORIGIN = `https://${HOST}`;

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((p) => new URL(p, ORIGIN).href) : await sitemapUrls();

const keyCheck = await fetch(`${ORIGIN}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`Key file not live at ${ORIGIN}/${KEY}.txt yet. Deploy first.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URLs`);
// 200 = accepted, 202 = accepted (key validation pending), 422 = URL/host mismatch, 429 = too many requests
if (![200, 202].includes(res.status)) process.exit(1);
