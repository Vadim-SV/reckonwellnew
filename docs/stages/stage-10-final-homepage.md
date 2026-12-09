# Stage 10 — Final homepage optimisation

Branch: `claude/homepage-final` (from `claude/homepage-simplify`). Not deployed.

Goal: a first-time visitor understands within 10 seconds what we do, who we help,
why we're qualified, why clients recommend us, and how to start. Copy and structure
only: no changes to fonts, colours, branding, the hero visual, animations, button
styles or the design system (`globals.css`, `layout.tsx`, `components/ui`,
`components/illustrations`, `components/motion` are untouched).

## Homepage structure (15 sections → 8)

| # | Section | Notes |
|---|---------|-------|
| 1 | Hero | H1 unchanged; new supporting sentence (exact brief copy); CTAs **Build Your Finance Package** → `/outsourced-finance-quote`, **Book a Call** → `/book` |
| 2 | Credentials + client reviews | One trust block: credentials strip, then "What our clients say." |
| 3 | Services | Six cards with the brief's names and copy, each linking to its page; payment-authorisation line; one line of links to compliance pages |
| 4 | How it works (`#how-it-works`) | "Finance operations, taken care of." Four stages, then the existing animated `FinanceWorkflow` |
| 5 | Build Your Finance Package | Existing CTA block (builder + Get a Quote) |
| 6 | Super Start | "Starting a business? Give it a Super Start." · Explore Super Start → `/startups`; GrowthJourney animation kept |
| 7 | Partner Programme | "Let's grow together." · Become a Partner → `/partners`; flow visual and 10% commission note kept |
| 8 | Final CTA | Build Your Finance Package + Book a Call; "Get a quote" link |

Consolidated or moved off the homepage (content still lives elsewhere):

- "Simple to start" steps → merged into How it works (four new stages).
- "You stay in control" cards → one line under the services ("you authorise and release every payment"); full detail on `/services/accounts-payable` and `/outsourced-financial-operations`.
- Accounting essentials grid → one "Also available" line of links; VAT and payroll covered by the Payroll & VAT card. All pages remain in the footer.
- Industries grid → footer "Industries" column and `/industries/*` pages.
- Founder quote, homepage FAQ (and its FAQPage schema) → removed from the homepage. The FAQ answers (payments, credit control, contracts, software) are covered on the service pages.
- Partner opportunity cards → `/partners`.

Measured on a production build (full-page screenshots, reduced motion):

| | Before | After |
|---|---|---|
| Desktop height (1440) | 11,506px | 8,453px |
| Mobile height (390) | 17,359px | 12,367px |
| Words in `<main>` | ~1,030 | ~680 |

Screenshots: `docs/screenshots/final/before-*` and `after-*`.

## Credentials (`src/content/credentials.ts`)

Shown: IAB Fellow & Practice Licence (IAB logo) · HMRC-registered tax agent (icon) ·
AML supervised (icon) · Xero certified (logo) · QuickBooks certified (logo) ·
Professional indemnity insured (icon, new).

- **"HMRC-registered", not "HMRC-authorised".** HMRC registers agents (Agent Services
  Account), and clients authorise them. "HMRC-authorised" reads as if HMRC approved or
  endorsed the firm, which the brief asks us to avoid. HMRC's logo is never used. A test
  (`src/content/content.test.ts`) fails if "HMRC-authorised/approved/endorsed" or an HMRC
  logo is added.
- Xero and QuickBooks logos identify the certification held; no wording suggests they
  endorse Reckonwell.
- AML: the supervisory body is not named until confirmed.
- Every item has `show: true/false`; set false to hide anything not confirmed.

## Reviews (`src/content/testimonials.ts`)

Google reviews are the primary source, added by hand (no API, widget or paid service).

- **Status:** no Google Business Profile for Reckonwell could be found on 9 December 2026
  (web searches for the business name, Google Maps and directory listings). So
  `GOOGLE_PROFILE_URL = null` and `googleReviews = []`. Nothing from Google is published.
- **Until then** the two genuine Trustpilot reviews stay (Krasimira Zagarova, Aleksandr
  Belous, July 2024, each linked to the original) with a "Read our reviews" link. These
  are labelled "Invited" by Trustpilot and are never called "verified".
- **Switching to Google** is automatic once the owner fills in `GOOGLE_PROFILE_URL` and
  at least one approved review in `googleReviews` (name, month/year, exact quote, direct
  "Share review" link). The block then shows "Review on Google" per card and "See our
  reviews on Google", and the Trustpilot links disappear. Steps are in the file header.
- No star ratings, review counts, `Review` or `AggregateRating` structured data. Tests
  check every review has a name, date and https link, and that Google reviews only show
  with a profile URL.

## SEO

- Title unchanged: "Outsourced Finance & Accounting Services UK | Reckonwell".
- New description (155 chars): "Outsourced finance operations and accounting services for
  growing UK businesses: bookkeeping, credit control, accounts payable, payroll, VAT and
  reporting."
- Target terms used naturally: eyebrow "Outsourced finance operations"; "Outsourced
  accounting services for growing businesses"; service cards link to bookkeeping, credit
  control, accounts payable and management accounts pages with matching anchor text.
- One H1; H2s follow the 8 sections. Canonical, sitemap and robots unchanged.
  SEO audit: 31 pages, 0 issues.

## Unchanged

Package builder, quote form, pricing logic (bookkeeping £2/transaction, payroll £4/employee
min £25, VAT £150/return), conditional questions, enquiry submission, `/startups`,
`/partners` and all service pages.

## QA

- `npm run check` (lint, TypeScript, 83 tests passing / 3 skipped, build): pass.
- SEO audit: 0 issues. Mobile audit at 320/360/390/414/768/1024/1440: 0 issues (a 4px
  overflow at 320px in the new six-item credentials strip was fixed by tightening its
  small-screen gaps).
- Browser checks: hero CTAs, `#how-it-works`, Explore Super Start, Become a Partner, Get a
  Quote, review links, two genuine reviews, no review schema, builder and quote flows.

## Owner approvals needed

1. Google Business Profile: create or verify it, then send the profile review link and the
   reviews you approve for the site.
2. Confirm each credential is current: IAB **Fellow** status and Practice Licence; AML
   supervisory body and reference; Xero and QuickBooks certifications; Professional
   Indemnity Insurance in force.
3. Accept "HMRC-registered tax agent" wording (instead of "HMRC-authorised").
4. Confirm the Trustpilot reviews stay until Google reviews are approved.
5. Approve removing industries, founder quote and FAQ from the homepage.
