// Writes README.md from BYOAIK's open dataset. It needs nothing installed:
//   node build.mjs                  uses the live dataset
//   DATA=file.json node build.mjs   uses a local copy
// The words above and below the tables are in README.template.md.
import fs from "node:fs";

const SOURCE = process.env.DATA || "https://www.byoaik.com/data/byoaik-tools.json";
const DAY = 24 * 60 * 60 * 1000;

// Dataset category -> heading here. Two categories may share a heading. A new
// category gets a heading of its own at the end.
const HEADINGS = [
  ["Chat apps", ["AI Chat Interfaces"]],
  ["Coding assistants", ["Coding Assistants"]],
  ["Editor plugins", ["IDE Plugins"]],
  ["Desktop assistants", ["Desktop AI Assistants"]],
  ["Browser extensions", ["Browser Extensions"]],
  ["Writing", ["Writing Tools"]],
  ["Productivity", ["Productivity Tools"]],
  ["Voice and transcription", ["Voice and Transcription Tools"]],
  ["Research", ["Research Tools"]],
  ["Documents and PDFs", ["Document Analysis"]],
  ["Knowledge and memory", ["Knowledge Management"]],
  ["Images and video", ["Image Generation Tools"]],
  ["Learning", ["Education Tools"]],
  ["Marketing", ["Marketing and SEO Tools"]],
  ["App builders", ["App Builders"]],
  ["Automation", ["Automation Tools"]],
  ["Agent frameworks", ["Agent Frameworks"]],
  ["Prompts and evaluation", ["Prompt Engineering Tools"]],
  ["Developer tools and gateways", ["Developer Infrastructure"]],
  ["Self-hosted platforms", ["Self-Hosted AI Platforms", "Local AI Tools"]],
  ["Team and company tools", ["Enterprise AI Tools"]],
];

const LEFT_OUT = new Set([
  // It runs or manages models itself, so there is no provider key to bring.
  // Tools that need no key at all leave by themselves, through needs_no_key.
  "llama-swap",
  // These work through another program, which holds the key.
  "claudecode-nvim", "opencode-nvim", "wrenai", "onlook", "pptagent",
  // Its website was switched off when we looked on 18, 19 and 20 December 2026.
  "monet",
]);

const belongs = (t) =>
  !t.needs_no_key &&
  !t.archived &&
  !t.no_longer_maintained &&
  !LEFT_OUT.has(t.slug) &&
  !(t.evidence || []).some((e) => e.claim === "security_notice") &&
  (!t.last_commit || Date.now() - Date.parse(t.last_commit) < 365 * DAY);

// The tool's own site, or its repository when the address on file is a paper or a package page.
const NOT_A_SITE = /(^|\.)(github\.com|arxiv\.org|npmjs\.com|pypi\.org)$/;
const home = (t) => (t.repository && (!t.website || NOT_A_SITE.test(new URL(t.website).hostname)) ? t.repository : t.website);

// Small print under a name. Nothing there means free and open source.
const PRICE = { FREEMIUM: "paid plans", SUBSCRIPTION: "subscription", ONE_TIME_PURCHASE: "one-time price" };
// Sold with a subscription, but not needed with your own key.
const NO_PLAN_NEEDED = new Set(["claude-code"]);
const OWN_TERMS = /custom licence|source-available|functional source|\bFSL\b|polyform|sustainable use|additional conditions|lobehub community/i;
const smallPrint = (t) => [
  t.open_source || /source-available|functional source/i.test(t.license) ? (OWN_TERMS.test(t.license) ? "own licence" : "") : "closed source",
  NO_PLAN_NEEDED.has(t.slug) ? "" : PRICE[t.pricing_model] || (!t.open_source && t.pricing_model === "FREE" ? "free" : ""),
].filter(Boolean).join(", ");

// The dataset's words, shortened for a narrow column. An answer that is not
// here is shown in full. Bold: the vendor gets the key or the requests.
const KEPT = {
  "On your own device": "Your device",
  "On your own machine, in a settings file": "Settings file",
  "In your browser, on your device": "Your browser",
  "On a server you run yourself": "Your own setup",
  "On a server you run yourself, encrypted": "Your own setup, encrypted",
  "On a server you run yourself, not shown to be encrypted": "Your own setup",
  "On the vendor's servers": "**With the vendor**",
  "On the vendor's servers, encrypted": "**With the vendor**, encrypted",
  "The vendor holds it": "**With the vendor**",
};
const SENT = {
  "Straight to the AI provider": "Direct",
  "Straight to the AI provider, if you run it yourself": "Direct, if you run it yourself",
  "Through the vendor's servers first": "**Through the vendor**",
  "The vendor's own pages disagree": "Vendor's pages disagree",
};

const howWeKnow = (t) => {
  if (t.verification === "RUNTIME_VERIFIED") return "Ran it";
  if (t.verification === "SOURCE_VERIFIED") return "Read the code";
  // The field was called vendor_stated_rating until 24 December 2026.
  if (t.vendor_answers_key_questions || t.vendor_stated_rating) return "Vendor says";
  if (t.verification === "DOCS_VERIFIED") return "Its docs";
  return "Not confirmed";
};

const cell = (s) => String(s).replace(/\s+/g, " ").replace(/\|/g, "\\|").trim();
const sentence = (s) => (/[.!?]$/.test(cell(s)) ? cell(s) : `${cell(s)}.`);
const byName = (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" });
const anchor = (h) => h.toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/ /g, "-");

async function load() {
  if (!/^https?:/.test(SOURCE)) return JSON.parse(fs.readFileSync(SOURCE, "utf8"));
  const res = await fetch(SOURCE, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`the dataset answered ${res.status}`);
  return res.json();
}

const { tools } = await load();
const listed = tools.filter(belongs);
const known = new Set(HEADINGS.flatMap(([, c]) => c));
const extra = [...new Set(listed.map((t) => t.category))].filter((c) => !known.has(c)).sort().map((c) => [c, [c]]);
const sections = [...HEADINGS, ...extra]
  .map(([heading, categories]) => ({ heading, rows: listed.filter((t) => categories.includes(t.category)).sort(byName) }))
  .filter((s) => s.rows.length);

const row = (t) => {
  const note = smallPrint(t);
  return `| [${cell(t.name)}](${home(t)})${note ? `<br><sub>${note}</sub>` : ""} | ${sentence(t.description)} | ${KEPT[t.key_storage_in_words] || cell(t.key_storage_in_words)} | ${SENT[t.request_routing_in_words] || cell(t.request_routing_in_words)} | [${howWeKnow(t)}](${t.url}) |`;
};
const tables = sections.map((s) => [
  `## ${s.heading}`, "",
  "| Tool | What it does | Key kept | Requests | How we know |",
  "|---|---|---|---|---|",
  ...s.rows.map(row), "",
  "<sub>[Back to contents](#contents)</sub>",
].join("\n")).join("\n\n");
const contents = sections.map((s) => {
  const best = [...s.rows].sort((a, b) => (b.github_stars || 0) - (a.github_stars || 0)).slice(0, 3).map((t) => cell(t.name));
  return `- [${s.heading}](#${anchor(s.heading)}): ${best.join(", ")}`;
}).join("\n");

const updated = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const readme = fs.readFileSync("README.template.md", "utf8")
  .replace("{{count}}", () => String(listed.length))
  .replace("{{contents}}", () => contents)
  .replace("{{tables}}", () => tables)
  .replace("{{updated}}", () => updated);

// Checks. A broken dataset must never replace a good list.
const before = fs.existsSync("README.md") ? fs.readFileSync("README.md", "utf8") : "";
const rows = (s) => (s.match(/^\| \[/gm) || []).length;
const problems = [];
if (rows(readme) !== listed.length) problems.push(`${listed.length} tools, but ${rows(readme)} rows`);
if (rows(readme) < 200 || rows(readme) < rows(before) * 0.9) problems.push(`only ${rows(readme)} rows; there were ${rows(before)}`);
if (/undefined|\{\{|\bNaN\b/.test(readme)) problems.push("an unfilled value");
if (new Set(listed.map((t) => t.slug)).size !== listed.length) problems.push("a tool is listed twice");
for (const t of listed) {
  if (!/^https?:\/\/[^\s()]+$/.test(home(t) || "")) problems.push(`no usable link for ${t.name}`);
  for (const k of ["name", "url", "description", "key_storage_in_words", "request_routing_in_words"]) {
    if (typeof t[k] !== "string" || !t[k].trim()) problems.push(`${t.name || t.slug} has no ${k}`);
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

// The date alone is not a change.
const undated = (s) => s.replace(/Last changed on [^.]+\./, "");
if (undated(before) === undated(readme)) {
  console.log("Nothing changed.");
} else {
  fs.writeFileSync("README.md", readme);
  console.log("README.md written.");
}
