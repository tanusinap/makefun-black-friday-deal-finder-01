# Friday Finds — Black Friday deals, checked

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/tanusinap/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/tanusinap/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Bounty: https://make.fun/bounty/black-friday-deal-finder-01

A Black Friday deal finder for Black Friday 2026. 44 real deals from Amazon, Walmart, Best Buy, Target, Disney+ and Apple, each read at its store or in a deals roundup that names the store on 27 November 2026. Every deal shows its sale price, usual price, discount, store link, when its price was checked, where it was read, and an honest verdict: new low, strong price, or routine deal.

Search and filters (category, store, discount) and sorting (best first, biggest saving, biggest %, lowest price, A to Z) all work. Each deal has its own page with the full check and a same-product comparison where another store's price was verified.

The site is plain static files under `app/` (no build step, nothing loaded over the network) and runs from any static server. `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

Serve it locally: `node dev/serve.mjs` then open http://localhost:8080 (desktop and phone sizes).
