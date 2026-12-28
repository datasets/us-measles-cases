Confirmed measles cases in the United States, as reported by the Centers for Disease Control and Prevention (CDC). Three tables: cases per year since 1962, cases per week of rash onset since January 2022, and cases among US residents by state or jurisdiction for the latest three years. Units are counts of confirmed cases. Numbers quoted below are from CDC's update of 17 December 2026. The CSVs are refreshed weekly and the numbers below move with them; `archive/sources.json` gives the date of the current data. The latest two years are provisional, and the current year is the year to date.

Updated weekly by a scheduled job that fetches CDC's files and rebuilds the tables.

## What stands out

By 17 December 2026 the US had about 9,200 confirmed measles cases this year, twice the 4,500 cases of the 25 years from 2000 to 2024 put together. It is the highest yearly count since 1991, when there were about 9,600. The 2026 figure is provisional and still rising (exact values are in `data/annual-cases.csv`).

CDC's page now says that sustained measles spread lasting at least 12 months led the US to lose its measles elimination status in 2026. The Pan American Health Organization (PAHO) announced on 17 November 2026 that endemic transmission had been re-established in Bolivia, Mexico and the United States, so all three lost elimination status ([PAHO announcement](https://www.paho.org/en/news/17-11-2026-paho-urges-countries-step-efforts-stop-measles-outbreaks-and-move-towards)). That decision rests on one virus lineage circulating for 12 months or more, not on the case counts here.

## Stories from this data

- [Why did the United States lose its measles elimination status?](https://datahub.io/blog/us-measles-elimination-lost): The US declared measles eliminated in 2000 and lost that status in November 2026. It had about 9,200 cases by mid-December, more than in any year since 1991. But the decision turned on something other than the number of cases.

## Data

- `data/annual-cases.csv`: `year`, `cases`, `provisional`. One row per year, 1962 to the current year. Cases include international visitors diagnosed in the US. `provisional` is true for the latest two years, which CDC labels preliminary and subject to change.
- `data/weekly-cases.csv`: `week_start`, `week_end`, `mmwr_year`, `mmwr_week`, `cases`, `cumulative`. One row per MMWR week (Sunday to Saturday) of rash onset, from the week starting 2 January 2022, growing weekly. `mmwr_year` is the year containing the week's Wednesday, and `mmwr_week` and `cumulative` are derived; weekly sums equal the annual totals for every year (the build checks this).
- `data/state-cases.csv`: `jurisdiction`, `year`, `cases`. Cases among US residents by reporting jurisdiction for the last three years CDC publishes (52 jurisdictions: the 50 states, the District of Columbia, and New York City, which is counted separately from New York State). As of 17 December 2026, 9,191 resident cases were reported by 47 jurisdictions; the other 19 national cases were in international visitors.

Caveats:

- A case is a confirmed case notified to CDC by a state or local health department. Probable cases are excluded.
- The most recent weeks are incomplete: reports arrive days or weeks after rash onset, so the last week or two (for example 136 cases in the week ending 19 December 2026, a week that had not finished when the data were cut) will rise. Do not read a drop at the end of the weekly series as a slowdown. Earlier weeks can also be revised.
- Years are assigned by MMWR week of rash onset, so a rash in the last days of December can count in either year.
- The long series is of reported cases. Reporting in the 1960s was far from complete (CDC estimates 3 to 4 million infections a year before the 1963 vaccine, against 481,530 cases reported in 1962), and case definitions have changed, so early years are a floor rather than a measure of infections. Counts are not adjusted for population.
- When a new year starts, the state table moves on to the latest three years CDC publishes, and older state rows drop out.

## Source and licence

Source: CDC, [Measles Cases and Outbreaks](https://www.cdc.gov/measles/data-research/index.html). The tables are built from the JSON files behind that page's charts (`MeaslesCasesHistory.json`, `MeaslesCasesWeekly.json`, `MeaslesCasesMap.json`, with `MeaslesCasesYear.json` as a cross-check), archived unchanged in `archive/` in the GitHub repository with their checksums. `scripts/fetch.mjs` downloads them and `scripts/build.mjs` rebuilds the CSVs.

Licence: public domain in the United States as a work of the US federal government (US-PD). CDC's [Use of Agency Materials](https://www.cdc.gov/other/agencymaterials.html) page says: "Most of the information on the CDC and ATSDR websites is not subject to copyright, is in the public domain, and may be freely used or reproduced without obtaining copyright permission." CDC asks users to credit it, to say that use does not imply endorsement, not to change the substance, and to note that the material is available free on its website. So: Source: CDC. The original data are available at no charge on the CDC website linked above. The numbers are as published, reshaped into tables without changing them. This dataset and its publisher are not endorsed by CDC, HHS or the US Government.
