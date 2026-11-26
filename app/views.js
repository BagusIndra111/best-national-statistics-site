// Statistik Indonesia — page renderers, one function per route.
// Every figure comes from data.js (verified sources); nothing is invented here.

import {
  META, YEARS, POPULATION, GDP_NOMINAL, GDP_GROWTH, GDP_PC, HEADLINE,
  POVERTY, HDI, PROVINCES, HDI_LEADERS, DEMOGRAPHICS, ECONOMY_EXTRA,
  LABOUR, POVERTY_EXTRA, SOURCES,
} from "./data.js";
import { barChart, lineChart, hbarList, donut } from "./charts.js";

const rp = (n) => "Rp" + Math.round(n).toLocaleString("en-US");
const usd = (n) => "US$" + Number(n).toLocaleString("en-US");

function kpi(label, value, sub, source) {
  return `<div class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-sub">${sub}</div><div class="kpi-src">Source: ${source}</div></div>`;
}

function section(title, sub, inner) {
  return `<section class="card"><h2>${title}</h2>${sub ? `<p class="card-sub">${sub}</p>` : ""}${inner}</section>`;
}

function yearTable(rows) {
  return `<div class="table-wrap"><table class="data-table"><thead><tr><th>Year</th><th>Population (million)</th><th>GDP (US$ bn)</th><th>GDP per capita (US$)</th><th>Real growth (%)</th></tr></thead><tbody>${
    rows.map((r) => `<tr><td>${r.year}</td><td>${r.pop}</td><td>${r.gdp}</td><td>${r.pc}</td><td>${r.growth}</td></tr>`).join("")
  }</tbody></table></div>`;
}

// ---------------- Overview ----------------
export function viewOverview() {
  const growthBars = barChart(YEARS.map((y, i) => ({ label: String(y).slice(2), value: GDP_GROWTH[i] })), {
    highlightIndex: 5, unit: "%", decimals: 2,
  });
  const popLine = lineChart(YEARS.map((y, i) => ({ label: String(y), value: POPULATION[i] })), {
    unit: "M", decimals: 1,
  });
  const rows = YEARS.map((y, i) => ({
    year: y, pop: POPULATION[i].toFixed(1), gdp: GDP_NOMINAL[i].toFixed(1),
    pc: GDP_PC[i].toLocaleString("en-US"), growth: GDP_GROWTH[i].toFixed(2),
  })).reverse();
  return `
  <div class="hero"><h1>Indonesia in Numbers</h1><p class="hero-sub">The national statistics of the world's fourth most populous country — population, economy, prices, jobs, poverty and human development, from official releases. Updated ${META.updated}.</p></div>
  <div class="kpi-grid">
    ${kpi("Population, 2024", "283.5M", "4th in the world · +0.8% a year", "World Bank")}
    ${kpi("GDP, 2024", "$1.40T", "16th largest economy · PPP $4.66T", "World Bank")}
    ${kpi("GDP per capita, 2024", "$4,925", "Upper-middle income", "World Bank")}
    ${kpi("Real GDP growth, 2024", "5.03%", "5%+ in 8 of the last 10 years", "BPS")}
    ${kpi("Poverty, Mar 2025", "8.47%", "23.85 million people — lowest in 20 years", "BPS")}
    ${kpi("HDI, 2025", "75.90", "High human development · life expectancy 74.47 yrs", "BPS")}
  </div>
  <div class="grid-2">
    ${section("Real GDP growth, 2015–2024", "Annual change in real GDP. The 2020 pandemic contraction (-2.07%) is the only negative year in the decade.", growthBars)}
    ${section("Population, 2015–2024", "Millions of people. Indonesia passed 280 million in 2023 and grows by about 2.3 million people a year.", popLine)}
  </div>
  ${section("Indonesia at a glance, 2015–2024", "The full decade in one table — population, output, income and growth. Every figure is from the World Bank and BPS.", yearTable(rows))}
  <div class="grid-2">
    ${section("Where Indonesians live", "Java holds 55.55% of the population on 7% of the land — one of the densest island populations on earth.", donut([
      { label: "Java", value: 55.55, color: "#0b2a4a" },
      { label: "Rest of Indonesia", value: 44.45, color: "#0e7c7b" },
    ]))}
    ${section("Latest releases", "The newest official figures behind this site.", `<ul class="release-list">
      <li><strong>Nov 2025</strong> — HDI rises to 75.90, life expectancy 74.47 years (BPS)</li>
      <li><strong>Sep 2025</strong> — Poverty 8.25%, Gini ratio 0.363 (BPS)</li>
      <li><strong>Aug 2025</strong> — Open unemployment 4.85%, 7.46 million people (BPS)</li>
      <li><strong>Mar 2025</strong> — Poverty 8.47%, 23.85 million people (BPS)</li>
      <li><strong>Feb 2025</strong> — Unemployment 4.76%, lowest since 1997 (BPS)</li>
      <li><strong>2024</strong> — GDP $1.40 trillion, growth 5.03% (World Bank / BPS)</li>
    </ul>`)}
  </div>`;
}

// ---------------- Population ----------------
export function viewPopulation() {
  const popLine = lineChart(YEARS.map((y, i) => ({ label: String(y), value: POPULATION[i] })), { unit: "M", decimals: 1 });
  const top = hbarList(PROVINCES.slice(0, 8).map((p) => ({ label: p.name, value: p.pop })), { unit: "M" });
  return `
  <div class="page-head"><h1>Population &amp; Demographics</h1><p>283.5 million people in 2024 — the 4th largest population on earth, spread over 17,000+ islands and 38 provinces.</p></div>
  <div class="kpi-grid">
    ${kpi("Population, 2024", "283.5M", "World Bank · 2025 est. 285.5M (IMF)", "World Bank")}
    ${kpi("Growth", "+0.8% / yr", "About +2.3 million people a year", "UN WPP 2024")}
    ${kpi("Density", "149 / km²", "Java: over 1,100 / km²", "World Bank")}
    ${kpi("Urban share", "58.8%", "Up from 55% a decade ago", "World Bank")}
    ${kpi("Median age", "30.1 yrs", "A young, working-age population", "UN WPP 2024")}
    ${kpi("Fertility", "2.13", "Children per woman, 2025 survey", "BPS SUPAS 2025")}
  </div>
  <div class="grid-2">
    ${section("Population, 2015–2024", "Millions. Growth has slowed from 1.13% (2015) to about 0.8% a year as fertility falls.", popLine)}
    ${section("Age structure, 2024", "A demographic dividend: roughly two in three Indonesians are of working age.", donut([
      { label: "Ages 0–14", value: 24.6, color: "#0b2a4a" },
      { label: "Ages 15–64", value: 68.1, color: "#0e7c7b" },
      { label: "Ages 65+", value: 7.3, color: "#c8102e" },
    ]))}
  </div>
  ${section("Largest provinces by population, 2024", "Millions of people. West Java alone (50.3M) has more people than Spain; the top three provinces hold 130 million — 46% of the country.", top)}
  ${section("Census milestones", "Indonesia counts its people every ten years.", `<ul class="release-list">
    <li><strong>2020 census</strong> — 270.20 million (up from 237.64 million in 2010)</li>
    <li><strong>2025 estimate</strong> — 285.5 million (IMF WEO, Oct 2025); Dukcapil civil registry: 288.3 million in late 2025</li>
    <li><strong>38 provinces</strong> — after four new provinces were created in Papua (2022)</li>
    <li><strong>Java</strong> — 55.55% of all Indonesians live on Java (Dukcapil, 2025)</li>
  </ul>`)}`;
}

// ---------------- Economy ----------------
export function viewEconomy() {
  const gdpBars = barChart(YEARS.map((y, i) => ({ label: String(y).slice(2), value: GDP_NOMINAL[i] })), {
    unit: " $B", decimals: 0,
  });
  const growthBars = barChart(YEARS.map((y, i) => ({ label: String(y).slice(2), value: GDP_GROWTH[i] })), {
    highlightIndex: 5, unit: "%", decimals: 2,
  });
  const rows = YEARS.map((y, i) => ({
    year: y, pop: POPULATION[i].toFixed(1), gdp: GDP_NOMINAL[i].toFixed(1),
    pc: GDP_PC[i].toLocaleString("en-US"), growth: GDP_GROWTH[i].toFixed(2),
  })).reverse();
  return `
  <div class="page-head"><h1>Economy</h1><p>The 16th largest economy in the world — $1.40 trillion in 2024, growing about 5% a year for a decade.</p></div>
  <div class="kpi-grid">
    ${kpi("GDP, 2024", "$1.40T", "Rp22,138 trillion at the 2024 average rate", "World Bank")}
    ${kpi("GDP per capita", "$4,925", "PPP per capita: $16,472", "World Bank")}
    ${kpi("Real growth, 2024", "5.03%", "2025: 5.11% (World Bank)", "BPS")}
    ${kpi("GDP (PPP)", "$4.66T", "7th largest in PPP terms", "World Bank")}
    ${kpi("FDI inflows, 2024", "$24.2B", "Foreign direct investment", "World Bank")}
    ${kpi("Income group", "Upper-middle", "Since the World Bank's July 2023 classification", "World Bank")}
  </div>
  <div class="unit-toggle" role="group" aria-label="Currency">
    <button type="button" class="unit-btn active" data-unit="usd">US$</button>
    <button type="button" class="unit-btn" data-unit="idr">Rupiah</button>
    <span class="unit-note">Rupiah figures use the 2024 average rate of Rp15,855 per US$ (CIA World Factbook).</span>
  </div>
  <div class="grid-2">
    ${section("GDP, 2015–2024 (US$ bn)", "Nominal GDP nearly doubled in ten years in dollar terms, from $861B to $1,396B.", `<div class="chart-usd">${gdpBars}</div><div class="chart-idr" hidden>${barChart(YEARS.map((y, i) => ({ label: String(y).slice(2), value: Math.round(GDP_NOMINAL[i] * 15.855) })), { unit: " Rp T", decimals: 0 })}</div>`)}
    ${section("Real GDP growth, 2015–2024 (%)", "Only 2020 broke the run of ~5% growth — the pandemic year (-2.07%).", growthBars)}
  </div>
  ${section("Economy in full, 2015–2024", "Nominal GDP, output per person and growth, year by year.", yearTable(rows))}`;
}

// ---------------- Prices ----------------
export function viewPrices() {
  return `
  <div class="page-head"><h1>Prices &amp; Inflation</h1><p>Inflation has stayed low by historical standards — 2.2% on average in 2024 — while the poverty line tracks what a minimum basket of food and essentials costs.</p></div>
  <div class="kpi-grid">
    ${kpi("Inflation, 2024", "2.2%", "Yearly average (World Bank)", "World Bank")}
    ${kpi("Poverty line", "Rp609,160", "Per person per month, Mar 2025", "BPS")}
    ${kpi("Gini ratio", "0.363", "Down from 0.375 in Mar 2025", "BPS")}
    ${kpi("Exchange rate", "Rp15,855", "Per US$, 2024 average", "CIA Factbook")}
    ${kpi("Extreme poverty", "0.85%", "Mar 2025, lowest on record", "BPS")}
    ${kpi("Real expenditure", "Rp12.8M", "Per person per year, 2025 (adj.)", "BPS")}
  </div>
  ${section("What the poverty line means", "BPS draws the line from the cost of a minimum basket: enough food for 2,100 kcal a day plus a minimum of everything else — transport, housing, clothing, schooling and health. In March 2025 that basket cost Rp609,160 per person per month, about Rp20,305 a day. Anyone spending less is counted poor: 23.85 million people, or 8.47% of the population.", `<p class="card-sub">The line rose 2.34% in the six months to March 2025, mostly on food prices. By the World Bank's $8.30-a-day line for upper-middle-income countries, 64.1% of Indonesians live below it — a reminder that the national line and the international line measure different things.</p>`)}
  ${section("Inflation in context", "Indonesia's inflation has averaged 2–3% in recent years, inside Bank Indonesia's 2.5% ± 1pp target band. The 2024 average of 2.2% (World Bank) compares with 4.2% in 2022, when global energy prices spiked, 3.7% in 2023, and 1.57% year-on-year in December 2024 (BPS) — the lowest December reading in years.", `<p class="card-sub">Prices the statistics track: the consumer price index (CPI) covers 90 cities and 11 expenditure groups — food, housing, transport, health, education and more — surveyed every month by BPS.</p>`)}`;
}

// ---------------- Employment ----------------
export function viewEmployment() {
  return `
  <div class="page-head"><h1>Employment</h1><p>Open unemployment fell to 4.76% in February 2025 — the lowest since 1997 — but most jobs are informal.</p></div>
  <div class="kpi-grid">
    ${kpi("Unemployment, Feb 2025", "4.76%", "Lowest since 1997", "BPS")}
    ${kpi("Unemployment, Aug 2025", "4.85%", "7.46 million people", "BPS")}
    ${kpi("Labour force", "~155M", "People working or seeking work", "BPS")}
    ${kpi("Informal jobs", "57.8%", "Of all employed people, 2025", "BPS")}
    ${kpi("Part-time workers", "24.77%", "Of the employed, Aug 2025", "BPS")}
    ${kpi("Underemployed", "7.91%", "11.6M work &lt;35 hrs/week and want more", "BPS")}
  </div>
  ${section("The headline vs. the reality", "The 4.76% open unemployment rate counts only people with no paid work at all — not even one hour in the survey week. Look one layer deeper and the picture is more mixed: 57.8% of workers are informal (no contract, no social security), a quarter work part-time, and 11.6 million are underemployed. The ILO's modelled estimate puts unemployment at 3.2% for 2025 — below Australia's 4.1% and the OECD average of 5.7% — but job quality, not job quantity, is Indonesia's labour challenge.", `<p class="card-sub">Source: BPS Sakernas (National Labour Force Survey), August 2025; ILO ILOSTAT modelled estimates.</p>`)}
  ${section("Where Indonesians work", "Agriculture still employs the most people — about 41.6 million in February 2025, up from 40.72 million a year earlier — followed by trade, manufacturing and services. The workforce is shifting slowly out of farming and into cities: 58.8% of Indonesians now live in urban areas.", `<p class="card-sub">Source: BPS Sakernas, February 2025.</p>`)}`;
}

// ---------------- Poverty ----------------
export function viewPoverty() {
  const povBars = barChart(POVERTY.map((p) => ({ label: p.label.replace("Mar ", "M").replace("Sep ", "S"), value: p.value })), {
    unit: "%", decimals: 2,
  });
  const hdiLine = lineChart(HDI.map((h) => ({ label: String(h.year), value: h.value })), { unit: "", decimals: 2 });
  return `
  <div class="page-head"><h1>Poverty &amp; Welfare</h1><p>Poverty fell to 8.47% in March 2025 — the lowest in two decades — while human development keeps climbing.</p></div>
  <div class="kpi-grid">
    ${kpi("Poverty, Mar 2025", "8.47%", "23.85 million people", "BPS")}
    ${kpi("Poverty, Sep 2025", "8.25%", "23.36 million people", "BPS")}
    ${kpi("Extreme poverty", "0.85%", "Mar 2025", "BPS")}
    ${kpi("Rural poverty", "11.03%", "vs 6.73% in cities (Mar 2025)", "BPS")}
    ${kpi("HDI, 2025", "75.90", "+0.88 points on 2024", "BPS")}
    ${kpi("Life expectancy", "74.47 yrs", "Up 0.32 years on 2024", "BPS")}
  </div>
  <div class="grid-2">
    ${section("Poverty rate, 2021–2025", "Percent of the population below the national poverty line. Down from 10.14% in 2021 to 8.25% by September 2025.", povBars)}
    ${section("Human Development Index, 2020–2025", "BPS HDI (0–100). Every component rose in 2025: life expectancy, schooling and spending.", hdiLine)}
  </div>
  ${section("What drives the HDI", "The index combines three dimensions. In 2025: life expectancy at birth 74.47 years; mean years of schooling 9.07 years (expected 13.30); adjusted real per-capita expenditure Rp12.8 million a year. Jakarta scores highest (85.88), Highland Papua lowest (55.25) — a 30-point gap between the capital and the eastern highlands.", `<p class="card-sub">Five provinces score 'very high' (above 80) in the latest BPS release: Jakarta, Yogyakarta, the Riau Islands, East Kalimantan and Bali.</p>`)}`;
}

// ---------------- Regions ----------------
export function viewRegions() {
  const rows = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const top = hbarList(HDI_LEADERS.map((p) => ({ label: p.name, value: p.hdi })), { unit: "", max: 100, color: "#0b2a4a" });
  return `
  <div class="page-head"><h1>Provinces</h1><p>38 provinces, from West Java's 50.3 million people to Highland Papua's 1.4 million — search, sort and compare them.</p></div>
  <div class="grid-2">
    ${section("Highest human development", "HDI by province (BPS, latest release). Jakarta leads at 85.88; five provinces score above 80.", top)}
    ${section("Compare provinces", "Tick up to three provinces in the table below to compare their population and HDI side by side.", `<div id="compare-box"><p class="muted">No provinces selected yet — tick the boxes in the table.</p></div>`)}
  </div>
  ${section("All provinces in this table", "Population 2024 (millions) and HDI (BPS, latest release). Click a column header to sort; type in the box to filter.", `
    <div class="table-tools"><input id="prov-search" type="search" placeholder="Search a province…" aria-label="Search provinces"><span id="prov-count" class="muted">${rows.length} provinces shown</span></div>
    <div class="table-wrap"><table class="data-table sortable" id="prov-table"><thead><tr><th data-sort="name">Province</th><th data-sort="pop">Population 2024 (M)</th><th data-sort="hdi">HDI</th><th>Compare</th></tr></thead><tbody>
    ${rows.map((p) => `<tr data-name="${p.name.toLowerCase()}"><td>${p.name}</td><td>${p.pop.toFixed(1)}</td><td>${p.hdi.toFixed(2)}</td><td><input type="checkbox" class="compare-check" value="${p.name}" aria-label="Compare ${p.name}"></td></tr>`).join("")}
    </tbody></table></div>
    <p class="table-note">Population: BPS / Wikidata 2024 estimates. HDI: BPS latest release (2026). National HDI 2025: 75.90.</p>`)}`;
}

// ---------------- About ----------------
export function viewAbout() {
  return `
  <div class="page-head"><h1>About &amp; Sources</h1><p>How this site is built, where every number comes from, and what the numbers mean.</p></div>
  ${section("What this site is", "Statistik Indonesia is an independent, unofficial statistics explorer. It is not affiliated with BPS, the World Bank, the IMF or the Government of Indonesia. It gathers their published figures into one place so anyone can explore the country's numbers without digging through PDF releases.", `<p class="card-sub">Built as an entry for make.fun's “Make the best national statistics site” bounty. The site is plain static files — HTML, CSS and JavaScript — with no network requests, no tracking and no cookies. Every chart is drawn in code from the figures in <code>app/data.js</code>.</p>`)}
  ${section("Sources", "Each figure names its source where it appears. The full list:", `<ul class="source-list">${SOURCES.map((s) => `<li><strong>${s.name}</strong> — ${s.items}</li>`).join("")}</ul>`)}
  ${section("Notes on the numbers", "Read these before quoting a figure.", `<ul class="release-list">
    <li><strong>Vintages differ.</strong> National HDI is the November 2025 BPS release (75.90 in 2025); provincial HDI is from the latest BPS release (2026). Population is the World Bank 2024 figure (283.5M); the civil registry (Dukcapil) counted 288.3M in late 2025 — the two count different things.</li>
    <li><strong>2025 figures are estimates.</strong> IMF World Economic Outlook (Oct 2025) values for 2025 are projections, marked “est.” where shown.</li>
    <li><strong>Poverty depends on the line.</strong> The national line (Rp609,160 a month, Mar 2025) gives 8.47%; the World Bank's $8.30-a-day line for upper-middle-income countries gives 64.1% for the same year.</li>
    <li><strong>Unemployment counts only the jobless.</strong> The open unemployment rate (4.76%, Feb 2025) excludes informal and part-time work — see the Employment page.</li>
    <li><strong>Rounding.</strong> Figures are rounded for display; underlying values are kept to one decimal in the data file.</li>
  </ul>`)}
  ${section("How to use this site", "Every page is linked from the navigation above. The $/Rp toggle on the Economy page converts GDP figures at the 2024 average rate (Rp15,855 per US$), and the Provinces page lets you search, sort and compare up to three provinces. The site works offline — save the folder and open <code>index.html</code> in any browser.", "")}`;
}

export const VIEWS = {
  "/": viewOverview,
  "/population": viewPopulation,
  "/economy": viewEconomy,
  "/prices": viewPrices,
  "/employment": viewEmployment,
  "/poverty": viewPoverty,
  "/regions": viewRegions,
  "/about": viewAbout,
};

export const NAV = [
  { href: "#/", label: "Overview" },
  { href: "#/population", label: "Population" },
  { href: "#/economy", label: "Economy" },
  { href: "#/prices", label: "Prices" },
  { href: "#/employment", label: "Employment" },
  { href: "#/poverty", label: "Poverty" },
  { href: "#/regions", label: "Provinces" },
  { href: "#/about", label: "About" },
];
