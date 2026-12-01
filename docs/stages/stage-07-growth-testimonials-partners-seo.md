# Stage 07 — Homepage growth, testimonials, Super Start, Partner Programme & SEO

Branch: `claude/homepage-growth-seo` (not deployed, not merged).

## What changed

**Homepage** (order now): Hero → Trust strip → Growth proposition → The support you need →
**Testimonials** → Finance operations → Monthly workflow → Your way of working → Simple to start →
Calculator → **Super Start** → **Partner Programme** → Industries → Founder → FAQs → Closing CTA.
The closing section keeps "Let's talk" as the main action and adds the other three conversion
paths: Plan your business launch (`/startups`), Become a partner (`/partners`), Get a quote
(`/instant-quote`). The hero H1 is unchanged.

- `src/components/sections/Testimonials.tsx` + `src/content/testimonials.ts` — two genuine
  Trustpilot quotes (verified 1 Dec 2026, both labelled "Invited" on Trustpilot), hidden behind
  `TESTIMONIALS_APPROVED = false`. Until approved, the section shows the heading, supporting text
  and a "Read our reviews" link to the real Trustpilot profile only. No star rating, no review
  count, no Review/AggregateRating schema. Preview of the approved state: `/design-system`
  (noindexed).
- `src/components/sections/SuperStartSection.tsx` — the four stages, scroll-driven (reuses
  `GrowthJourney`, respects reduced motion). "Plan your business launch" → `/startups#calculator`;
  "Speak to an accountant" → `/contact`.
- `src/components/sections/PartnerProgrammeSection.tsx` — navy section, three opportunity cards,
  You → Reckonwell → Your client visual, commission note (10% of net monthly fee, monthly, while the
  client remains, subject to programme terms), separation of outsourcing/white-label from
  commission, and the regulated-professional disclosure note.

**`/startups`** — Super Start stages replace the old five-stage journey; new "Company formation
support" block (guidance only; Companies House fee separate from professional fees; "we are not a
filing agent or identity verification provider"); four new FAQs. Founder's Launch Offer and the
launch-planning tool are unchanged.

**`/partners`** — nine audiences; "Refer clients, or outsource the work"; how referrals work and
what happens after an introduction; onboarding; how the commission works; how we work with the
referring professional; expanded FAQ. The "Will you approach my clients for other work?" answer no
longer promises exclusivity — it says the arrangement is agreed at the outset.

**Site-wide SEO**
- `src/lib/seo.ts` `pageMetadata()` — every page now has its own canonical, `og:url`, `og:title`,
  `og:description`, share image and Twitter card. **Bug fixed:** previously every page's `og:url`
  pointed at the homepage, and pages with their own `openGraph` lost the share image.
- `src/app/opengraph-image.tsx` / `twitter-image.tsx` — branded 1200×630 share image.
- Service-page titles tuned for search intent (see `docs/seo-keyword-map.md`). URLs unchanged.

**Not changed:** pricing, calculators, server validation, spam protection, email templates, Brevo
setup, booking rules, tracking (none added), Alteris.

## Canonical domain — report and proposal (no production behaviour changed)

Findings (1 Dec 2026):
- `reckonwellnew.vercel.app` is the Vercel *production* deployment, so `VERCEL_ENV=production`
  and `robots.txt` allows indexing there.
- Canonicals, `og:url` and the sitemap use `site.url` = `NEXT_PUBLIC_SITE_URL` or
  `https://www.reckonwell.com`. That domain still serves the **old** site (for example
  `/partners` returns 404 there), so canonicals currently point at pages that don't exist yet.
- Search engines may therefore index the vercel.app copy, or ignore its canonicals as invalid.

Proposal — owner to choose:
1. **Recommended:** keep `https://www.reckonwell.com` as the final canonical. Until cut-over, stop
   the vercel.app domain being indexed: set the Vercel project's production domain behaviour so
   `*.vercel.app` gets `noindex` (a two-line change in `robots.ts` / `layout.tsx` keyed on the
   request host or a `NEXT_PUBLIC_INDEXABLE=false` flag). At cut-over, point www.reckonwell.com at
   Vercel, redirect the apex and vercel.app to www, and submit the sitemap.
2. Alternatively, set `NEXT_PUBLIC_SITE_URL=https://reckonwellnew.vercel.app` temporarily — not
   recommended, as it builds ranking signals on a throwaway domain.

## Owner confirmations needed before publishing

1. **Company formation:** do you incorporate companies for clients (as a Companies House
   filing agent) or provide guidance only? The copy currently says guidance only and "we are not a
   filing agent or identity verification provider". Change it if you are an authorised agent / ACSP.
2. **Testimonials:** approve the two Trustpilot quotes (Krasimira Zagarova; Aleksandr Belous),
   their attribution and the "Bookkeeping and monthly reporting client" context line (my wording —
   confirm or remove). Then set `TESTIMONIALS_APPROVED = true`. Add any further approved
   testimonials to `src/content/testimonials.ts`.
3. **Partner terms:** formally approve the 10% terms and the definition of "net monthly fee"
   (excluding VAT? excluding one-off work and disbursements?); provide written programme terms.
4. **Partner open questions (not answered on the site):** client ownership/non-solicitation,
   confidentiality, exclusivity, eligibility (who qualifies, and whether regulated firms can
   receive commission), commission on one-off and year-end work, what happens if the client
   leaves and returns, and whether white-label work is delivered under the partner's brand.
5. **Onboarding statements:** confirm the onboarding description (engagement letter, identity and
   anti-money laundering checks, handover from the previous accountant).
6. **Canonical domain:** choose option 1 or 2 above.

## QA (actual results)

- `npm run check`: lint clean, typecheck clean, 69 tests passed / 3 skipped (DB), build OK.
- `npm run seo:audit`: 29 pages, 0 issues (unique titles/descriptions, one H1, canonicals, OG).
- `npm run mobile:audit`: 0 overflow issues at 320, 360, 390, 414, 768, 1024 and 1440 px.
- Internal link crawl from `/`, `/startups`, `/partners`: 28 unique links, all 200.
- One H1 on `/`, `/startups`, `/partners`.
- Screenshots: `docs/screenshots/homepage-growth/` (desktop 1440 and mobile 390).
