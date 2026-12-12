# QA-AGY — site-v2 audit (2026-12-12, Antigravity)
Method: Playwright + Google Chrome, 14 pages × (1440 desktop, 390 mobile) = 28 full-page shots. Before: `qa-agy/before-*.png`, after: `qa-agy/after-*.png`, raw: `qa-agy/audit-*.json`, scripts `qa-agy/audit.py`, `qa-agy/interact.py`. Nothing deleted, nothing deployed.

| # | Finding | Status |
|---|---|---|
| 1 | Console errors / failed requests, all 28 views | None found (pass) |
| 2 | Horizontal overflow, broken images, dead internal links | None (the only empty `<img>` is the Works hover-preview placeholder, filled on hover) |
| 3 | Mockups `mockup-*.jpg` present on all 5 case pages but captioned "NEW MOCKUP — 2026.12.12", alt "New mockup" | FIXED: chapter 06 — PRESENTATION, descriptive caption/alt; Moneta caption carries CONCEPT REDESIGN |
| 4 | Unsourced stats outside the facts list (DAEX 100% DATA-DERIVED / 0 DECORATIVE CHARTS, Moneta 0 HIDDEN COSTS / 100% CONCEPT REDESIGN, STARTRADER 0 LAYOUT BREAKS) | FIXED: replaced with verifiable values (chapters, year) |
| 5 | Still unsourced, not in Roy's facts: STARTRADER 7 timeframes, VT 4 layers/2 themes/3 platforms, DAEX 28 frames/5 views, Moneta 2 order types, About "10 years" | UNFIXED — needs Roy to confirm (no invention) |
| 6 | Clock ticks (index, contact) | Pass |
| 7 | Form: submit disabled until agree; empty submit shows validation message | Pass |
| 8 | Works list: 8 rows, hover preview swaps image | Pass |
| 9 | `[data-count]` counters | None on index (not present, not a bug) |
| 10 | Case pages lack explicit "Moneta = CONCEPT REDESIGN" in title/hero | Partially: role line + caption + stats; hero title not changed |
| 11 | `build_inner.py` does not contain mockup section nor these edits; rerunning it would overwrite fixes | UNFIXED — do not rerun without porting |

Not verified: pinned Service scroll behavior only checked structurally (6 panels), not scrub-tested; Roy's final review pending.
