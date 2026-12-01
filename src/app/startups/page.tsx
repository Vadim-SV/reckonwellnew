import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { GrowthJourney } from "@/components/illustrations/GrowthJourney";
import { ButtonLink } from "@/components/ui/Button";
import { superStartStages } from "@/components/sections/SuperStartSection";
import { ScopingSection } from "@/components/scoping/ScopingSection";
import { LinkCard } from "@/components/sections/Cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/sections/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { serviceBySlug, type Service } from "@/content/services";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Startup Accounting & Company Formation Support",
  description:
    "Starting a UK limited company? Get help with company setup, accounting, bookkeeping, invoicing and your first tax obligations.",
  path: "/startups",
});

const launchIncludes = [
  { title: "Accounting software", text: "Xero or QuickBooks set up properly for your business from day one." },
  { title: "Bank accounts connected", text: "Bank and card feeds linked, with rules for regular transactions." },
  { title: "Bookkeeping organised", text: "A simple routine for receipts, bills and records that you can keep up with." },
  { title: "Invoicing", text: "Professional invoice templates, payment terms and a way to see who owes you." },
  { title: "Your deadlines explained", text: "A plain-English calendar of the filings and payments that apply to you." },
  { title: "First records prepared", text: "Opening entries and early transactions recorded correctly." },
  { title: "Selected compliance", text: "VAT registration, payroll for first hires or Self Assessment, when you need them." },
  { title: "A path to monthly support", text: "Move onto regular bookkeeping and reporting as the business grows." },
];


/** What formation support covers — guidance, not incorporation on the client's behalf (owner to confirm). */
const formation = [
  {
    title: "Before you register",
    text: "We explain the choices you'll make when registering a UK limited company — company name, registered office, directors, shareholders and people with significant control — and how they affect your accounting and tax.",
  },
  {
    title: "Government fees are separate",
    text: "Companies House charges its own fee to register a company, paid directly to Companies House. It is not part of our professional fees, and we'll never bundle it into our price. Check the current fee on GOV.UK.",
  },
  {
    title: "Registration and identity checks",
    text: "You register the company with Companies House, and directors complete identity verification with Companies House or an authorised provider. We guide you through what's needed; we are not a filing agent or identity verification provider.",
  },
  {
    title: "From formation onwards",
    text: "Once the company exists, we set up the accounting, tell HMRC you've started trading where needed, and plan your first Corporation Tax, accounts, VAT and payroll deadlines.",
  },
];

const steps = [
  { title: "A short call", text: "Tell us about your plans, your structure and what you've set up so far." },
  { title: "A tailored launch plan", text: "We agree what's included in your launch offer and confirm the price before we start." },
  { title: "We set everything up", text: "Software, bank feeds, invoicing and your first records — done properly." },
  { title: "Support as you grow", text: "Move onto monthly support when you need it, at your own pace." },
];

const faqs = [
  {
    question: "What is the Founder's Launch Offer?",
    answer:
      "A one-off package to set up your accounting properly at the start — software, bank feeds, invoicing, deadlines and first records — tailored to what your business actually needs. We confirm the price after a short call, before any work starts.",
  },
  {
    question: "Do you register the company for me?",
    answer:
      "We provide company formation guidance and support from formation onwards. You register the company with Companies House yourself, and we explain each step and what to prepare. If you'd like us to recommend a formation route, ask on your call.",
  },
  {
    question: "How much does it cost to form a limited company?",
    answer:
      "Companies House charges a government fee to register a company, paid directly to them — check GOV.UK for the current amount. Our professional fees for accounting setup and ongoing support are separate, and we confirm them in writing before any work starts.",
  },
  {
    question: "What does an accountant do for a new limited company?",
    answer:
      "Typically: set up the bookkeeping and accounting software, explain your Corporation Tax, annual accounts, VAT and payroll responsibilities, register for the taxes you need, and keep your records up to date so filings are accurate and on time.",
  },
  {
    question: "Do you work with startups in London and across the UK?",
    answer:
      "Yes. We're based in London and work with new businesses across the UK, mostly online, using cloud accounting software.",
  },
  {
    question: "Should I be a sole trader or a limited company?",
    answer:
      "It depends on your income, plans and personal circumstances. We'll explain the practical differences in plain English. Where you need tax advice on the decision, we'll say so and work with your adviser.",
  },
  {
    question: "When are my first accounts due?",
    answer:
      "A new limited company's first accounts are usually due at Companies House 21 months after the date of incorporation. You also need to tell HMRC within three months of starting to trade. We'll give you a calendar of your own dates.",
  },
  {
    question: "Do I need to register for VAT?",
    answer:
      "You must register if your VAT-taxable turnover over the previous 12 months goes above £90,000, or you expect it to go above that in the next 30 days. Some businesses register voluntarily. We'll help you decide and handle the registration.",
  },
  {
    question: "What happens after the launch?",
    answer:
      "Nothing is automatic. When the business is ready, you can move onto regular monthly bookkeeping, VAT and reporting — and later a full outsourced finance team.",
  },
];

export default function StartupsPage() {
  const related = ["bookkeeping-services", "accounting-systems", "vat-returns", "annual-accounts-ct600"]
    .map(serviceBySlug)
    .filter((s): s is Service => Boolean(s));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Startups", href: "/startups" }]}
        eyebrow="For new businesses"
        title="Start your business with the finances in order."
        lede="Good financial habits are easiest to build at the start. We set up your accounting software, bank feeds and invoicing properly, explain your deadlines and stay with you as the business grows."
        primary={{ label: "Plan your business launch", href: "#calculator" }}
        secondary={{ label: "Book a discovery call", href: "/book" }}
        aside={
          <div className="rounded-panel bg-navy p-8 text-cream shadow-float">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-cream/60">Founder&apos;s Launch Offer</p>
            <p className="mt-4 font-display text-4xl leading-tight">Set up properly from day one.</p>
            <ul className="mt-6 space-y-3">
              {launchIncludes.slice(0, 4).map((i) => (
                <li key={i.title} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-steel-light" aria-hidden />
                  {i.title}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xs bg-cream/10 px-3 py-2 text-sm text-cream/85">
              Priced for your setup — we confirm the fee before any work starts.
            </p>
          </div>
        }
      />

      <Section tone="sand" id="launch-offer" className="scroll-mt-24">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Founder&apos;s Launch Offer</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-5xl">Startup accounting, set up properly from day one</h2>
            <p className="mt-4 text-lg">
              Choose what applies to you. We&apos;ll put together a launch plan and a fixed price before we begin.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-panel border border-hairline bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {launchIncludes.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 0.05} className="bg-sand p-7">
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 leading-relaxed">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Super Start</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-5xl">Give your business a Super Start</h2>
            <p className="mt-4 text-lg">
              From company formation support to accounting, bookkeeping and tax compliance, we&apos;ll help you build the
              right foundations for your new business — and stay with you as it grows into a group of companies.
            </p>
          </Reveal>
          <GrowthJourney stages={superStartStages} className="mt-14" />
        </Container>
      </Section>

      <Section tone="mist" aria-labelledby="formation-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
            <Reveal>
              <Eyebrow>Company formation support</Eyebrow>
              <h2 id="formation-title" className="mt-4 text-4xl sm:text-5xl">
                Setting up a new limited company
              </h2>
              <p className="mt-4 text-lg">
                Clear guidance on registering your company, and accounting for new businesses from the first day of trading.
              </p>
              <ButtonLink href="/book" variant="secondary" className="mt-8">
                Speak to an accountant
              </ButtonLink>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {formation.map((f, i) => (
                <Reveal key={f.title} delay={(i % 2) * 0.06} className="rounded-panel bg-cream p-7 shadow-card">
                  <h3 className="text-xl">{f.title}</h3>
                  <p className="mt-2 leading-relaxed">{f.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-5xl">Simple, and agreed up front</h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="h-full border-t-2 border-navy pt-6">
                  <span className="tabular font-display text-4xl text-navy">{i + 1}</span>
                  <h3 className="mt-3 text-xl">{s.title}</h3>
                  <p className="mt-2 leading-relaxed">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <ScopingSection
        tool="startup-launch"
        source="startups"
        title="Plan your business launch"
        intro="Tell us where you are and what you need. We'll summarise your launch plan and send you a tailored quote."
        formTitle="Tell us about your new business"
        formIntro="We'll email you a copy of your launch plan and get in touch to arrange a short call."
        submitLabel="Send my launch plan & get in touch"
      />

      <FaqSection faqs={faqs} title="Questions founders ask a startup accountant" />

      <Section tone="sand">
        <Container>
          <h2 className="text-3xl">Services new businesses use most</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <LinkCard key={r.slug} href={r.href} title={r.name} text={r.summary} />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand title="Start well. Grow with confidence." text="Tell us about your plans and we'll show you what a good start looks like." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Startup accounting and company formation support",
          description: "Company formation guidance, accounting setup, bookkeeping and tax compliance for new UK limited companies, with ongoing support as they grow.",
          url: `${site.url}/startups`,
          areaServed: { "@type": "Country", name: "United Kingdom" },
          provider: { "@id": `${site.url}/#organisation` },
        }}
      />
    </>
  );
}
