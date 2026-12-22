# Which Seattle neighborhoods lose power most often? I made a map

Our house in Kirkland lost power for two days in the December 2026 storm — fireplace for heat, Powerwall rationing watts for the fridge. Somewhere in hour thirty of that, I started wondering: is it just us, or are some neighborhoods structurally more outage-prone than others?

So I built a map: **[Greater Seattle Power Outage Stability Map](/power)** — 1,316 census tracts across five counties, each graded Stable / Fairly stable / Fairly vulnerable / Vulnerable.

## What the data actually says

Utilities don't publish a neighborhood-level outage heat map, so this is part hard data, part model:

- **Utility-level numbers are real.** In 2025, the average PSE customer was without power about 9.7 hours; Seattle City Light's average was about 2.6 hours. Same storms, very different grids.
- **Bellevue publishes circuit-level annual reports.** In 2024, trees caused only about 20% of outage events there but 51% of total outage duration. It's not how often lines go down — it's how long the tree ones take to fix.
- **Tract-level grading is a model estimate**, not official data. It uses proxies: tree canopy density, development form (newer subdivisions tend to have underground lines, older areas overhead), line configuration, and how accessible the area is for repair crews. Single-feed places like Mercer Island and Bainbridge Island get penalized for having no backup path.

## What surprised me

Finn Hill (my neighborhood) grading "vulnerable" was not a surprise after two days in the cold. What was interesting: readers keep pointing out specific streets where lines were buried underground years ago — hyperlocal facts no dataset captures. If you know a street like that, tell me and I'll fold it in.

The map is bilingual (中文/English), searchable by neighborhood or ZIP. Grades are estimates to start a conversation, not gospel — if your street disagrees with its color, I want to hear about it.
