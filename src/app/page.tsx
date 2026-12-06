import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowRight,
  ChartColumn,
  Check,
  Clock,
  Eye,
  FileCheck,
  PiggyBank,
  Receipt,
  TrendingUp,
  UserRound,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { TrustStrip } from "@/components/trust/TrustStrip";
import { BooksDashboard } from "@/components/illustrations/BooksDashboard";
import { FinanceWorkflow } from "@/components/illustrations/FinanceWorkflow";
import { CalculatorSection } from "@/components/calculators/CalculatorSection";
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
    "Flexible accounting and outsourced finance support for growing UK businesses. Bookkeeping, payroll, management reporting and cash flow support.",
  path: "/",
  absoluteTitle: true,
});

const SERVICES_HREF = "/services";
const TALK_HREF = "/book";

/** Conversion paths beyond "Let's talk", for the closing section. */
const closingPaths = [
  { who: "Starting a business", label: "Plan your business launch", href: "/startups" },
  { who: "Accountants & advisers", label: "Become a partner", href: "/partners" },
  { who: "Know what you need", label: "Get a quote", href: "/instant-quote" },
];

const pressures = [
  { icon: UserRound, text: "For some businesses, it's the director managing too much." },
  { icon: Users, text: "For others, it's an overstretched finance team or the rising cost of additional staff." },
];

const benefits = [
  {
    icon: Clock,
    title: "Focus on running your business.",
    text: [
      "Your time should be spent on customers, operations and growth, not chasing paperwork and managing routine accounting tasks.",
      "We help take care of the financial workload so you can focus on your business.",
    ],
  },
  {
    icon: PiggyBank,
    title: "Get more from your finance budget.",
    text: [
      "Not every growing company needs another full-time finance employee.",
      "We provide flexible, professionally managed support for the accounting and finance processes you need covered.",
    ],
  },
  {
    icon: Eye,
    title: "Stay informed and in control.",
    text: [
      "Outsourcing shouldn't mean losing visibility.",
      "Clear reporting, defined responsibilities and regular communication help you stay informed about your finances.",
    ],
  },
];

const operations = [
  {
    icon: Receipt,
    title: "Day-to-day accounting",
    text: "Bookkeeping, transaction processing, reconciliations and routine financial administration.",
    href: "/bookkeeping-services",
  },
  {
    icon: ChartColumn,
    title: "Monthly reporting",
    text: "Management accounts, financial performance reporting and month-end support.",
    href: "/services/management-accounts",
  },
  {
    icon: Wallet,
    title: "Cash flow & working capital",
    text: "Cash forecasting, outstanding invoices, upcoming commitments and financial visibility.",
    href: "/services/credit-control",
  },
  {
    icon: FileCheck,
    title: "Accounting & compliance",
    text: "Annual accounts, corporation tax, VAT, payroll and related compliance services.",
    href: "/annual-accounts-ct600",
  },
  {
    icon: Workflow,
    title: "Finance process improvement",
    text: "Accounting systems, workflow improvements, automation and financial controls.",
    href: "/services/accounting-systems",
  },
];

const steps = [
  { title: "Understand your business", text: "We discuss your financial workload, existing arrangements and operational needs." },
  { title: "Agree the right support", text: "We define the services, responsibilities, deliverables and fees." },
  { title: "Take the work off your hands", text: "We establish the agreed processes and reporting schedule." },
  { title: "Support your growth", text: "As your business changes, we can review and adjust the level of support." },
];

const faqs = [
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
              Accounting and outsourced finance support for growing businesses.
            </p>
            <div className="rise mt-4 max-w-xl space-y-3 text-lg leading-relaxed" style={{ animationDelay: "120ms" }}>
              <p>As your business expands, so do the financial responsibilities behind it.</p>
              <p>
                Reckonwell helps you manage the workload, keep costs under control and stay focused on what matters most:
                running your business.
              </p>
            </div>
            <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "180ms" }}>
              <ButtonLink href={SERVICES_HREF} size="lg">
                Explore our services
              </ButtonLink>
              <ButtonLink href={TALK_HREF} variant="secondary" size="lg">
                Let&apos;s talk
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

      {/* Growth brings opportunity */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-4xl leading-tight sm:text-5xl">
                Growth brings opportunity.
                <br />
                <em className="text-navy">And more to manage.</em>
              </h2>
            </Reveal>
            <ul className="mt-10 flex flex-wrap gap-3" aria-label="What growth brings">
              {["More customers.", "More suppliers.", "More transactions."].map((t, i) => (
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
                Before long, financial administration starts taking up valuable time.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col justify-center gap-4">
            {pressures.map((p, i) => (
              <Reveal key={p.text} delay={0.1 + i * 0.1}>
                <div className="flex gap-4 rounded-panel border border-hairline bg-white/70 p-6 shadow-card">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sand text-navy">
                    <p.icon className="size-5" aria-hidden />
                  </span>
                  <p className="text-lg leading-relaxed text-ink">{p.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <p className="mt-4 rounded-panel bg-navy px-6 py-5 font-display text-2xl leading-snug text-cream sm:text-3xl">
                There&apos;s a more flexible way to manage it.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* The support you need */}
      <Section tone="sand">
        <Container>
          <Reveal className="max-w-3xl">
            <h2 className="text-4xl leading-tight sm:text-5xl">
              The support you need.
              <br />
              <em className="text-navy">Without unnecessary overhead.</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08} className="flex h-full flex-col rounded-panel bg-cream p-7 shadow-card sm:p-8">
                <span className="flex size-12 items-center justify-center rounded-full bg-navy text-cream">
                  <b.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-6 text-2xl">{b.title}</h3>
                <div className="mt-3 space-y-3 leading-relaxed">
                  {b.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Finance operations */}
      <Testimonials />

      <Section>
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow>What we cover</Eyebrow>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Finance operations that work around your business.</h2>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {operations.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) * 0.06}>
                <Link
                  href={o.href}
                  className="group flex h-full flex-col rounded-panel border border-hairline bg-white/70 p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/40 hover:bg-white hover:shadow-card"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-mist text-steel transition-colors group-hover:bg-navy group-hover:text-cream">
                    <o.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 flex items-start justify-between gap-3 text-2xl">
                    {o.title}
                    <ArrowRight
                      className="mt-1.5 size-4 shrink-0 text-navy/40 transition-transform group-hover:translate-x-1 group-hover:text-navy"
                      aria-hidden
                    />
                  </h3>
                  <p className="mt-3 leading-relaxed">{o.text}</p>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={0.12}>
              <div className="flex h-full flex-col justify-between gap-6 rounded-panel bg-navy p-7 text-cream">
                <p className="font-display text-2xl leading-snug">
                  One service or several — we cover the finance work you need, when you need it.
                </p>
                <ButtonLink href={SERVICES_HREF} variant="light">
                  Explore our services <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Monthly workflow (scroll-driven) */}
      <Section tone="mist" aria-labelledby="workflow-title">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Every month</Eyebrow>
            <h2 id="workflow-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              What happens to your books each month
            </h2>
            <p className="mt-5 text-lg leading-relaxed">A steady routine, not a scramble at year-end. Scroll through a typical month.</p>
          </Reveal>
          <div className="mt-6 lg:mt-12">
            <FinanceWorkflow />
          </div>
        </Container>
      </Section>

      {/* Your way of working */}
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <h2 className="text-4xl leading-tight sm:text-5xl">
              Your business.
              <br />
              <em className="text-navy">Your way of working.</em>
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed">
              <p>
                Whether you&apos;re a business owner looking to reclaim your time or an established company looking to reduce
                the burden on your finance team, we can adapt our support to your requirements.
              </p>
              <p>We work alongside your existing people and systems, taking responsibility for clearly defined services.</p>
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

      {/* Simple to start */}
      <Section tone="sand">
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

      {/* Calculator + form */}
      <CalculatorSection
        calculator="finance-team"
        source="home"
        title="Outsource or hire? See the difference."
        intro="Choose the work you'd like covered. We'll show our indicative monthly fee next to the cost of employing people to do it."
      />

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
              Let&apos;s explore how Reckonwell could simplify your financial operations and free up valuable time.
            </p>
            <div className="mt-10 flex justify-center">
              <ButtonLink href={TALK_HREF} variant="light" size="lg" className="w-full sm:w-auto">
                Let&apos;s talk <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
            <nav aria-label="Other ways to get started" className="mx-auto mt-10 grid max-w-2xl gap-3 border-t border-cream/15 pt-8 text-left sm:grid-cols-3">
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
