# AI build log — Company Search (honest summary)

This is a written summary of how AI was used, exported from the build
conversation. It is not a verbatim transcript. AI chat share links (up to 10)
are to be added by Sasi before submission if he wants them included.

## What happened, in order

1. First version was built with AI help as a single page with inline CSS and
   an ES-module search file, a watchlist, CIN decoder and CSV export. It
   looked complete but failed the brief in three ways: it was not plain
   separate HTML/CSS/JS files, the module import broke when opened by
   double-click (`file://`), and profiles were missing incorporation date,
   ROC, registered address and directors.
2. AI audited that build against the brief and listed the gaps instead of
   declaring it done.
3. Company data was then verified company by company against public
   MCA-derived sources (FileSure, TheCompanyCheck, Tracxn, annual reports).
   This caught real errors: Ola Electric, PB Fintech and Nykaa had wrong
   CINs in the draft; HCLTech's registered office is New Delhi (not Noida)
   and Tech Mahindra's is Mumbai (not Pune); Zomato is now Eternal Limited
   and the Tata Motors CIN entity is now Tata Motors Passenger Vehicles
   Limited. FileSure India itself was dropped from the dataset because only
   one director could be verified from public sources and the brief needs
   at least two — Bharti Airtel, ITC and Larsen & Toubro took the set to 22.
4. The app was restructured to `index.html` + `style.css` + `script.js` +
   `data.js` (a global, loaded by script tag — no modules, no fetch, so
   `file://` works). Result cards became real buttons, arrow keys move
   through results, Esc closes the profile and returns focus.
5. A Node test (`test/data.test.mjs`) checks every company has all required
   fields, a well-formed CIN whose year matches the incorporation date, at
   least two directors, and that the shipped JS stays `file://`-safe.
6. Verified by rendering the page from `file://` in headless Chromium at
   desktop (1280px) and phone (390px) widths — screenshots in the repo root.

## What AI did vs what Sasi decided

AI: scaffolding, verification searches, restructure, keyboard/accessibility
handling, tests, deployment mechanics.
Sasi: the product choices (plain files, verified sample over scraped dump,
what to leave out), final review, and the submission video in his own words.
