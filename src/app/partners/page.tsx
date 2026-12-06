import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { GrowthJourney } from "@/components/illustrations/GrowthJourney";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = pageMetadata({
  title: "Accountancy Referral & Outsourcing Partners",
  description:
    "Partner with Reckonwell to refer business clients or explore outsourced bookkeeping and finance operations for your practice.",
  path: "/partners",
});

const audiences = [
  {
    title: "Accountancy practices",
    text: "Pass us the monthly bookkeeping, payables and reporting your clients need, while you keep the advisory and year-end work.",
  },
  {
    title: "Independent accountants",
    text: "Take on clients you'd otherwise turn away, with extra capacity for the routine monthly work.",
  },
  {
    title: "Tax advisers",
    text: "Clients with messy records make tax work harder. We keep their books up to date all year, so the numbers reach you ready to use.",
  },
  {
    title: "Bookkeepers",
    text: "Refer clients who need more than bookkeeping — payroll, management accounts or year-end — or ask about overflow support.",
  },
  {
    title: "Business consultants",
    text: "When a client's finance function is holding them back, introduce us to handle the day-to-day while you focus on the bigger picture.",
  },
  {
    title: "Company formation providers",
    text: "Newly formed companies need accounting from day one. Introduce them to our startup support once the company is set up.",
  },
  {
    title: "Professional advisers",
    text: "Solicitors, finance brokers, IFAs and others that business owners already trust, who want a reliable name to recommend.",
  },
  {
    title: "Business service providers",
    text: "Banks, software providers, landlords and other firms whose business customers regularly ask who can do their books.",
  },
  {
    title: "Trusted commercial introducers",
    text: "Anyone with genuine relationships with UK business owners who need accounting and finance support.",
  },
];

const ways = [
  {
    eyebrow: "Accountancy referral programme",
    title: "Refer a client",
    points: [
      "You introduce a business that needs accounting, bookkeeping, compliance or ongoing finance support.",
      "We speak to the client, agree the scope and price with them, and take care of onboarding and delivery.",
      "We pay you referral commission each month while the client remains with us.",
    ],
  },
  {
    eyebrow: "Outsourced bookkeeping for accountants",
    title: "Extend your capacity",
    points: [
      "We provide outsourced bookkeeping, payroll, accounts preparation or finance operations support for your existing clients.",
      "Subcontracting and white-label bookkeeping arrangements are scoped and priced separately for each practice.",
      "Responsibilities, data handling and client communication are agreed in writing before any work starts.",
    ],
  },
];

const journey = [
  { title: "Enquire", text: "Send a partner enquiry and we'll arrange a short call to agree how we'll work together." },
  { title: "Introduce", text: "A warm email introduction is enough. Tell us anything we should know before we get in touch." },
  { title: "Scope", text: "We call the client, understand their needs and send a clear proposal and monthly fee." },
  { title: "Onboard", text: "Once they accept, we handle engagement, access to records and systems, and the first month's work." },
  { title: "Ongoing", text: "The client receives regular support, and you're kept informed in the way we agreed." },
];

const onboarding = [
  { title: "Engagement", text: "The client signs our engagement letter, and we complete the identity and anti-money laundering checks we're required to carry out." },
  { title: "Handover", text: "We collect access to their accounting software, bank feeds and records, and agree a handover with any previous accountant." },
  { title: "First month", text: "We bring the books up to date, set the monthly routine and confirm deadlines with the client." },
];

const relationship = [
  "Who the client's main contact is, and who they should come to with questions.",
  "Which services we'll provide, and which stay with you.",
  "What information is shared between us, with the client's consent.",
  "How and how often we'll update you on the work.",
];

const faqs = [
  {
    question: "Who can join the partner programme?",
    answer:
      "Accountancy practices, independent accountants, tax advisers, bookkeepers, business consultants, company formation providers and other professionals who work with UK business owners. Send an enquiry and we'll talk through whether it's a good fit.",
  },
  {
    question: "How does the referral commission work?",
    answer:
      "For client introductions, our current programme pays 10% of the net monthly fee we invoice the client, for as long as they remain a client. Commission is paid monthly with a statement, subject to the programme terms we share with you when you join.",
  },
  {
    question: "Is outsourcing or white-label work part of the referral programme?",
    answer:
      "No. Referral commission applies to clients you introduce to us. Outsourcing, subcontracting and white-label bookkeeping arrangements are separate: we scope and price them with you for each practice.",
  },
  {
    question: "What happens after I make an introduction?",
    answer:
      "We contact the client, arrange a call and send a proposal. If they go ahead, we onboard them and start the monthly work. We'll let you know how the introduction progresses.",
  },
  {
    question: "Will you approach my clients for other work?",
    answer:
      "We'll agree at the outset which services we'll provide and how we'll communicate with the client. If you'd like to keep the advisory, tax or year-end relationship, tell us and we'll discuss how that works for your client.",
  },
  {
    question: "Do I need to tell my client about the commission?",
    answer:
      "If you're a member of a professional body or otherwise regulated, check your own ethical and disclosure obligations about referral fees. Our monthly statement shows what you've been paid, which helps with disclosure.",
  },
  {
    question: "Do I need to sell anything?",
    answer: "No. Make the introduction and we'll take it from there, including the discovery call and onboarding.",
  },
  {
    question: "Which clients are the best fit?",
    answer:
      "Owner-managed businesses that need ongoing bookkeeping, payables, receivables, payroll or monthly reporting, and new limited companies that want to start with their accounting set up properly.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Partner with us", href: "/partners" }]}
        eyebrow="Partner programme"
        title="Partner with Reckonwell."
        lede="We work with accountants, advisers and introducers whose clients need dependable, ongoing finance support. Refer a client, share the work or add capacity to your own firm."
        primary={{ label: "Become a partner", href: "#partner-form" }}
        aside={
          <div className="rounded-panel bg-navy p-8 text-cream shadow-float">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-cream/60">Referral commission</p>
            <p className="mt-4 font-display text-7xl leading-none">10%</p>
            <p className="mt-4 text-lg text-cream/80">
              of the net monthly fee, for as long as the client stays with us. Paid monthly.
            </p>
            <p className="mt-6 border-t border-cream/15 pt-4 text-sm text-cream/60">
              For client referrals, subject to programme terms. Outsourcing arrangements are agreed separately.
            </p>
          </div>
        }
      />

      <Section tone="sand">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Who we partner with</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-5xl">Accounting referral partners business owners already trust</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 0.05} className="rounded-card border border-hairline bg-cream p-7">
                <h3 className="text-2xl">{a.title}</h3>
                <p className="mt-3 leading-relaxed">{a.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="ways-title">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Two ways to partner</Eyebrow>
            <h2 id="ways-title" className="mt-4 text-4xl sm:text-5xl">
              Refer clients, or outsource the work
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {ways.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08} className="flex h-full flex-col rounded-panel border border-hairline bg-white/60 p-7 shadow-card sm:p-9">
                <Eyebrow>{w.eyebrow}</Eyebrow>
                <h3 className="mt-3 text-3xl">{w.title}</h3>
                <ul className="mt-6 space-y-3">
                  {w.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed">
                      <Check className="mt-1 size-4 shrink-0 text-steel" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="sand" aria-labelledby="referrals-title">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>How referrals work</Eyebrow>
            <h2 id="referrals-title" className="mt-4 text-4xl sm:text-5xl">
              What happens after an introduction
            </h2>
          </Reveal>
          <GrowthJourney stages={journey} className="mt-14" />

          <Reveal className="mt-16 max-w-2xl">
            <h3 className="text-3xl">How referred clients are onboarded</h3>
          </Reveal>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {onboarding.map((o, i) => (
              <li key={o.title}>
                <Reveal delay={i * 0.06} className="h-full rounded-card border border-hairline bg-cream p-7">
                  <h4 className="text-xl">{o.title}</h4>
                  <p className="mt-2 leading-relaxed">{o.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section aria-labelledby="commission-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Eyebrow>Referral commission</Eyebrow>
              <h2 id="commission-title" className="mt-4 text-4xl sm:text-5xl">
                How the commission works
              </h2>
              <ul className="mt-8 space-y-4 text-lg leading-relaxed">
                <li className="flex gap-3">
                  <Check className="mt-1.5 size-4 shrink-0 text-steel" aria-hidden />
                  10% of the net monthly fee we invoice the client you referred.
                </li>
                <li className="flex gap-3">
                  <Check className="mt-1.5 size-4 shrink-0 text-steel" aria-hidden />
                  Paid monthly, with a statement, for as long as the client remains with us.
                </li>
                <li className="flex gap-3">
                  <Check className="mt-1.5 size-4 shrink-0 text-steel" aria-hidden />
                  Subject to the programme terms we share with you when you join.
                </li>
              </ul>
              <p className="mt-8 rounded-card border border-hairline bg-sand p-5 text-sm leading-relaxed">
                <span className="font-medium text-ink">A note for regulated professionals.</span> If you&apos;re a member of a
                professional body or otherwise regulated, please consider your own ethical and disclosure obligations before
                receiving referral fees. Outsourcing, subcontracting and white-label arrangements are agreed separately and are
                not part of the referral commission.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Eyebrow>Working with you</Eyebrow>
              <h2 className="mt-4 text-4xl sm:text-5xl">How we work with the referring professional</h2>
              <p className="mt-6 text-lg leading-relaxed">
                Every partnership is different, so we agree the arrangements with you from the beginning, including:
              </p>
              <ul className="mt-6 space-y-3 leading-relaxed">
                {relationship.map((r) => (
                  <li key={r} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-steel" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="mist" id="partner-form" className="scroll-mt-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div>
            <Eyebrow>Partner enquiry</Eyebrow>
            <h2 className="mt-4 text-4xl sm:text-5xl">Become a partner</h2>
            <p className="mt-4 text-lg">
              Tell us a little about you and your clients, and whether you&apos;re interested in referrals, outsourcing or
              both. We&apos;ll be in touch to arrange a short call.
            </p>
          </div>
          <div className="rounded-panel border border-hairline bg-cream p-6 shadow-card sm:p-10">
            <PartnerForm />
          </div>
        </Container>
      </Section>

      <FaqSection faqs={faqs} title="Partner programme questions" />
    </>
  );
}
