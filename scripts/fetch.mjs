// Download the current CDC measles case files into archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// These are the data files behind CDC's "Measles Cases and Outbreaks" page
// (https://www.cdc.gov/measles/data-research/index.html), found through each
// chart's data-config-url. CDC updates them weekly (usually Wednesday or Friday).
//
//   MeaslesCasesHistory.json  confirmed cases by year, 1962 to the current year
//   MeaslesCasesYear.json     the same from 1985 (used only as a cross-check)
//   MeaslesCasesWeekly.json   confirmed cases by week of rash onset, 2022 on
//   MeaslesCasesMap.json      cases among US residents by jurisdiction, last three years
//
// Then writes archive/sources.json (URL, bytes, sha256, Last-Modified, retrieval
// date, CDC's lastUpdated) and leaves the build to scripts/build.mjs.
// Requests carry an identified User-Agent with a project contact. CDC's CDN
// refuses Node's default "node" User-Agent (HTTP 403 from GitHub Actions since
// Nov 2026) but accepts this one; no personal details are sent.

import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const BASE = "https://www.cdc.gov/wcms/vizdata/measles";
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const FILES = ["MeaslesCasesHistory.json", "MeaslesCasesYear.json", "MeaslesCasesWeekly.json", "MeaslesCasesMap.json"];

const out = { retrieved: new Date().toISOString().slice(0, 10), files: [] };
for (const name of FILES) {
  const url = `${BASE}/${name}`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const parsed = JSON.parse(buf.toString("utf8")); // fail before writing if CDC served an error page
  if (!Array.isArray(parsed.data)) throw new Error(`${name}: no data array`);
  writeFileSync(join(ARCHIVE, name), buf);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  out.files.push({ name, url, bytes: buf.length, sha256, lastModified: res.headers.get("last-modified"), lastUpdated: parsed.lastUpdated ?? null });
  console.log(`${name}  ${buf.length} bytes  sha256 ${sha256}  lastUpdated ${parsed.lastUpdated}`);
}
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify(out, null, 2) + "\n");
