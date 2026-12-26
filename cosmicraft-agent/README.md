# Nagarik — Your RTI Agent

Turn a plain-language grievance into a ready-to-file RTI application packet.

**Live:** https://kmsasikumar.github.io/filesure-company-search/cosmicraft-agent/

## What it does

- Finds the likely public authority from a built-in dataset (24 state/central bodies, including Section 24 exempt agencies)
- Checks RTI exemption risks (Sections 8(1), 9, 24) and suggests a safer way to ask
- Drafts precise, record-based questions for a named period
- Computes deadlines: 30-day reply, first appeal, FAA decision, second appeal
- Builds a downloadable packet: RTI letter (.txt), deadlines calendar (.ics), print/PDF, filing checklist
- Drafts a first appeal under Section 19(1) if there is no reply in 30 days
- Shows a live agent trace for every tool step

## Run locally

Open `index.html` in any browser. No build step, no dependencies, no account.
Everything runs on-device; drafts are saved in browser local storage only.

## Stack

Vanilla HTML/CSS/JS, GitHub Pages. Design: indigo `#4338CA` on white,
composer left, live trace and application packet right.

## Limitations

- Authority dataset is a starter set — always verify the PIO name/address on the
  department website before filing. Nagarik never invents addresses.
- Nagarik prepares your application. You file it. This is not legal advice.
