import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Banknote, ChartColumn, Check, HandCoins, Receipt, ReceiptText, ShieldCheck, Wallet } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { BooksDashboard } from "@/components/illustrations/BooksDashboard";
import { FinanceWorkflow } from "@/components/illustrations/FinanceWorkflow";
import { Testimonials } from "@/components/sections/Testimonials";
import { SuperStartSection } from "@/components/sections/SuperStartSection";
import { PartnerProgrammeSection } from "@/components/sections/PartnerProgrammeSection";

export const metadata: Metadata = pageMetadata({
  title: "Outsourced Finance & Accounting Services UK | Reckonwell",
  description:
    "Outsourced finance operations and accounting services for growing UK businesses: bookkeeping, credit control, accounts payable, payroll, VAT and reporting.",
  path: "/",
  absoluteTitle: true,
});

const PACKAGE_HREF = "/outsourced-finance-quote";
const QUOTE_HREF = "/get-a-quote";
const TALK_HREF = "/book";

/** Services at a glance: one sentence each. Detail lives on the service pages. */
const services = [
  { icon: Receipt, name: "Bookkeeping", text: "Your transactions and accounting records, organised.", href: "/bookkeeping-services" },
  { icon: HandCoins, name: "Credit Control", text: "We follow up on unpaid customer invoices.", href: "/services/credit-control" },
  { icon: ReceiptText, name: "Supplier Payments", text: "We organise bills and prepare payment runs for your approval.", href: "/services/accounts-payable" },
  { icon: Banknote, name: "Payroll & VAT", text: "We manage your agreed payroll and VAT obligations.", href: "/payroll-services" },
  { icon: ChartColumn, name: "Management Reporting", text: "Understand your costs, profit and financial performance.", href: "/services/management-accounts" },
  { icon: Wallet, name: "Cash Flow Monitoring", text: "Stay informed about money coming in and going out.", href: "/outsourced-financial-operations" },
];

/** Compliance work, kept as a single line of links (detail lives on each page). */
const essentials = [
  { label: "Annual accounts & Corporation Tax", href: "/annual-accounts-ct600" },
  { label: "Self Assessment", href: "/self-assessment" },
  { label: "Making Tax Digital", href: "/making-tax-digital" },
  { label: "R&D tax relief", href: "/r-and-d-tax-relief" },
];

const steps = [
  { title: "Choose your support", text: "Select the finance work you want to outsource." },
  { title: "Agree your package", text: "We confirm the responsibilities, frequency and fees." },
  { title: "We handle the work", text: "We manage the agreed recurring finance operations." },
  { title: "You stay informed", text: "Receive reports, updates and matters requiring approval." },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24">
        <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h1 className="rise text-5xl leading-[1.04] sm:text-6xl xl:text-7xl">
              Your business is growing.
              <br />
              <em className="text-navy">Your finance workload shouldn&apos;t.</em>
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-ink" style={{ animationDelay: "60ms" }}>
              We handle your bookkeeping, chase unpaid invoices, organise supplier payments and prepare financial reports, so you can
              focus on running your business.
            </p>
            <div className="rise mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "120ms" }}>
              <ButtonLink href={PACKAGE_HREF} size="lg">
                Build Your Finance Package
              </ButtonLink>
              <ButtonLink href={TALK_HREF} variant="secondary" size="lg">
                Book a Call
              </ButtonLink>
            </div>
          </div>
          <div className="rise" style={{ animationDelay: "220ms" }}>
            <BooksDashboard />
          </div>
        </Container>
      </section>

      {/* 2. Credentials and client recommendations: one trust block beneath the hero */}
      <Testimonials withCredentials />

      {/* 3. Services */}
      <Section aria-labelledby="services-title">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow>Outsourced finance operations</Eyebrow>
            <h2 id="services-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              The finance work <em className="text-navy">we take off your desk.</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Outsourced accounting services for growing businesses. Choose one service or combine several.
            </p>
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
          <Reveal className="mt-8 flex items-start gap-3 rounded-card border border-hairline bg-sand/60 px-5 py-4">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-steel" aria-hidden />
            <p className="leading-relaxed text-ink">
              You stay in control of your bank: we prepare supplier payments, and you authorise and release every payment.
            </p>
          </Reveal>
          <Reveal className="mt-8">
            <p className="text-[15px] leading-relaxed">
              <span className="text-muted">Also available: </span>
              {essentials.map((e, i) => (
                <span key={e.href}>
                  <Link href={e.href} className="text-steel underline-offset-4 hover:underline">
                    {e.label}
                  </Link>
                  {i < essentials.length - 1 ? <span className="text-muted"> · </span> : null}
                </span>
              ))}
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* 4. How it works: four stages, then the scroll-driven monthly workflow */}
      <Section tone="mist" id="how-it-works" aria-labelledby="workflow-title" className="scroll-mt-20">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="workflow-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              Finance operations, <em className="text-navy">taken care of.</em>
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
          <div className="mt-10 lg:mt-16">
            <FinanceWorkflow />
          </div>
        </Container>
      </Section>

      {/* 5. Build Your Finance Package */}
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

      {/* 6. Super Start */}
      <SuperStartSection />

      {/* 7. Partner Programme */}
      <PartnerProgrammeSection />

      {/* 8. Final CTA */}
      <Section tone="sand" spacing="lg">
        <Container size="narrow" className="text-center">
          <Reveal>
            <h2 className="text-5xl leading-[1.05] sm:text-6xl">
              Grow your business.
              <br />
              <em className="text-navy">Not your overheads.</em>
            </h2>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={PACKAGE_HREF} size="lg" className="w-full sm:w-auto">
                Build Your Finance Package <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href={TALK_HREF} variant="secondary" size="lg" className="w-full sm:w-auto">
                Book a Call
              </ButtonLink>
            </div>
            <p className="mt-5 text-sm text-muted">
              Need something tailored?{" "}
              <Link href={QUOTE_HREF} className="text-steel underline underline-offset-4">
                Get a quote
              </Link>
            </p>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
