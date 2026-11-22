# Fact-check sheet: us-measles-cases

Snapshot: CDC update of 20 November 2026 (files say `lastUpdated: November 19, 2026`), retrieved 2026-11-22.

## Claim (README "What stands out")

In 2026 so far the US has had 5,838 confirmed measles cases, more than all 4,485 cases in the 25 years from 2000 to 2024 combined. It is the highest yearly count since 1991, when there were 9,643. The 2026 figure is provisional.

## Numbers

- 2026 cases (year to date): 5,838 (`data/annual-cases.csv`, matches CDC page headline "As of November 19, 2026, 5,838 confirmed* measles cases")
- Sum of 2000 to 2024: 4,485
- Most recent year with at least as many cases as 2026: 1991, 9,643 (no year 1992 to 2025 reaches 5,838)
- Also in README: 2026 resident cases 5,820 across 47 jurisdictions; 18 visitor cases (5,838 minus 5,820); 45 cases in the week ending 2026-11-21; 1962: 481,530 (PACK alt text)
- 2025: 2,289 (used in PACK)

## Recompute

```sh
awk -F, 'NR>1{c[$1]=$2} NR>1&&$1>=2000&&$1<=2024{s+=$2} END{print "2026:",c[2026],"sum2000-2024:",s; for(y=2025;y>=1962;y--) if(c[y]>=c[2026]){print "most since",y,c[y];break}; print "2025:",c[2025]}' data/annual-cases.csv
awk -F, 'NR>1&&$2==2026{s+=$3; if($3>0)n++} END{print "resident 2026:",s,"jurisdictions with cases:",n}' data/state-cases.csv
awk -F, '$2=="2026-11-21"' data/weekly-cases.csv
```

Expected: `2026: 5838 sum2000-2024: 4485`, `most since 1991 9643`, `2025: 2289`, `resident 2026: 5820 jurisdictions with cases: 47`, last week 45 cases.

## PAHO context

Verified on the primary source, PAHO news release of 17 Nov 2026 (URL in README and archive/PROVENANCE.md). CDC's own page also states the loss of elimination status in 2026.

## Note for a living dataset

The weekly job updates the CSVs, so these numbers will drift from the README text after the next CDC update. Check against the commit that adds this file, or re-word the README after each update.
