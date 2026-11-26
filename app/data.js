// Statistik Indonesia — verified figures.
// Every number below was checked against an official or primary source on
// 26 Nov 2026 and is labelled with its source on the About page.
// Sources: BPS (Statistics Indonesia), World Bank WDI, IMF WEO Oct 2025,
// UN World Population Prospects 2024, CIA World Factbook, Dukcapil 2025.

export const META = {
  country: "Indonesia",
  updated: "26 November 2026",
  currency: "IDR",
  usdRate2024: 15855, // Rp per US$, 2024 average (CIA World Factbook)
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Population, millions (UN WPP / World Bank SP.POP.TOTL)
export const POPULATION = [261.8, 264.6, 267.3, 270.0, 272.5, 274.8, 276.8, 278.8, 281.2, 283.5];
// GDP nominal, US$ billions (World Bank NY.GDP.MKTP.CD)
export const GDP_NOMINAL = [860.9, 931.9, 1015.6, 1042.3, 1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1396.3];
// Real GDP growth, % per year (World Bank NY.GDP.MKTP.KD.ZG / BPS)
export const GDP_GROWTH = [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03];
// GDP per capita, current US$ (World Bank)
export const GDP_PC = [3288, 3417, 3554, 3701, 3851, 3739, 3851, 4025, 4193, 4925];

export const HEADLINE = {
  population2024: { value: 283.5, unit: "million", label: "Population, 2024", source: "World Bank" },
  population2025: { value: 285.5, unit: "million", label: "Population, 2025 est.", source: "IMF WEO Oct 2025" },
  gdp2024: { value: 1.40, unit: "US$ trillion", label: "GDP, 2024", source: "World Bank" },
  gdpPc2024: { value: 4925, unit: "US$", label: "GDP per capita, 2024", source: "World Bank" },
  gdpPpp2024: { value: 4.66, unit: "US$ trillion", label: "GDP (PPP), 2024", source: "World Bank" },
  growth2024: { value: 5.03, unit: "%", label: "Real GDP growth, 2024", source: "BPS / World Bank" },
  inflation2024: { value: 2.2, unit: "%", label: "Inflation, 2024 avg.", source: "World Bank" },
  unemploymentFeb2025: { value: 4.76, unit: "%", label: "Unemployment, Feb 2025", source: "BPS" },
  povertyMar2025: { value: 8.47, unit: "%", label: "Poverty rate, Mar 2025", source: "BPS" },
  hdi2025: { value: 75.90, unit: "points", label: "Human Development Index, 2025", source: "BPS" },
  lifeExpectancy2025: { value: 74.47, unit: "years", label: "Life expectancy, 2025", source: "BPS" },
  giniSep2025: { value: 0.363, unit: "ratio", label: "Gini ratio, Sep 2025", source: "BPS" },
};

// Poverty rate series, % (BPS)
export const POVERTY = [
  { label: "Mar 2021", value: 10.14 },
  { label: "Mar 2024", value: 9.03 },
  { label: "Sep 2024", value: 8.57 },
  { label: "Mar 2025", value: 8.47 },
  { label: "Sep 2025", value: 8.25 },
];

// HDI series (BPS, 0-100 scale)
export const HDI = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.90 },
];

// Provinces: population 2024 (millions, BPS/Wikidata) + HDI (BPS latest release, 2026)
export const PROVINCES = [
  { name: "West Java", pop: 50.3, hdi: 76.62 },
  { name: "East Java", pop: 41.8, hdi: 76.84 },
  { name: "Central Java", pop: 37.9, hdi: 75.31 },
  { name: "North Sumatra", pop: 15.6, hdi: 77.05 },
  { name: "Banten", pop: 11.8, hdi: 77.95 },
  { name: "Jakarta", pop: 11.1, hdi: 85.88 },
  { name: "South Sulawesi", pop: 9.5, hdi: 76.66 },
  { name: "Lampung", pop: 9.4, hdi: 74.74 },
  { name: "South Sumatra", pop: 8.8, hdi: 75.28 },
  { name: "Riau", pop: 6.7, hdi: 76.81 },
  { name: "West Sumatra", pop: 5.8, hdi: 77.97 },
  { name: "Bali", pop: 4.5, hdi: 80.03 },
  { name: "East Kalimantan", pop: 3.8, hdi: 80.09 },
  { name: "Yogyakarta", pop: 3.7, hdi: 83.43 },
  { name: "Riau Islands", pop: 2.1, hdi: 81.12 },
  { name: "Highland Papua", pop: 1.4, hdi: 55.25 },
];

// HDI leaders (BPS latest release, 2026)
export const HDI_LEADERS = [
  { name: "Jakarta", hdi: 85.88 },
  { name: "Yogyakarta", hdi: 83.43 },
  { name: "Riau Islands", hdi: 81.12 },
  { name: "East Kalimantan", hdi: 80.09 },
  { name: "Bali", hdi: 80.03 },
];

export const DEMOGRAPHICS = {
  age014: 24.6, // % of population, 2024 (World Bank)
  age65plus: 7.3, // % of population, 2024 (World Bank)
  urban: 58.8, // % urban population, 2024 (World Bank)
  density: 149, // people per km2 (World Bank)
  javaShare: 55.55, // % of population on Java, 2025 (Dukcapil)
  provinces: 38,
  islands: "17,000+",
  fertility: 2.13, // 2025 Intercensal Population Survey (SUPAS)
};

export const ECONOMY_EXTRA = {
  fdi2024: 24.2, // US$ billion (World Bank)
  gdpRank: 16, // world rank by nominal GDP
  gdpPppPc2024: 16472, // US$ (World Bank)
  populationRank: 4, // world rank by population
};

export const LABOUR = {
  unemploymentAug2025: 4.85, // % (BPS)
  unemployedAug2025: 7.46, // million people (BPS)
  informalShare2025: 57.8, // % of employed (BPS)
  partTimeAug2025: 24.77, // % of employed (BPS)
};

export const POVERTY_EXTRA = {
  poorPeopleMar2025: 23.85, // million people (BPS)
  povertyLineMar2025: 609160, // Rp per capita per month (BPS)
  extremePoverty: 0.85, // % (BPS, Mar 2025)
  rural: 11.03, // % (BPS, Mar 2025)
  urban: 6.73, // % (BPS, Mar 2025)
};

export const SOURCES = [
  { name: "BPS — Statistics Indonesia", items: "Population, GDP growth, poverty, unemployment, HDI (national series to 2025; provincial HDI from the latest BPS release, 2026), Gini ratio, provincial figures" },
  { name: "World Bank — World Development Indicators", items: "Population, GDP, GDP per capita, GDP (PPP), FDI, urban share, age structure" },
  { name: "IMF — World Economic Outlook, Oct 2025", items: "2025 population and GDP estimates, inflation" },
  { name: "UN World Population Prospects 2024", items: "Population series 2015–2024" },
  { name: "CIA World Factbook", items: "2024 average exchange rate Rp15,855 per US$" },
  { name: "Dukcapil (Ministry of Home Affairs), 2025", items: "Java population share 55.55%" },
];
