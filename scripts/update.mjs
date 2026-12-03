// Keeps this repository in step with the nightly check published at buildiran.now.
// Run by .github/workflows/update.yml. No dependencies, no secrets.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";

const SRC = "https://buildiran.now/data/tools.json";
const res = await fetch(SRC, { headers: { "User-Agent": "what-opens-from-iran updater (+https://buildiran.now)" } });
if (!res.ok) { console.error("source answered " + res.status); process.exit(1); }
const data = await res.json();
if (!Array.isArray(data.tools) || data.tools.length < 50) { console.error("unexpected data"); process.exit(1); }

mkdirSync("data", { recursive: true });
const prev = existsSync("data/tools.json") ? JSON.parse(readFileSync("data/tools.json", "utf8")) : null;
if (prev && prev.generatedAt === data.generatedAt) { console.log("no new check since " + prev.generatedAt); process.exit(0); }

const csv = (v) => { const s = String(v ?? ""); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const day = data.generatedAt.slice(0, 10);

// data/tools.csv: one row per service
const rows = [["slug", "name", "category", "status", "iran_ok", "iran_refused", "iran_failed", "iran_total", "checked_at", "url", "page_en", "page_fa"]];
for (const t of data.tools) {
  const i = t.iran || {};
  const p = t.pages || {};
  rows.push([t.slug, t.name, t.category, t.status, i.ok, i.refused, i.failed, i.total, t.checkedAt, t.url, p.en, p.fa]);
}
writeFileSync("data/tools.csv", rows.map((r) => r.map(csv).join(",")).join("\n") + "\n");

// data/history.csv: one row per status change, oldest first
if (!existsSync("data/history.csv")) writeFileSync("data/history.csv", "date,slug,name,from,to\n");
if (prev) {
  const before = new Map(prev.tools.map((t) => [t.slug, t.status]));
  let lines = "";
  for (const t of data.tools) {
    const b = before.get(t.slug);
    if (b && b !== t.status) lines += [day, t.slug, csv(t.name), b, t.status].join(",") + "\n";
  }
  if (lines) writeFileSync("data/history.csv", readFileSync("data/history.csv", "utf8") + lines);
}

writeFileSync("data/tools.json", JSON.stringify(data, null, 1) + "\n");

// README.md: rebuilt every night so the numbers are never stale
const n = (s) => data.tools.filter((t) => t.status === s).length;
const total = data.tools.length;
const readme = [
  "# What opens from Iran?",
  "",
  "Every night [BuildIran](https://buildiran.now) asks " + total + " developer tools, AI services and platforms the same question, from test servers inside Iran and from control servers in Europe and the US: do you answer?",
  "",
  "This repository is the result, as open data. It updates itself every night.",
  "",
  "**Last check: " + day + "**",
  "",
  "| Result | Services |",
  "|---|---|",
  "| Open from Iran | " + n("open") + " |",
  "| The provider refuses Iran | " + n("blocked") + " |",
  "| Cannot be reached from Iran | " + n("unreachable") + " |",
  "| Different results between cities | " + n("mixed") + " |",
  "| Unclear | " + n("inconclusive") + " |",
  "",
  "## Files",
  "",
  "- [data/tools.json](data/tools.json): every service with its status, the counts from the Iranian test servers and the time it was checked.",
  "- [data/tools.csv](data/tools.csv): the same, as a table.",
  "- [data/history.csv](data/history.csv): every status change since this repository started, one row each.",
  "",
  "The live copy is at https://buildiran.now/data/tools.json. Each service has its own page in English and Farsi, for example https://buildiran.now/tools/github and https://buildiran.now/fa/tools/github.",
  "",
  "## How it is measured",
  "",
  "The same request is sent to each service through check-host.net from test servers in Iranian cities and from control servers in Germany, the Netherlands, the US and France. The difference decides the status:",
  "",
  "- **open**: " + data.statuses.open,
  "- **blocked**: " + data.statuses.blocked,
  "- **unreachable**: " + data.statuses.unreachable,
  "- **mixed**: " + data.statuses.mixed,
  "- **inconclusive**: " + data.statuses.inconclusive,
  "",
  "## What it does not tell you",
  "",
  "- It measures reach only. It does not show whether a person in Iran can create an account or pay.",
  "- The test servers sit in data centres. Home and mobile connections can behave differently.",
  "- \"Unreachable\" cannot separate filtering inside Iran from a provider silently dropping the connection.",
  "",
  "## Use it",
  "",
  "The data is free to use, share and build on under [CC BY 4.0](LICENSE). Credit it as: BuildIran, https://buildiran.now.",
  "",
  "Something wrong, or a service missing? Open an issue here, or tell us at https://buildiran.now/open.",
  "",
  "## فارسی",
  "",
  "هر شب [بیلدایران](https://buildiran.now/fa) از " + total + " ابزار و سرویس دنیای تک یه سؤال می‌پرسه، هم از سرورهای تست توی ایران و هم از سرورهای کنترل توی اروپا و آمریکا: جواب می‌دی یا نه؟",
  "",
  "این مخزن نتیجه‌ی همون چکه، به شکل داده‌ی باز. هر شب خودش به‌روز می‌شه. آخرین چک: " + day + ".",
  "",
  "- از ایران باز می‌شن: " + n("open"),
  "- خودِ سرویس ایران رو راه نمی‌ده: " + n("blocked"),
  "- از ایران وصل نمی‌شن: " + n("unreachable"),
  "",
  "این چک فقط می‌گه سایت از ایران باز می‌شه یا نه. نمی‌گه می‌شه ثبت‌نام کرد یا پول داد. صفحه‌ی هر سرویس به فارسی: https://buildiran.now/fa/tools",
  "",
  "همیشه یه درِ دیگه هست.",
  "",
].join("\n");
writeFileSync("README.md", readme);
console.log("updated to " + data.generatedAt + ": " + total + " services");
