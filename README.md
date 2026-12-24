# Company Search — Indian companies by name or CIN

By Sasi Kumar Yadav. One page, no sign-in. Search 22 real Indian companies by
name or CIN (also city, state, industry or director), open a profile with
status, incorporation date, company type, ROC, registered address and
directors. Filter by state/type, sort by name or incorporation year, keep a
watchlist, and decode what each part of a CIN means.

## Run it

- **Simplest:** double-click `index.html`. It works straight from `file://` —
  no server, no build step, no internet needed.
- Or serve the folder with any static host (GitHub Pages, Netlify, Vercel):
  `python3 -m http.server 8000` then open http://localhost:8000

## Files

| File | What it does |
|---|---|
| `index.html` | The single page: search, filters, results, profile dialog, data-source note |
| `style.css` | All styling, phone-first responsive, visible keyboard focus |
| `script.js` | Search/filter/sort, profile dialog, watchlist, keyboard shortcuts |
| `data.js` | The 22 verified company profiles (`window.COMPANIES`) |
| `test/data.test.mjs` | Data checks: `node test/data.test.mjs` |
| `ai-chats/` | Honest log of how AI helped build this |

Plain HTML/CSS/JavaScript only — no framework, no modules, no `fetch`, so the
page behaves identically from a file and from a static host.

## Keyboard

`/` jumps to search · `↑`/`↓` move through results · `Enter` opens a profile ·
`Esc` closes it and returns focus to the card you came from.

## Data

Verified 24 December 2026 from public MCA-derived sources: FileSure,
TheCompanyCheck, Tracxn, and company filings / annual reports. Directors shown
are two or three named directors from public board listings, not the full
board. This is a small hand-checked sample, not a live MCA feed — confirm on
the MCA portal before acting on anything here. During verification three CINs
from my first draft turned out to be wrong (Ola Electric, PB Fintech, Nykaa)
and were corrected against public records; two companies had also changed
names (Zomato → Eternal, Tata Motors → Tata Motors Passenger Vehicles).

## AI tools used

Built with AI assistance (Muse) for scaffolding, data verification searches,
restructuring to plain files, accessibility/keyboard handling and tests. I
reviewed the output, chose the product decisions below, and verified the page
on desktop and phone widths. See `ai-chats/build-log.md` for the honest
step-by-step log. AI chat share links: to be added by me before submission
(up to 10).

## Decisions and what I left out

- **Plain files over a framework** — the brief asked for a page anyone can
  open; a build step would only add failure modes.
- **Data in `data.js`, not fetched JSON** — `fetch` is blocked on `file://`,
  so a script-tag data file is what makes double-click work.
- **22 hand-verified companies over a scraped dump** — every profile can be
  defended; nothing is invented.
- **Left out:** live MCA API (needs credentials/sign-in), full director
  boards, financials/charges, and user accounts — out of scope for a
  no-sign-in demo, and the profile links out to FileSure for depth.
- Watchlist uses `localStorage` with a try/catch, because some browsers block
  it on `file://`; the page still works without it.
