# Cosmicraft Submission — Nagarik RTI Agent

**Title:** Nagarik — Your RTI Agent
**Theme fit:** Intelligent agents beyond chatbots. Nagarik takes a citizen's
plain-language grievance and does the work: finds the right public authority,
checks exemptions, drafts record-based questions, computes legal deadlines,
and exports a ready-to-file packet — with a visible trace of every tool step.

**Live:** https://kmsasikumar.github.io/filesure-company-search/cosmicraft-agent/
**Code:** https://github.com/KmSasikumar/filesure-company-search/tree/main/cosmicraft-agent

**What it does**
- Authority lookup over 24 state/central bodies with confidence scoring
- Exemption check (Sections 8(1), 9, 24) with safer-rewrite suggestions
- 5 precise questions per application, each asking for a named record
- Deadline engine: 30-day reply, first appeal, FAA, second appeal + .ics export
- Packet download (.txt), print/PDF, filing checklist, first-appeal draft
- Vague input gets a clarifying question — no invented authority, ever

**Stack:** Vanilla HTML/CSS/JS, zero dependencies, GitHub Pages. Solo build.
Design system: indigo #4338CA, white surfaces, composer left, live trace +
packet right.

**Demo script (60s):** Open live link → school drinking-water example is
prefilled → Generate RTI draft → watch trace (District Education Office,
high confidence) → show packet, deadlines, checklist → Download packet +
Add deadlines (.ics). Then tap "Intelligence Bureau file" → Section 24 flag
with safer rewrite. Then "my road is bad" → clarifying question, no guessing.
