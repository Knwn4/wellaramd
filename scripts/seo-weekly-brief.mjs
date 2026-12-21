#!/usr/bin/env node
/**
 * Monday SEO brief for www.wellaramd.com. Runs on GitHub Actions (.github/workflows/seo-weekly.yml)
 * on Monday mornings, after the daily check. In the cloud the brief goes to the run's summary page
 * and a Telegram note; run locally it writes docs/seo-weekly/brief-YYYY-MM-DD.md (docs/ is local only).
 *
 * It pulls together what can be known without a login:
 *  - site health from the daily check's log (~/.config/knwn4/seo-wellaramd/daily.log)
 *  - what shipped in the repo this week (git log)
 *  - pages changed in the last 8 days (sitemap lastmod): the Google indexing list
 *  - the next three guide ideas (docs/seo-weekly/backlog.md, "Next up")
 *  - open items (docs/seo-weekly/open-items.md) and the last scorecard row
 *  - the monthly tasks on the first Monday of the month
 * Search Console numbers are pulled live in the session itself (they need TJ's login).
 *
 * Usage:
 *   node scripts/seo-weekly-brief.mjs            write the brief and send a Telegram note
 *   node scripts/seo-weekly-brief.mjs --no-send  write the brief only
 */
import { readFile, writeFile, mkdir, appendFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);
const ORIGIN = "https://www.wellaramd.com";
const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIR = join(REPO, "docs", "seo-weekly");
const DAILY_LOG = join(process.env.SEO_STATE_DIR || join(homedir(), ".config", "knwn4", "seo-wellaramd"), "daily.log");
// On GitHub Actions the brief goes to the run summary page; docs/seo-weekly/ only exists on TJ's Mac.
const CI = Boolean(process.env.GITHUB_ACTIONS);
const RUN_URL = CI ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}` : "";
const NO_SEND = process.argv.includes("--no-send");

const now = new Date();
const localDate = (d) => d.toLocaleDateString("en-CA"); // YYYY-MM-DD in local time
const today = localDate(now);
const weekAgo = new Date(now.getTime() - 8 * 86400000);
const firstMonday = now.getDate() <= 7;

const read = (p) => readFile(p, "utf8").catch(() => "");

function section(md, heading) {
  const start = md.indexOf(`## ${heading}`);
  if (start < 0) return "";
  const rest = md.slice(start + heading.length + 3);
  const next = rest.indexOf("\n## ");
  return next < 0 ? rest : rest.slice(0, next);
}

async function health() {
  const lines = (await read(DAILY_LOG)).split("\n");
  const runs = [];
  let current = null;
  for (const line of lines) {
    const m = line.match(/^(\d{4}-\d{2}-\d{2}) \d{2}:\d{2} pages:(\S+) problems:(\d+) indexnow:(\d+)/);
    if (m) {
      // the log is in UTC; compare by day
      if (new Date(m[1]) >= new Date(localDate(weekAgo))) {
        current = { day: m[1], pages: m[2], problems: +m[3], indexnow: +m[4], details: [] };
        runs.push(current);
      } else current = null;
    } else if (current && line.trim().startsWith("- ")) current.details.push(line.trim().slice(2));
  }
  const problemDays = runs.filter((r) => r.problems > 0);
  const uniqueProblems = [...new Set(problemDays.flatMap((r) => r.details))];
  return {
    runs: runs.length,
    pages: runs.at(-1)?.pages ?? "?",
    problemDays: problemDays.length,
    uniqueProblems,
    indexnow: runs.reduce((n, r) => n + r.indexnow, 0),
  };
}

async function shipped() {
  try {
    const { stdout } = await run("git", ["-C", REPO, "log", `--since=${localDate(weekAgo)}`, "--date=short", "--pretty=%ad %h %s"]);
    return stdout.trim().split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

async function changedPages() {
  try {
    const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
      .filter((m) => new Date(m[2]) >= weekAgo)
      .sort((x, y) => new Date(y[2]) - new Date(x[2])) // newest first
      .map((m) => new URL(m[1]).pathname || "/");
  } catch {
    return null;
  }
}

async function main() {
  const [h, commits, changed, backlog, open, score] = await Promise.all([
    health(),
    shipped(),
    changedPages(),
    read(join(DIR, "backlog.md")),
    read(join(DIR, "open-items.md")),
    read(join(DIR, "scorecard.md")),
  ]);

  const nextUp = section(backlog, "Next up")
    .split("\n")
    .filter((l) => l.startsWith("- [ ]"))
    .slice(0, 3)
    .map((l) => {
      const [title, why, flag] = l.slice(6).split(" | ");
      return `- **${title.trim()}**${flag ? ` (${flag.trim()})` : ""}${why ? `: ${why.trim()}` : ""}`;
    });

  const openLines = [];
  let heading = "";
  for (const l of open.split("\n")) {
    if (l.startsWith("## ")) heading = l.slice(3).trim();
    else if (l.startsWith("- [ ]")) openLines.push(`- ${heading ? `*${heading}:* ` : ""}${l.slice(6)}`);
  }
  const localDocs = Boolean(backlog || open || score);
  const MAC_ONLY = "- Kept on TJ's Mac in `docs/seo-weekly/`. The `/wellaramd-seo-weekly` session reads it.";
  const lastScore = score.split("\n").filter((l) => l.startsWith("| ") && !l.startsWith("| Week") && !l.startsWith("|---")).at(-1) ?? "";

  const healthLine = h.runs
    ? `${h.runs} daily checks ran, ${h.problemDays ? `**${h.problemDays} found problems**` : "all clean"}. ${h.pages} pages in the sitemap. ${h.indexnow} changed page(s) sent to Bing.`
    : "**No daily checks ran this week.** Check the SEO daily check workflow on GitHub Actions.";

  const md = `# WellaraMD SEO brief, week of ${today}

Generated ${now.toLocaleString("en-US")} by \`scripts/seo-weekly-brief.mjs\`. Run the session with \`/wellaramd-seo-weekly\`.

## 1. Site health (daily check)

${healthLine}
${h.uniqueProblems.length ? h.uniqueProblems.map((p) => `- ${p}`).join("\n") : ""}

## 2. Shipped this week

${commits.length ? commits.slice(0, 15).map((c) => `- ${c}`).join("\n") + (commits.length > 15 ? `\n- ...and ${commits.length - 15} more (\`git log --since=${localDate(weekAgo)}\`)` : "") : "- Nothing committed in the last 8 days."}

## 3. Ask Google to index (changed in the last 8 days)

${changed === null ? "- Could not read the live sitemap." : changed.length ? changed.map((p) => `- \`${p}\``).join("\n") + `\n\nThat's ${changed.length} page(s). Search Console allows about 10 requests a day, so do the newest pages first.` : "- No pages changed."}

## 4. Search Console (pull live in the session)

Last scorecard row: ${lastScore || (localDocs ? "none yet" : "kept on TJ's Mac (`docs/seo-weekly/scorecard.md`)")}

- Last 28 days: impressions, clicks, average position. Add a row to \`docs/seo-weekly/scorecard.md\`.
- Queries and pages at positions 4 to 20: up to 3 title or opening tweaks, flagged to TJ before they ship.
- New queries since last week, and any page that dropped sharply.

## 5. Next guide ideas (from the backlog)

${!localDocs ? MAC_ONLY : nextUp.length ? nextUp.join("\n") : "- The backlog is empty. Add ideas to `docs/seo-weekly/backlog.md`."}

Pick 1 or 2: drafts, then the compliance pass, then TJ's OK, then build.

## 6. Open items

${!localDocs ? MAC_ONLY : openLines.length ? openLines.join("\n") : "- None."}
${firstMonday ? `
## 7. Monthly (first Monday)

- AI check: the same prompts as \`docs/WellaraMD-AI-Baseline-2026-11-29.md\` across Google AI Mode, Gemini, ChatGPT, Claude and Perplexity. Log mentions, citations and wrong facts.
- Month-over-month scorecard against the baseline.
- Re-check every guide source still returns 200.
- Client portal report for Zade (once the CRM piece is built).
` : ""}`;

  if (CI) {
    if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, md + "\n");
    console.log(md);
  } else {
    await mkdir(DIR, { recursive: true });
    const out = join(DIR, `brief-${today}.md`);
    await writeFile(out, md);
    console.log(`wrote ${out}`);
  }

  if (NO_SEND) return;
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  const text =
    `Monday SEO brief for WellaraMD is ready.\n` +
    `Health: ${h.runs ? (h.problemDays ? `${h.problemDays} day(s) with problems` : "all clean") : "no daily checks ran"}. ` +
    `To index on Google: ${changed?.length ?? "?"} page(s).${localDocs ? ` Open items: ${openLines.length}.` : ""}` +
    `${firstMonday ? " First Monday: monthly AI check and scorecard too." : ""}\n` +
    `${RUN_URL ? `Brief: ${RUN_URL}\n` : ""}Open Claude in the wellora project and run /wellaramd-seo-weekly`;
  if (token && chat) {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
    }).catch(() => {});
  }
  if (process.platform === "darwin") {
    execFile("osascript", ["-e", 'display notification "Monday SEO brief is ready" with title "WellaraMD SEO"'], () => {});
  }
}

main().catch((e) => {
  console.error(`seo-weekly-brief failed: ${e?.message ?? e}`);
  process.exitCode = 1;
});
