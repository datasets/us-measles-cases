# Fact-check sheet: us-measles-cases

Snapshot: CDC update of 10 December 2026 (files say `lastUpdated: December 10, 2026`), retrieved 2026-12-12. README prose rounds these (7,800; 4,500; 9,600) per the writing rules; exact values below.

## Claim (README "What stands out")

By 10 December 2026 the US had about 7,800 confirmed measles cases this year, more than the 4,500 cases of the 25 years from 2000 to 2024 put together. It is the highest yearly count since 1991, when there were about 9,600. The 2026 figure is provisional and still rising.

## Numbers

- 2026 cases (year to date): 7,828 (`data/annual-cases.csv`, CDC update of December 10, 2026)
- Sum of 2000 to 2024: 4,485
- Most recent year with at least as many cases as 2026: 1991, 9,643 (no year 1992 to 2025 reaches 7,828)
- Also in README: 2026 resident cases 7,809 across 47 jurisdictions; 19 visitor cases (7,828 minus 7,809); 255 cases in the week ending 2026-12-12; 1962: 481,530 (PACK alt text)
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
