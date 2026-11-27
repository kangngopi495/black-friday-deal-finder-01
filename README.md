# DealHound — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/kangngopi495/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/kangngopi495/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

**77 verified Black Friday and Cyber Monday deals · 8 stores · 6 categories · 7–67% off · every price checked live on 27 Nov 2026.**

DealHound is a static deal-finder site for shoppers hunting real bargains. The
builder found and price-checked every deal live on Friday 27 November 2026, in
the store's own listing or in a deals roundup that names the store. Nothing is
invented: each card shows the product, the store, a link to the store, the sale
price, the usual price, the discount (computed from the two prices), the time
the price was checked, and the source that showed the price.

## The honest twist: a verdict on every deal

Not every Black Friday sticker is a real saving, so every deal carries a
verdict with one line of evidence:

- **Real Deal** (37 deals) — a new low or a cut far below the usual price.
- **Strong Deal** (35 deals) — a big, credible cut worth acting on.
- **Routine Sale** (3 deals) — a small cut, or a discount measured off a list
  price that was raised first. The "Only genuine deals" switch hides these.

Each deal also has a deal score from 0 to 100, blending the discount with the
verdict strength, so the best genuine bargains sort first.

## Finding a deal

- Search by product name, store, or category.
- Filter by category chips, store, and minimum discount (20 / 30 / 40 / 50%).
- Toggle "Only genuine deals" to hide routine sales.
- Sort by best deal score, biggest discount, lowest price, or biggest saving.
- Open a deal's detail page for the verdict evidence and, where the same
  product was found at more than one store, a price comparison across stores
  (AirPods Pro 3, MacBook Air 13, Dyson V9).

## Stores and categories

Stores: Amazon, Best Buy, Walmart, Target, Newegg, B&H Photo, Dell, Costco.
Categories: Electronics, Home & Kitchen, Toys & Games, Beauty & Personal
Care, Fashion, Sports & Outdoors.

## Running it

The site is plain static files under `app/` with no build step and no network
request: open `app/index.html` through any static server. For local
development, `node serve.ts` serves it at http://localhost:8080.

## Entry

This repository is an entry in make.fun's
[black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01)
competition ("Build the best real Black Friday deal finder"). `main.ts`
(Node 22, standard library only) copies `app/` and `screenshots/` to the
output folder and writes `dossier.json` with the vendored make.fun library.
