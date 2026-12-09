# Stage 09 — Simplify homepage messaging

Branch: `claude/homepage-simplify` (built on `claude/homepage-finance-operations`; not deployed, not merged).

Goal: the 10-second rule. A new visitor sees what Reckonwell does, its credentials, and genuine
client recommendations, and knows how to start. Fonts, colours, global CSS, animations,
illustrations and layout patterns are unchanged (`globals.css`, `layout.tsx`,
`components/illustrations`, `components/motion` have no diff).

## Changes

| Area | Before | After |
| --- | --- | --- |
| Hero | Two paragraphs | One sentence from the brief; same H1, layout, dashboard, CTAs |
| Beneath hero | 7-logo "Certified & partnering with" strip | Compact credentials strip (5 items, label + logo/icon) |
| Testimonials | Hidden (approval switch off), mid-page | Two genuine Trustpilot quotes with names, dates and source links, directly after credentials |
| Story section | "More business. More financial work." + audience cards | Removed (the hero sentence now does this job) |
| Services | Six cards, name + headline + sentence | Six cards with short names and one benefit sentence |
| Workflow | Long intro, note and closing line | One-line intro; animation unchanged (still labelled illustrative) |
| Steps / control | Longer sentences | One short line each |
| Accounting essentials | Heading + paragraph + 8 links | Heading + 6 links |
| Super Start / Partner (homepage only) | Full copy | Short stage lines, 1-sentence card texts, one-sentence commission note. `/startups` and `/partners` keep the full copy. |
| FAQs | 7 | 5 |

Homepage visible text: about 1,570 → 1,030 words. Page height: desktop 13,736 → 11,546 px;
mobile 21,321 → 17,415 px. No service page was changed, so detailed service and SEO copy remains there.
The quote builder, `/get-a-quote`, contact forms, pricing logic and the outsource-or-hire calculator
(on `/outsourced-financial-operations`) are unchanged. No calculator or long form on the homepage.

## Credentials — owner to confirm (src/content/credentials.ts)

Shown because the owner's brief lists them; each can be hidden with `show: false`.
1. **IAB Practice Licence** — confirm the licence is current (and the practice number if you want it shown).
2. **HMRC-registered tax agent** — the accurate term (HMRC registers agents; it doesn't "authorise"
   them). HMRC's logo is not used: HMRC doesn't allow agents to use its branding.
3. **AML supervised** — the supervisor is not named. The old site's badge says "HMRC AML
   supervised", but IAB Practice Licence holders are normally supervised by the IAB. Confirm which
   body supervises Reckonwell and we'll name it.
4. **Xero certified advisor** and **QuickBooks ProAdvisor** — based on the badges on the live site;
   confirm both certifications are current.
The ICO registration, Revolut and Tide logos are no longer on the homepage (the old logo row is
still available as a component).

## Testimonials

`TESTIMONIALS_APPROVED` is now `true` because the brief asks for genuine testimonials with names and
sources. They are the two real Trustpilot reviews (checked 1 Dec 2026), quoted exactly, with name,
month and a link to each review. Trustpilot labels them "Invited", so the site doesn't call them
"verified". The made-up context line ("Bookkeeping and monthly reporting client") was removed.
No ratings, review counts or review structured data.

## QA (actual results)

- `npm run check`: lint, typecheck, 78 tests passed / 3 skipped, build OK.
- `npm run seo:audit`: 31 pages, 0 issues. `npm run mobile:audit`: 0 issues at 320–1440 px.
- Browser run (35 checks): CTAs, `#how-it-works`, builder questions, results, proposal hand-off to
  `/get-a-quote`, form validation, old calculator still on its page; no console errors.
- Screenshots: `docs/screenshots/simplify/` (`before-*`, `after-*`, first screen and credentials/testimonials at desktop and mobile).
