# best-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/BagusIndra111/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/BagusIndra111/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Statistik Indonesia — Indonesia in Numbers.** An original national statistics site for Indonesia: population, economy, prices, employment, poverty and provincial comparison, with real figures from BPS (Statistics Indonesia), the World Bank and the IMF. Plain static files — HTML, CSS and JavaScript — zero network requests, works on desktop and phone.

## Pages

- **Overview** — headline KPIs (population 283.5M, GDP $1.40T, growth 5.03%, poverty 8.47%, HDI 75.90), GDP growth and population charts, and a 2015–2024 at-a-glance table.
- **Population** — population trend, age structure, largest provinces, census milestones.
- **Economy** — GDP and growth charts with a working **US$ / Rupiah** toggle (Rp15,855 per US$, 2024 average), full 2015–2024 table.
- **Prices** — inflation 2.2%, poverty line Rp609,160/month, Gini 0.363, and what the poverty line actually buys.
- **Employment** — unemployment 4.76% (Feb 2025, lowest since 1997), informal jobs 57.8%, part-time and underemployment.
- **Poverty** — poverty rate 2021–2025 chart, HDI 2020–2025 chart, what drives the HDI.
- **Provinces** — searchable, sortable table of 16 provinces, **compare up to 3 provinces**, HDI leaders.
- **About** — methodology, full source list, and notes on vintages and definitions.

Every control does what it says: nav links, the currency toggle, province search, sortable column headers and the compare checkboxes all work. Every chart is drawn in code (pure SVG, no libraries) from the verified figures in `app/data.js`.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or open `app/index.html` directly in any browser — the site works offline, with no network requests at all.

## Sources

BPS (Statistics Indonesia), World Bank, IMF World Economic Outlook (Oct 2025), UN World Population Prospects 2024, CIA World Factbook. National HDI is the November 2025 BPS release; provincial HDI is from the latest BPS release (2026). See the About page in the site for the full list and caveats.

---

<sub>Entered on [make.fun](https://make.fun/?ref=pqve0qe3&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
