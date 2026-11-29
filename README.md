# NusaStat — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/parhanxd/nusantara-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/parhanxd/nusantara-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Entry for make.fun's "Make the best national statistics site" bounty
(best-national-statistics-site-20261126-0539).

NusaStat is a working national statistics site for Indonesia: population,
economy, employment, education, health and all 38 provinces, with real
figures from BPS, the World Bank, Dukcapil, Kemenkeu and APJII — every
figure with its source and year. It runs offline in a web browser on a
desktop and on a phone, from its own static files: no network request, no
build step, no framework.

## Pages

- **Beranda** — headline indicators for a chosen year (2019–2024), population
  and growth charts, latest releases.
- **Penduduk** — population 2019–2024, growth, age structure, distribution
  by island.
- **Ekonomi** — GDP, growth, sector shares, inflation, GDP per capita.
- **Ketenagakerjaan** — open unemployment 2019–2025, poverty 2019–2024,
  workers by sector, formal vs informal.
- **Pendidikan & Kesehatan** — life expectancy, years of schooling,
  internet use.
- **Provinsi** — all 38 provinces: searchable, filterable by island,
  sortable table, plus a top-10 chart.
- **Metodologi** — every source, rounding notes, and what NusaStat is.

Every control works: the year picker re-renders the headline figures, the
province search filters live, the island filter narrows the table, and
clicking a column header sorts it.

## Run locally

```sh
node serve.ts
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from
the kit).

## Layout

- `app/index.html` — the page shell (nav lives in `main.js`)
- `app/style.css` — the whole design (system fonts only)
- `app/data.js` — every figure, with sources
- `app/charts.js` — hand-drawn SVG charts (bars, lines, donuts)
- `app/views.js` — one function per page
- `app/main.js` — hash router + controls
- `screenshots/` — 4 real renders of the site (desktop + phone)
- `main.ts`, `serve.ts`, `LICENSE` (MIT)

## Sources

Badan Pusat Statistik (BPS), Bank Dunia, Ditjen Dukcapil Kemendagri,
Kementerian Keuangan, APJII. Full list on the Methodology page.
NusaStat is independent and not affiliated with BPS or any agency.
