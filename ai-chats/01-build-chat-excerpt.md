# AI chat excerpt — FileSure Company Search build (24 Dec 2026)

This is an excerpt of the FileSure-relevant turns from my main AI chat
(Muse), exported as Markdown on 25 Dec 2026 after FileSure asked for the
chats to be added to this repository. Unrelated turns from the same chat
(other job applications, personal topics) are excluded. My own messages
below are shown in full, verbatim, including voice-transcription wording.
Assistant build reports are quoted as they were reported to me; the
step-by-step technical log is in `build-log.md` in this folder.

---

## The brief I was given (FileSure project page, read 24 Dec 2026)

Company search, due Saturday 26 Dec 2026, 11:59 PM IST:

- One page, no sign-in: search a company by name or CIN, open a profile
  showing name, CIN, status, incorporation date, company type, ROC,
  registered address and at least 2 directors.
- Real data for at least 20 real Indian companies, on-page data-source
  note, no invented companies or directors.
- Plain HTML, CSS and JavaScript only — no framework, build step, server
  or database. Must work from `file://` (double-click `index.html`) and on
  a static host.
- Keyboard-only and phone usable.
- Public GitHub repo with `index.html`, `style.css`, `script.js`, a data
  file, `README.md` (how to run, AI tools used, decisions/omissions) and
  an `ai-chats/` folder.
- AI chat share links (up to 10), each chat also saved as a file in
  `ai-chats/`.
- Video up to 10 minutes, screen + face + voice: show a search, how AI
  helped, one thing that broke and its fix, one product choice made
  alone, and explain one part of the code.
- AI tools allowed. About 3 hours of work expected.

---

## My messages and the AI's replies — build day

**Sasi (24 Dec 2026, voice):**

> Just submit it. I don't have time for it. So, what you build, just once verify with Codex or this no ones or Kiro. We have that many perks. So, continue explore it and verify it if the UI is not bad then use Stitch. And complete it.

**AI build report to me (24 Dec 2026):**

> The FileSure Company Search app was fixed to spec and deployed live at
> https://kmsasikumar.github.io/filesure-company-search/ with public repo
> https://github.com/KmSasikumar/filesure-company-search, 22 real
> companies with full profiles, plain index.html/style.css/script.js/
> data.js verified from file:// on desktop and phone sizes, keyboard
> support, README and ai-chats/build-log.md, and passing data tests.

What the AI found and fixed during that build (from `build-log.md`):

1. The first version used inline CSS and an ES-module search file, and
   profiles were missing incorporation date, ROC, registered address and
   directors. The module import broke when opened by double-click
   (`file://`).
2. Company data was verified company by company against public
   MCA-derived sources (FileSure, TheCompanyCheck, Tracxn, annual
   reports). This caught real errors: Ola Electric, PB Fintech and Nykaa
   had wrong CINs in the draft; HCLTech's registered office is New Delhi
   (not Noida) and Tech Mahindra's is Mumbai (not Pune); Zomato is now
   Eternal Limited and the Tata Motors CIN entity is now Tata Motors
   Passenger Vehicles Limited. FileSure India itself was dropped from the
   dataset because only one director could be verified from public
   sources and the brief needs at least two — Bharti Airtel, ITC and
   Larsen & Toubro took the set to 22.
3. The app was restructured to `index.html` + `style.css` + `script.js` +
   `data.js` (a global, loaded by script tag — no modules, no fetch, so
   `file://` works). Result cards became real buttons, arrow keys move
   through results, Esc closes the profile and returns focus.
4. A Node test (`test/data.test.mjs`) checks every company has all
   required fields, a well-formed CIN whose year matches the
   incorporation date, at least two directors, and that the shipped JS
   stays `file://`-safe.
5. Verified by rendering the page from `file://` in headless Chromium at
   desktop (1280px) and phone (390px) widths.

**Sasi (24 Dec 2026, after seeing the deployed UI):**

> First of all the UI is worse so use Stitch to make the UI and then why the fuck you are doing video to me you can do it now.

**Sasi (24 Dec 2026):**

> What company is this man? What the salary?

The AI told me the role terms (AI Builder Intern, ₹10,000/month,
6 months, PPO possible) and that the video had to show my own screen,
face and voice.

**Sasi (24 Dec 2026):**

> Okay then. I will give my screen recording like my face and my voice. Then you can edit it and you can make one video. Explain the things. Then you can add.

**Sasi (24 Dec 2026):**

> As I told you, I'm an outsider right now. Went for a drive. After going to the home I will do.

**AI redesign report to me (24 Dec 2026):**

> The FileSure Company Search UI was redesigned and deployed live at
> https://kmsasikumar.github.io/filesure-company-search/ (repo
> https://github.com/KmSasikumar/filesure-company-search, commit 4416fca,
> data tests passing, 22 companies unchanged, plain HTML/CSS/JS working
> from file://). The redesign was done directly rather than through
> Stitch/Gemini web. The FileSure form was still not submitted, with
> Sasi's screen+face+voice video outstanding before the 26 Dec 2026
> 11:59 PM IST deadline.

The redesign: premium purple hero, stats, glass search, initials avatars,
hover-lift cards, polished profile dialog. Spec and data unchanged.
