import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  ChartColumn,
  Check,
  HandCoins,
  Receipt,
  ReceiptText,
  TrendingUp,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { TrustStrip } from "@/components/trust/TrustStrip";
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

/** The four conversion routes, for the closing section. */
const closingPaths = [
  { who: "Companies needing tailored support", label: "Get a quote", href: QUOTE_HREF },
  { who: "New companies", label: "Super Start", href: "/startups" },
  { who: "Professional introducers", label: "Partner with us", href: "/partners" },
];

const audiences = [
  {
    icon: UserRound,
    eyebrow: "For business owners",
    title: "Your time is better spent running the business.",
    text: "Stop letting invoices, payments and routine financial administration compete with your most important responsibilities.",
  },
  {
    icon: Users,
    eyebrow: "For growing finance teams",
    title: "More capacity. Without unnecessary overhead.",
    text: "Get additional accounting and finance operations support without automatically expanding your permanent team.",
  },
];

const operations = [
  {
    icon: HandCoins,
    name: "Customer Payments & Credit Control",
    title: "Stop spending your time chasing unpaid invoices.",
    text: "We can monitor outstanding invoices, follow up with customers and help you stay on top of overdue payments.",
    href: "/services/credit-control",
  },
  {
    icon: ReceiptText,
    name: "Supplier Bills & Payment Management",
    title: "Know what's due. Stay ahead of supplier payments.",
    text: "We can organise supplier bills, monitor due dates and prepare payment schedules for your approval.",
    href: "/services/accounts-payable",
  },
  {
    icon: Receipt,
    name: "Bookkeeping & Reconciliations",
    title: "Keep your financial records under control.",
    text: "Routine transactions, reconciliations and accounting records maintained through an agreed process.",
    href: "/bookkeeping-services",
  },
  {
    icon: Banknote,
    name: "Payroll & VAT",
    title: "Stay on top of recurring obligations.",
    text: "Structured payroll and VAT support that keeps agreed responsibilities organised.",
    href: "/payroll-services",
  },
  {
    icon: ChartColumn,
    name: "Monthly Management Reporting",
    title: "Know how your business is performing.",
    text: "Receive financial information that helps you understand performance, costs and profitability.",
    href: "/services/management-accounts",
  },
  {
    icon: Wallet,
    name: "Cash Flow Monitoring",
    title: "Understand what's coming next.",
    text: "Keep visibility over expected receipts, upcoming commitments and potential cash pressures.",
    href: "/outsourced-financial-operations",
  },
];

const steps = [
  { title: "Choose your support", text: "Select the financial tasks you'd like us to handle." },
  { title: "Agree the responsibilities", text: "We review your requirements and confirm the scope, service frequency and fees." },
  { title: "Establish the process", text: "We agree how information is shared, how approvals work and when reporting takes place." },
  { title: "Let us handle the routine", text: "We carry out the agreed work, keep you informed and highlight matters that require your decision." },
];

const responsibilities = [
  {
    area: "Customer payments",
    we: "We issue reminders and carry out the agreed follow-ups.",
    you: "You make the commercial decisions, handle disputed claims and decide when to escalate.",
  },
  {
    area: "Supplier payments",
    we: "We process bills and prepare payment schedules or runs.",
    you: "You authorise and release every payment.",
  },
  {
    area: "Accounting",
    we: "We handle the agreed recordkeeping and reconciliation work.",
    you: "You provide the information and approvals we need.",
  },
  {
    area: "Management reporting",
    we: "We prepare the agreed reports.",
    you: "You and your management team make the business decisions.",
  },
];

const essentials = [
  { label: "Annual accounts & Corporation Tax", href: "/annual-accounts-ct600" },
  { label: "VAT returns", href: "/vat-returns" },
  { label: "Payroll", href: "/payroll-services" },
  { label: "Bookkeeping", href: "/bookkeeping-services" },
  { label: "Self Assessment", href: "/self-assessment" },
  { label: "Making Tax Digital", href: "/making-tax-digital" },
  { label: "R&D tax relief", href: "/r-and-d-tax-relief" },
  { label: "Accounting systems", href: "/services/accounting-systems" },
];

const faqs = [
  {
    question: "Will you make payments from our bank account?",
    answer:
      "No. We prepare supplier payment schedules or runs for your approval. You authorise and release every payment from your own bank account, and we never hold your funds.",
  },
  {
    question: "How do you contact our customers about unpaid invoices?",
    answer:
      "In the way we agree with you: the channel, tone and frequency of reminders and follow-ups. Disputes and commercial decisions come back to you. We don't guarantee collection or provide legal debt recovery.",
  },
  {
    question: "Do we have to replace our current finance team?",
    answer:
      "No. Most of our clients keep their finance manager or finance director and hand us the volume work. Others ask us to look after all of it. We work alongside whoever you already have.",
  },
  {
    question: "How long does it take to hand over?",
    answer:
      "Usually two to three weeks. We arrange access to your accounting software and bank feeds, review where the books are today and handle the switch from your previous bookkeeper or accountant.",
  },
  {
    question: "Which software do you use?",
    answer:
      "We work mainly in Xero and QuickBooks. If you use something else, we'll advise whether to stay or move, and can set up and train your team.",
  },
  {
    question: "Is there a contract?",
    answer: "No. We work on a rolling monthly basis and you can cancel at any time.",
  },
  {
    question: "Who will we actually deal with?",
    answer:
      "A named contact who knows your business. You can reach us by email or phone, and you won't be passed around a call centre.",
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
            <p className="rise mt-7 max-w-xl text-lg font-medium text-ink" style={{ animationDelay: "60ms" }}>
              From chasing customer payments and preparing supplier payment runs to bookkeeping and monthly reporting, we handle
              the recurring financial work behind your business.
            </p>
            <p className="rise mt-4 max-w-xl text-lg leading-relaxed" style={{ animationDelay: "120ms" }}>
              Choose what you&apos;d like us to take care of. We&apos;ll agree the scope, establish a routine and keep you informed.
            </p>
            <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "180ms" }}>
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

      <Section tone="sand" spacing="sm" aria-label="Certifications and partners">
        <Container>
          <TrustStrip />
        </Container>
      </Section>

      {/* More business. More financial work. */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-4xl leading-tight sm:text-5xl">
                More business.
                <br />
                <em className="text-navy">More financial work.</em>
              </h2>
            </Reveal>
            <ul className="mt-10 flex flex-wrap gap-3" aria-label="What growth brings">
              {["More customers.", "More invoices.", "More suppliers."].map((t, i) => (
                <Reveal key={t} delay={i * 0.1}>
                  <li className="flex items-center gap-2.5 rounded-full border border-hairline bg-white/70 py-2.5 pr-5 pl-3 font-display text-xl text-ink shadow-card sm:text-2xl">
                    <span className="flex size-8 items-center justify-center rounded-full bg-mist text-steel">
                      <TrendingUp className="size-4" aria-hidden />
                    </span>
                    {t}
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed">
                Growth brings more customers, more invoices, more suppliers and more responsibilities. Before long, financial
                administration can become a job of its own.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col justify-center gap-4">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={0.1 + i * 0.1}>
                <div className="flex gap-4 rounded-panel border border-hairline bg-white/70 p-6 shadow-card">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sand text-navy">
                    <a.icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <Eyebrow>{a.eyebrow}</Eyebrow>
                    <h3 className="mt-2 text-2xl leading-snug">{a.title}</h3>
                    <p className="mt-2 leading-relaxed">{a.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <p className="mt-4 rounded-panel bg-navy px-6 py-5 font-display text-2xl leading-snug text-cream sm:text-3xl">
                Finance operations, taken care of.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Operational services */}
      <Section tone="sand" aria-labelledby="operations-title">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow>Outsourced finance operations</Eyebrow>
            <h2 id="operations-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              The finance work that keeps your business running. <em className="text-navy">Handled.</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              From everyday transactions to customer collections and supplier payment preparation, Reckonwell helps manage the
              financial processes your business depends on.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {operations.map((o, i) => (
              <Reveal key={o.name} delay={(i % 3) * 0.06}>
                <Link
                  href={o.href}
                  className="group flex h-full flex-col rounded-panel border border-hairline bg-white/70 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/40 hover:bg-white hover:shadow-card"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-mist text-steel transition-colors group-hover:bg-navy group-hover:text-cream">
                    <o.icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-5 flex items-start justify-between gap-3 text-xs font-medium uppercase tracking-[0.16em] text-muted">
                    {o.name}
                    <ArrowRight
                      className="size-4 shrink-0 text-navy/40 transition-transform group-hover:translate-x-1 group-hover:text-navy"
                      aria-hidden
                    />
                  </p>
                  <h3 className="mt-3 text-2xl leading-snug">{o.title}</h3>
                  <p className="mt-3 leading-relaxed">{o.text}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={PACKAGE_HREF} size="lg">
              Choose What We Handle <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <Link href="/services" className="inline-flex min-h-11 items-center px-2 text-sm text-steel underline-offset-4 hover:underline">
              Or explore all our services
            </Link>
          </Reveal>
        </Container>
      </Section>

      {/* Monthly operations workflow (scroll-driven) */}
      <Section tone="mist" id="how-it-works" aria-labelledby="workflow-title" className="scroll-mt-20">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>How it works, every month</Eyebrow>
            <h2 id="workflow-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              Your financial operations. <em className="text-navy">Working in the background.</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Once we&apos;ve agreed your services and responsibilities, we work to a defined schedule, keeping the agreed processes
              moving and reporting what needs your attention.
            </p>
            <p className="mt-3 text-sm text-muted">
              An illustrative month. Your routine covers only the services you choose, and some steps rely on your approval.
            </p>
          </Reveal>
          <div className="mt-6 lg:mt-12">
            <FinanceWorkflow />
          </div>
          <Reveal>
            <p className="mt-6 font-display text-3xl leading-snug text-ink sm:text-4xl">
              Less day-to-day administration. <em className="text-navy">More time to run your business.</em>
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Simple to start */}
      <Section>
        <Container>
          <Reveal className="max-w-3xl">
            <h2 className="text-4xl leading-tight sm:text-5xl">
              Simple to start.
              <br />
              <em className="text-navy">Structured to deliver.</em>
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="h-full border-t-2 border-navy pt-6">
                  <span className="tabular font-display text-4xl text-navy">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-2xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Responsibilities */}
      <Section tone="sand" aria-labelledby="control-title">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
          <Reveal>
            <h2 id="control-title" className="text-4xl leading-tight sm:text-5xl">
              You stay in control.
              <br />
              <em className="text-navy">We handle the agreed work.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed">
              We agree exactly what Reckonwell will manage, what your team will approve and how information will be reported.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              The full detail is set out in your quotation and engagement letter before any work starts.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {responsibilities.map((r, i) => (
              <Reveal key={r.area} delay={(i % 2) * 0.06} className="flex h-full flex-col rounded-panel bg-cream p-6 shadow-card sm:p-7">
                <h3 className="text-2xl">{r.area}</h3>
                <p className="mt-4 flex gap-2.5 leading-relaxed">
                  <Check className="mt-1 size-4 shrink-0 text-positive" aria-hidden />
                  <span>{r.we}</span>
                </p>
                <p className="mt-3 flex gap-2.5 leading-relaxed text-ink">
                  <UserRound className="mt-1 size-4 shrink-0 text-steel" aria-hidden />
                  <span>{r.you}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Testimonials />

      {/* Your finance package (replaces the embedded calculator) */}
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <h2 className="text-4xl leading-tight sm:text-5xl">
              Your business.
              <br />
              <em className="text-navy">Your finance package.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Tell us which finance processes you&apos;d like to outsource. We&apos;ll help you define the support that fits your
              business.
            </p>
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
      <Section tone="mist" aria-labelledby="essentials-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
            <Reveal>
              <h2 id="essentials-title" className="text-4xl leading-tight sm:text-5xl">
                All the accounting essentials. <em className="text-navy">Under one roof.</em>
              </h2>
              <p className="mt-5 text-lg leading-relaxed">
                Alongside day-to-day finance operations, Reckonwell provides the accounting and compliance support your business
                needs.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="grid gap-3 sm:grid-cols-2">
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
          </div>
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
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
              Choose the finance work you&apos;d like us to take care of, and see exactly what we&apos;d handle.
            </p>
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
