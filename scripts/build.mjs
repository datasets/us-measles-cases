// Build data/*.csv from the CDC files in archive/. Deterministic; no dependencies.
//   node scripts/build.mjs
//
//   data/annual-cases.csv   year, cases, provisional          (1962 to the current year)
//   data/weekly-cases.csv   week_start, week_end, mmwr_year, mmwr_week, cases, cumulative
//   data/state-cases.csv    jurisdiction, year, cases         (US residents, last three years)
//
// No smoothing, imputation or adjustment. The build fails if the CDC files stop
// agreeing with each other (annual vs 1985-on file, weekly sums vs annual totals,
// state rows vs their own per-year columns).

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = (f) => JSON.parse(readFileSync(join(ROOT, "archive", f), "utf8"));
const int = (s) => {
  const n = Number(String(s).replace(/,/g, ""));
  if (!Number.isInteger(n) || n < 0) throw new Error(`not a count: ${s}`);
  return n;
};
const csv = (rows, cols) =>
  [cols.join(","), ...rows.map((r) => cols.map((c) => {
    const v = String(r[c]);
    return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
  }).join(","))].join("\n") + "\n";
const write = (name, rows, cols) => {
  writeFileSync(join(ROOT, "data", name), csv(rows, cols));
  console.log(`data/${name}  ${rows.length} rows`);
};

// --- Annual cases ---------------------------------------------------------------
const hist = json("MeaslesCasesHistory.json");
const annual = hist.data.filter((r) => r.year).map((r) => ({ year: int(r.year), cases: int(r.cases) }));
annual.forEach((r, i) => { if (r.year !== 1962 + i) throw new Error(`annual series: expected ${1962 + i}, got ${r.year}`); });
const latestYear = annual.at(-1).year;
// CDC labels the latest two years "preliminary and subject to change".
for (const r of annual) r.provisional = r.year >= latestYear - 1;
const byYear = new Map(annual.map((r) => [r.year, r.cases]));

// Cross-check against CDC's separate 1985-on file.
for (const r of json("MeaslesCasesYear.json").data.filter((d) => d.filter === "1985-Present*" && d.year)) {
  if (int(r.cases) !== byYear.get(int(r.year))) throw new Error(`MeaslesCasesYear disagrees for ${r.year}`);
}
write("annual-cases.csv", annual, ["year", "cases", "provisional"]);

// --- Weekly cases by MMWR week of rash onset --------------------------------------
// An MMWR week runs Sunday to Saturday and belongs to the year that contains its
// Wednesday; week 1 is the first such week of the year.
const DAY = 86400000;
const t = (d) => Date.parse(`${d}T00:00:00Z`);
const weekly = [];
const totals = {};
for (const r of json("MeaslesCasesWeekly.json").data) {
  const start = t(r.week_start);
  if (t(r.week_end) - start !== 6 * DAY) throw new Error(`week ${r.week_start} is not 7 days`);
  if (new Date(start).getUTCDay() !== 0) throw new Error(`week ${r.week_start} does not start on Sunday`);
  const prev = weekly.at(-1);
  if (prev && t(prev.week_start) + 7 * DAY !== start) throw new Error(`gap before ${r.week_start}`);
  const mmwrYear = new Date(start + 3 * DAY).getUTCFullYear();
  if (!prev && new Date(start - 4 * DAY).getUTCFullYear() === mmwrYear) throw new Error("weekly series does not start at MMWR week 1");
  const week = prev && prev.mmwr_year === mmwrYear ? prev.mmwr_week + 1 : 1;
  totals[mmwrYear] = (totals[mmwrYear] ?? 0) + int(r.cases);
  weekly.push({ week_start: r.week_start, week_end: r.week_end, mmwr_year: mmwrYear, mmwr_week: week, cases: int(r.cases), cumulative: totals[mmwrYear] });
}
for (const [y, total] of Object.entries(totals)) {
  if (total !== byYear.get(Number(y))) throw new Error(`weekly sum for ${y} (${total}) differs from annual (${byYear.get(Number(y))})`);
}
write("weekly-cases.csv", weekly, ["week_start", "week_end", "mmwr_year", "mmwr_week", "cases", "cumulative"]);

// --- Cases among US residents by jurisdiction --------------------------------------
const states = [];
for (const r of json("MeaslesCasesMap.json").data) {
  const year = int(r.year);
  const cases = int(r.cases_calendar_year);
  const col = r[`cases_${year}`];
  if (col !== undefined && int(col) !== cases) throw new Error(`${r.geography} ${year}: row value disagrees with cases_${year}`);
  states.push({ jurisdiction: r.geography, year, cases });
}
states.sort((a, b) => a.jurisdiction.localeCompare(b.jurisdiction) || a.year - b.year);
const seen = new Set();
for (const s of states) {
  const k = `${s.jurisdiction}|${s.year}`;
  if (seen.has(k)) throw new Error(`duplicate ${k}`);
  seen.add(k);
}
for (const y of new Set(states.map((s) => s.year))) {
  const sum = states.filter((s) => s.year === y).reduce((a, s) => a + s.cases, 0);
  if (sum > byYear.get(y)) throw new Error(`resident cases ${y} (${sum}) exceed national total (${byYear.get(y)})`);
}
write("state-cases.csv", states, ["jurisdiction", "year", "cases"]);

console.log(`CDC lastUpdated: ${hist.lastUpdated}; latest year ${latestYear}: ${byYear.get(latestYear)} cases`);
