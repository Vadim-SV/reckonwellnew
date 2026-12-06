# Stage 08 — Homepage positioning, finance package builder and quote flow

Branch: `claude/homepage-finance-operations` (built on `claude/homepage-growth-seo`; not deployed, not merged).

Central message: **Finance operations, taken care of.** Design, fonts, colours, hero visual and
animation language are unchanged; new sections reuse existing section, card, step and button patterns.

## Homepage (new order)

1. Hero — same H1, layout and dashboard animation. New supporting copy and statement. CTAs:
   **Build Your Finance Package** → `/outsourced-finance-quote`; **See How It Works** → `#how-it-works`.
2. Trust strip (unchanged).
3. **More business. More financial work.** — two audience cards (business owners, growing
   finance teams) in the existing card style; navy line "Finance operations, taken care of."
4. **The finance work that keeps your business running. Handled.** — six operational service
   cards linking to existing pages; CTA **Choose What We Handle** → builder.
5. **Your financial operations. Working in the background.** (`#how-it-works`) — the existing
   scroll-driven monthly workflow, re-scripted to five operational steps (customer invoices
   followed up → supplier bills / payment run awaiting approval → records reconciled → report →
   "Needs your attention"). Labelled as an illustrative example; step text is plain HTML.
   Closes with "Less day-to-day administration. More time to run your business."
6. **Simple to start. Structured to deliver.** — the four steps from the brief.
7. **You stay in control. We handle the agreed work.** — four responsibility cards.
8. Testimonials (unchanged; quotes still gated until approved).
9. **Your business. Your finance package.** — replaces the embedded calculator; Build / Get a Quote.
10. **All the accounting essentials. Under one roof.** — links to existing compliance pages.
11. Super Start, Partner Programme, Industries, Founder, FAQs (two new FAQs on payments and
    customer contact), closing section with the four routes: Build Your Finance Package (main),
    Get a quote, Super Start, Partner with us (plus a small "Book a call" link).

Removed: the embedded "Outsource or hire?" calculator (still on `/outsourced-financial-operations#calculator`,
engine untouched, linked from the builder), "The support you need" and "Your way of working"
(their messages now live in the audience, responsibilities and package sections; the navy
"No need to outsource everything" list is reused in the package section).

## `/outsourced-finance-quote` — finance package builder

Five steps: Services → Customer payments → Supplier payments → Workload → Your package.
- Credit control: "Would you like us to chase unpaid customer invoices?" No/Yes; if Yes: invoice
  volume, overdue count, follow-up frequency, channel, automated vs personal. No guaranteed
  collection or legal recovery.
- Supplier payments: the four options from the brief; if helping: invoice volume, payment
  frequency, statement reconciliations (not for "keep us informed"), bank accounts. Accounting
  software is asked on the workload step. "We prepare payments; you authorise them" is stated.
- Workload: only questions for selected services (bookkeeping transactions, payroll employees,
  VAT frequency, reporting frequency, cash-flow frequency).
- Results: per service — scope, frequency, what we handle, client responsibilities, exclusions,
  and either an indicative fee or **Tailored quotation required**.
- **Request My Proposal** → `/get-a-quote?package=…` (the answers only, never personal data).

Pricing: only existing calculators, called through the pricing registry — bookkeeping £2 per
monthly transaction, payroll £4/employee (min £25), VAT £150 per return. Credit control,
supplier payments, reporting and cash flow are always "Tailored quotation required". No new prices.

## `/get-a-quote`

With a package: shows the package (with "Change my answers") and the existing enquiry form.
Without: a general quote request with links to the builder and Instant Quote. The server
re-validates the answers (`safeScope("finance-package")`) and rebuilds the summary; tampered
values are ignored. Emails and the PDF include a per-service "We handle / You / Not included"
block (additive change; other enquiries render as before). Spam protection, rate limiting,
idempotency and email delivery are the existing ones. No new tracking.

## Code

- `src/lib/scoping/finance-package.ts` — schema, defaults, scope builder, pricing, URL encoding.
- `src/lib/scoping/registry.ts` — registers `finance-package`; optional `sections` on summaries.
- `src/components/package/PackageBuilder.tsx`, `PackageSummary.tsx`.
- `src/app/outsourced-finance-quote/page.tsx`, `src/app/get-a-quote/page.tsx`.
- `src/components/illustrations/FinanceWorkflow.tsx` — same component, new steps and scene.
- `src/lib/email/templates.ts`, `src/lib/pdf/estimate-pdf.ts` — render `sections` when present.
- Footer links, sitemap entries, enquiry source label, mobile-audit page list.

## Owner approvals needed

1. **Indicative prices in the builder** — bookkeeping (£2/transaction) and VAT (£150/return) are
   the recovered rates still marked "recovered-unapproved" in `docs/pricing-rules.md`; payroll is
   the rate you set. Approve, or I'll switch those to "Tailored quotation required" too.
2. **Payment control** — the site says Reckonwell never authorises or releases payments and never
   holds client funds. Confirm this is always true (some clients ask for payment authority).
3. **Credit control scope** — phone follow-ups, automated reminders set up in the client's software,
   and "we don't provide legal debt recovery". Confirm.
4. **Cash Flow Monitoring** — offered as a service but has no page of its own; the homepage card
   links to `/outsourced-financial-operations`. Confirm the service and whether it needs a page.
5. **Responsibilities wording** in the builder results (what we handle / you / not included) —
   these are illustrative defaults; confirm they match your engagement letter.
6. **Homepage meta description** updated to the finance-operations positioning (title unchanged).
7. Carried over from Stage 07: testimonials approval, formation wording, partner terms, canonical domain.

## QA (actual results)

- `npm run check`: lint clean, typecheck clean, 78 tests passed / 3 skipped (DB), build OK.
  New tests: package pricing equals the existing calculators (incl. payroll minimum); unpriced
  services never show a price; supplier/credit-control responsibilities and exclusions; URL
  round-trip and tamper rejection; server validation; PDF generation; enquiry API end-to-end
  with a package (2 emails, PDF attached).
- `npm run seo:audit`: 31 pages, 0 issues (one H1, unique titles/descriptions, canonicals, OG).
- `npm run mobile:audit` (now including the two new pages): 0 overflow issues at 320–1440 px;
  every builder step checked at 320 px.
- Browser run (Playwright, production build): hero and section CTAs go to the right pages;
  `#how-it-works` scrolls; no calculator on the homepage; key service text is in the HTML;
  credit-control and supplier questions appear only when relevant; results show indicative £390
  (bookkeeping £300 + payroll £40 + VAT £50) plus "Tailored quotation required"; selections
  arrive on `/get-a-quote`; the form submits and the server validates it (locally there is no
  email provider, so the existing "couldn't send" fallback appears — expected); tampered
  package ignored; outsource-or-hire calculator still on its page; no console errors.
- Screenshots: `docs/screenshots/finance-operations/` (`before-*` baseline, `after-*`, builder steps).
