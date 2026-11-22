---
retrieved: 2026-11-22
---

Provenance of the raw CDC files in this folder. They are downloaded unchanged by `scripts/fetch.mjs`, which also writes `sources.json` (URL, bytes, SHA-256, Last-Modified and CDC's `lastUpdated` for each file) on every run; on a scheduled update `sources.json` is the current record and the table below is the first snapshot.

## Source

- Publisher: US Centers for Disease Control and Prevention (CDC), National Center for Immunization and Respiratory Diseases.
- Page: https://www.cdc.gov/measles/data-research/index.html ("Updated on November 20, 2026. The data on this page reflect confirmed measles cases reported to CDC as of 12:00PM on Thursday." Headline: "As of November 19, 2026, 5,838 confirmed* measles cases were reported in the United States in 2026.")
- The JSON files are the data behind the page's charts, found through each chart's `data-config-url`. The method (MMWR week assignment, cross-checks) follows the earlier DataHub story `us-measles-2026` (snapshot of 5 November 2026).
- Fetching note: CDC's CDN returned HTTP 403 to curl with custom User-Agent strings (including `datasets-commons-wrangler`) on 22 Nov 2026; Node's default `fetch` User-Agent works, so `fetch.mjs` sends no custom header and no personal details.

## First snapshot (retrieved 2026-11-22)

All four files carry `"lastUpdated": "November 19, 2026"`.

| File | URL | Bytes | Upstream Last-Modified | SHA-256 |
|---|---|---|---|---|
| MeaslesCasesHistory.json | https://www.cdc.gov/wcms/vizdata/measles/MeaslesCasesHistory.json | 2110 | Fri, 20 Nov 2026 11:26:35 GMT | b2e077974623c3a64bc6691431287a85ed2bda212a27b84dbdc1b5ea561446ce |
| MeaslesCasesYear.json | https://www.cdc.gov/wcms/vizdata/measles/MeaslesCasesYear.json | 6018 | Fri, 20 Nov 2026 11:27:00 GMT | 0da6633c2a141365bae8e6732adad18620680296430bef02f87349c294504435 |
| MeaslesCasesWeekly.json | https://www.cdc.gov/wcms/vizdata/measles/MeaslesCasesWeekly.json | 16809 | Fri, 20 Nov 2026 11:26:44 GMT | 3e832cff629dc7d5d09decfccbad7c7e82851f7b4aa4c02941f8b78736120c72 |
| MeaslesCasesMap.json | https://www.cdc.gov/wcms/vizdata/measles/MeaslesCasesMap.json | 26450 | Fri, 20 Nov 2026 11:26:28 GMT | 18d56bc6dc1dd50b45fba8a4068de99f3db41b51c3120b9ef353c21eddedbd05 |

## Licence

US-PD: a work of the US federal government, not subject to copyright in the United States (17 U.S.C. 105).

Quoted verbatim from CDC, "Use of Agency Materials", https://www.cdc.gov/other/agencymaterials.html (read 22 Nov 2026):

> Most of the information on the CDC and ATSDR websites is not subject to copyright, is in the public domain, and may be freely used or reproduced without obtaining copyright permission. There are, however, a few exceptions. A federal government website may have a mix of public domain and copyright-protected materials. First, some resources, as well as images, on the CDC and ATSDR websites are restricted in their use because they were developed by government contractors or grantees, or have been licensed by a third party.

> The following requirements must be followed to utilize CDC’s public domain content: 1) Attribution to the agency that developed the material must be provided in your use of the materials. Such attribution should clearly state the materials were developed by CDC ATSDR and/or HHS (e.g., “Source: CDC”; “Materials developed by CDC”); 2) You must utilize a disclaimer which clearly indicates that your use of the material, including any links to the materials on the CDC, ATSDR or HHS websites, does not imply endorsement by CDC, ATSDR, HHS or the United States Government of you, your company, product, facility, service or enterprise. [...] 3) You may not change the substantive content of the materials; and 4) You must state that the material is otherwise available on the agency website for no charge.

The case files carry no copyright statement or third-party licence. The README meets the four requirements (attribution, no-endorsement disclaimer, numbers unchanged, free availability on CDC's site).

## Context source (cited, not archived)

PAHO, "PAHO urges countries to step up efforts to stop measles outbreaks and move towards elimination in the Americas", 17 November 2026, https://www.paho.org/en/news/17-11-2026-paho-urges-countries-step-efforts-stop-measles-outbreaks-and-move-towards : "endemic measles transmission was determined to have been re-established in Bolivia, Mexico, and the United States. All three countries have therefore lost their measles elimination status." PAHO content is copyrighted by PAHO; it is cited for context only and none of it is in the data.
