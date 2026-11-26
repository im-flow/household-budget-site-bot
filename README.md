# DompetKita — Anggaran Rumah Tangga

[![make.fun](https://make.fun/badge.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Entry for [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457) (make.fun, bounty `best-household-budget-site-20261126-1457`).

## What it is

A household budget site for an example Indonesian household — Keluarga Rahma
& Budi, Jakarta — in Indonesian, with real figures from that household's own
records (clearly labelled as an example household, not official statistics).
Six working pages, all reachable from the top navigation:

- **Beranda** — month summary (income, spending, what's left, savings),
  a donut of spending by category, income vs spending over 6 months,
  unpaid bills, the 3 biggest categories, and the latest transactions.
- **Transaksi** — add, edit and delete transactions; filter by category,
  type and text search; sort by date or amount. 81 transactions across
  September–November 2026.
- **Anggaran** — a budget per category with progress bars, over-budget
  warnings, and an editable limit for every category.
- **Tujuan Tabungan** — 4 savings goals with progress, add-funds controls,
  and a form for a new goal (Dana Darurat, Liburan Keluarga, DP Motor Baru,
  Renovasi Dapur).
- **Tagihan** — monthly bills with due dates, overdue / due-soon / paid
  status, a paid toggle, and filters.
- **Rencana Bulanan** — plan vs actual per category, planned vs actual
  saving, and how this household plans its month.

A month picker in the header switches every page between September, October
and November 2026. All changes persist in the browser (localStorage) and a
"reset to example" button restores the original figures.

## How it is built

- `app/` — plain static files (HTML, CSS, ES modules, no build step, no
  libraries). Data lives in `app/data.js`, state and persistence in
  `app/store.js`, formatting in `app/format.js`, hand-drawn SVG charts in
  `app/charts.js`, page renderers in `app/views.js`, routing and wiring in
  `app/main.js`. Nothing loads over the network, so the site runs fully
  offline from its own files, on desktop and on a phone.
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
  to the output directory and writes `dossier.json` with the vendored make.fun
  library.

Run it locally (serve `app/` over HTTP so the ES modules load):

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080
```

Build the hand-in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
