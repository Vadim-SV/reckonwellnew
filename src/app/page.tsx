import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Banknote, ChartColumn, Check, HandCoins, Receipt, ReceiptText, UserRound, Wallet } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CredentialsStrip } from "@/components/trust/CredentialsStrip";
import { BooksDashboard } from "@/components/illustrations/BooksDashboard";
import { FinanceWorkflow } from "@/components/illustrations/FinanceWorkflow";
import { LinkCard } from "@/components/sections/Cards";
import { FaqSection } from "@/components/sections/FaqSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { SuperStartSection } from "@/components/sections/SuperStartSection";
import { PartnerProgrammeSection } from "@/components/sections/PartnerProgrammeSection";
import { industries } from "@/content/industries";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Outsourced Finance & Accounting Services UK | Reckonwell",
  description:
    "Outsourced finance operations for UK businesses: credit control, supplier payments, bookkeeping, payroll, VAT and monthly reporting, under an agreed scope.",
  path: "/",
  absoluteTitle: true,
});

const PACKAGE_HREF = "/outsourced-finance-quote";
const QUOTE_HREF = "/get-a-quote";
const TALK_HREF = "/book";

/** The other conversion routes, for the closing section. */
const closingPaths = [
  { who: "Need something tailored", label: "Get a quote", href: QUOTE_HREF },
  { who: "New companies", label: "Super Start", href: "/startups" },
  { who: "Accountants & advisers", label: "Partner with us", href: "/partners" },
];

/** Services at a glance: one benefit-focused sentence each. Detail lives on the service pages. */
const services = [
  { icon: Receipt, name: "Bookkeeping", text: "Accurate books, reconciled every month.", href: "/bookkeeping-services" },
  { icon: HandCoins, name: "Customer Invoice Chasing", text: "Unpaid invoices followed up, so you don't have to.", href: "/services/credit-control" },
  { icon: ReceiptText, name: "Supplier Payment Preparation", text: "Bills organised and payment runs ready for your approval.", href: "/services/accounts-payable" },
  { icon: Banknote, name: "Payroll & VAT", text: "Payroll and VAT returns prepared on schedule.", href: "/payroll-services" },
  { icon: ChartColumn, name: "Management Reporting", text: "Clear monthly numbers to run the business on.", href: "/services/management-accounts" },
  { icon: Wallet, name: "Cash Flow Monitoring", text: "Spot cash pressures early, not at the last minute.", href: "/outsourced-financial-operations" },
];

const steps = [
  { title: "Choose your support", text: "Pick the tasks you want off your desk." },
  { title: "Agree the scope", text: "We confirm what we do, how often and the fee." },
  { title: "Set up the routine", text: "Access, approvals and reporting dates agreed." },
  { title: "We handle it", text: "You get updates, and the decisions that need you." },
];

const control = [
  { area: "Customer payments", we: "We send the agreed reminders.", you: "You decide on disputes and escalation." },
  { area: "Supplier payments", we: "We prepare the payment runs.", you: "You authorise and release every payment." },
  { area: "Bookkeeping", we: "We keep the records reconciled.", you: "You provide information and approvals." },
  { area: "Reporting", we: "We prepare the reports.", you: "You make the business decisions." },
];

const essentials = [
  { label: "Annual accounts & Corporation Tax", href: "/annual-accounts-ct600" },
  { label: "VAT returns", href: "/vat-returns" },
  { label: "Payroll", href: "/payroll-services" },
  { label: "Self Assessment", href: "/self-assessment" },
  { label: "Making Tax Digital", href: "/making-tax-digital" },
  { label: "R&D tax relief", href: "/r-and-d-tax-relief" },
];

const faqs = [
  {
    question: "Will you make payments from our bank account?",
    answer:
      "No. We prepare supplier payment runs for your approval. You authorise and release every payment from your own bank account, and we never hold your funds.",
  },
  {
    question: "How do you contact our customers about unpaid invoices?",
    answer:
      "In the way we agree with you: the channel, tone and frequency of reminders. Disputes and commercial decisions come back to you. We don't guarantee collection or provide legal debt recovery.",
  },
  {
    question: "Do we have to replace our current finance team?",
    answer: "No. Many clients keep their finance manager and hand us the volume work. We work alongside whoever you already have.",
  },
  {
    question: "Which software do you use?",
    answer: "Mainly Xero and QuickBooks. If you use something else, we'll advise whether to stay or move.",
  },
  {
    question: "Is there a contract?",
    answer: "No. We work on a rolling monthly basis and you can cancel at any time.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24">
        <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h1 className="rise text-5xl leading-[1.04] sm:text-6xl xl:text-7xl">
              Your business is growing.
              <br />
              <em className="text-navy">Your finance workload shouldn&apos;t.</em>
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-ink" style={{ animationDelay: "60ms" }}>
              We manage your bookkeeping, chase unpaid invoices, organise supplier payments and prepare financial reports. So you
              can focus on running your business.
            </p>
            <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "120ms" }}>
              <ButtonLink href={PACKAGE_HREF} size="lg">
                Build Your Finance Package
              </ButtonLink>
              <ButtonLink href="#how-it-works" variant="secondary" size="lg">
                See How It Works
              </ButtonLink>
            </div>
          </div>
          <div className="rise" style={{ animationDelay: "220ms" }}>
            <BooksDashboard />
          </div>
        </Container>
      </section>

      {/* Credentials, directly beneath the hero */}
      <Section tone="sand" spacing="sm" aria-label="Professional credentials">
        <Container>
          <CredentialsStrip />
        </Container>
      </Section>

      {/* Client recommendations */}
      <Testimonials />

      {/* Services at a glance */}
      <Section aria-labelledby="services-title">
        <Container>
          <Reveal className="max-w-3xl">
            <h2 id="services-title" className="text-4xl leading-tight sm:text-5xl">
              Finance operations, <em className="text-navy">taken care of.</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((o, i) => (
              <Reveal key={o.name} delay={(i % 3) * 0.06}>
                <Link
                  href={o.href}
                  className="group flex h-full flex-col rounded-panel border border-hairline bg-white/70 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/40 hover:bg-white hover:shadow-card"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-mist text-steel transition-colors group-hover:bg-navy group-hover:text-cream">
                    <o.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 flex items-start justify-between gap-3 text-2xl">
                    {o.name}
                    <ArrowRight
                      className="mt-1.5 size-4 shrink-0 text-navy/40 transition-transform group-hover:translate-x-1 group-hover:text-navy"
                      aria-hidden
                    />
                  </h3>
                  <p className="mt-3 leading-relaxed">{o.text}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <ButtonLink href={PACKAGE_HREF} size="lg">
              Choose What We Handle <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </Reveal>
        </Container>
      </Section>

      {/* Monthly operations workflow (scroll-driven) */}
      <Section tone="mist" id="how-it-works" aria-labelledby="workflow-title" className="scroll-mt-20">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="workflow-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              Your month, <em className="text-navy">handled in the background.</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed">A defined routine for the services you choose. Illustrative example.</p>
          </Reveal>
          <div className="mt-6 lg:mt-12">
            <FinanceWorkflow />
          </div>
        </Container>
      </Section>

      {/* Simple to start */}
      <Section>
        <Container>
          <Reveal className="max-w-3xl">
            <h2 className="text-4xl leading-tight sm:text-5xl">
              Simple to start. <em className="text-navy">Structured to deliver.</em>
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="h-full border-t-2 border-navy pt-6">
                  <span className="tabular font-display text-4xl text-navy">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-2xl">{s.title}</h3>
                  <p className="mt-2 leading-relaxed">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Responsibilities */}
      <Section tone="sand" aria-labelledby="control-title">
        <Container>
          <Reveal className="max-w-3xl">
            <h2 id="control-title" className="text-4xl leading-tight sm:text-5xl">
              You stay in control. <em className="text-navy">We do the agreed work.</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {control.map((r, i) => (
              <Reveal key={r.area} delay={i * 0.06} className="flex h-full flex-col rounded-panel bg-cream p-6 shadow-card">
                <h3 className="text-2xl">{r.area}</h3>
                <p className="mt-4 flex gap-2.5 leading-relaxed">
                  <Check className="mt-1 size-4 shrink-0 text-positive" aria-hidden />
                  <span>{r.we}</span>
                </p>
                <p className="mt-2 flex gap-2.5 leading-relaxed text-ink">
                  <UserRound className="mt-1 size-4 shrink-0 text-steel" aria-hidden />
                  <span>{r.you}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Your finance package */}
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <h2 className="text-4xl leading-tight sm:text-5xl">
              Your business.
              <br />
              <em className="text-navy">Your finance package.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">Pick the services you need and see your proposed scope in minutes.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={PACKAGE_HREF} size="lg">
                Build Your Finance Package
              </ButtonLink>
              <ButtonLink href={QUOTE_HREF} variant="secondary" size="lg">
                Get a Quote
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-3 rounded-panel bg-navy p-7 text-cream shadow-float sm:p-9">
              {["No need to outsource everything.", "No need to build an entire finance department."].map((t) => (
                <li key={t} className="border-b border-cream/15 pb-3 font-display text-xl leading-snug text-cream/80 sm:text-2xl">
                  {t}
                </li>
              ))}
              <li className="flex items-start gap-3 pt-2 font-display text-2xl leading-snug sm:text-3xl">
                <Check className="mt-1.5 size-6 shrink-0 text-steel-light" aria-hidden />
                Just the right support where you need it.
              </li>
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* Accounting essentials */}
      <Section tone="mist" spacing="sm" aria-labelledby="essentials-title">
        <Container>
          <Reveal>
            <h2 id="essentials-title" className="text-3xl leading-tight sm:text-4xl">
              Plus all the accounting essentials.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {essentials.map((e) => (
                <li key={e.href}>
                  <Link
                    href={e.href}
                    className="group flex min-h-12 items-center justify-between gap-3 rounded-card border border-hairline bg-white/70 px-5 py-3 text-ink transition-colors hover:border-navy/40 hover:bg-white"
                  >
                    {e.label}
                    <ArrowRight className="size-4 shrink-0 text-navy/40 transition-transform group-hover:translate-x-1 group-hover:text-navy" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      <SuperStartSection />

      <PartnerProgrammeSection />

      {/* Industries */}
      <Section>
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Industries</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-5xl">Built around how your business works.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={i * 0.05}>
                <LinkCard href={`/industries/${ind.slug}`} title={ind.name} text={ind.summary} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Founder */}
      <Section tone="sand">
        <Container size="narrow" className="text-center">
          <Reveal>
            <Eyebrow>A word from our founder</Eyebrow>
            <blockquote className="mt-8">
              <p className="font-display text-3xl leading-snug text-ink sm:text-4xl">
                &ldquo;You should make decisions with a clear picture of your finances, not wait for the year-end accounts to
                find out what happened.&rdquo;
              </p>
              <footer className="mt-6 text-muted">{site.founder}, Founder</footer>
            </blockquote>
          </Reveal>
        </Container>
      </Section>

      <FaqSection faqs={faqs} />

      {/* Closing */}
      <Section tone="navy" spacing="lg">
        <Container size="narrow" className="text-center">
          <Reveal>
            <h2 className="text-5xl leading-[1.05] sm:text-6xl">
              Grow your business.
              <br />
              <em className="text-steel-light">Not your overheads.</em>
            </h2>
            <div className="mt-10 flex justify-center">
              <ButtonLink href={PACKAGE_HREF} variant="light" size="lg" className="w-full sm:w-auto">
                Build Your Finance Package <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-cream/70">
              Prefer to talk it through?{" "}
              <Link href={TALK_HREF} className="text-cream underline underline-offset-4">
                Book a call
              </Link>
            </p>
            <nav aria-label="Other ways to get started" className="mx-auto mt-10 grid max-w-3xl gap-3 border-t border-cream/15 pt-8 text-left sm:grid-cols-3">
              {closingPaths.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="group flex min-h-11 flex-col rounded-card border border-cream/15 px-4 py-3 transition-colors hover:border-cream/50"
                >
                  <span className="text-xs uppercase tracking-[0.14em] text-cream/60">{p.who}</span>
                  <span className="mt-1 inline-flex items-center gap-1 font-medium text-cream">
                    {p.label} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              ))}
            </nav>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
