import { ArrowRight, Handshake, Layers, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

export const partnerOpportunities = [
  {
    icon: Users,
    title: "Refer clients",
    text: "Introduce businesses that need accounting, bookkeeping, compliance or ongoing financial support. Reckonwell manages the agreed onboarding and service delivery.",
  },
  {
    icon: Layers,
    title: "Extend your capacity",
    text: "Explore outsourced bookkeeping, payroll, accounts preparation and finance operations support for your existing clients.",
  },
  {
    icon: Handshake,
    title: "Build long-term relationships",
    text: "Work with a professional accounting partner while agreeing responsibilities and client communication arrangements from the beginning.",
  },
];

const flow = [
  { node: "You", label: "Introduce a client or a piece of work" },
  { node: "Reckonwell", label: "Agree scope, onboard and deliver" },
  { node: "Your client", label: "Gets reliable, ongoing finance support" },
];

/** Partner Programme — homepage section for referrers and practices. */
export function PartnerProgrammeSection() {
  return (
    <Section tone="navy" aria-labelledby="partner-programme-title" className="relative overflow-hidden">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <Reveal>
            <Eyebrow className="text-steel-light">Partner with Reckonwell</Eyebrow>
            <h2 id="partner-programme-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              Your clients need finance support. Let&apos;s deliver it together.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              Whether you&apos;re looking to refer a client or extend your own practice&apos;s capabilities, Reckonwell offers
              flexible accounting and finance support for businesses.
            </p>
            <p className="mt-4 leading-relaxed text-cream/70">
              For accountancy practices, independent accountants, tax advisers, bookkeepers, business consultants, company
              formation providers and other trusted professional advisers.
            </p>
          </Reveal>

          {/* Connected visual: partner → Reckonwell → client */}
          <Reveal delay={0.1}>
            <ol aria-label="How a partnership works" className="relative space-y-4">
              <span aria-hidden className="absolute top-8 bottom-8 left-[1.75rem] w-px bg-cream/20" />
              {flow.map((f, i) => (
                <li key={f.node} className="relative flex items-center gap-4">
                  <span
                    className={
                      "relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border font-display text-lg " +
                      (i === 1 ? "border-cream bg-cream text-navy" : "border-cream/30 bg-navy-80 text-cream")
                    }
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 rounded-card border border-cream/15 bg-white/5 px-5 py-4">
                    <span className="block font-display text-xl text-cream">{f.node}</span>
                    <span className="block text-sm text-cream/70">{f.label}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {partnerOpportunities.map((o, i) => (
            <li key={o.title}>
              <Reveal delay={i * 0.08} className="flex h-full flex-col rounded-panel border border-cream/15 bg-white/[0.04] p-7">
                <o.icon className="size-6 text-steel-light" aria-hidden />
                <h3 className="mt-5 text-2xl">{o.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/80">{o.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 rounded-card border border-cream/15 p-6 text-sm leading-relaxed text-cream/75">
          <p>
            <span className="font-medium text-cream">Referral commission:</span> 10% of the net monthly fee we invoice a
            referred client, paid monthly for as long as they remain a client, subject to the programme terms. Outsourcing,
            subcontracting and white-label arrangements are agreed separately for each practice. Regulated professionals
            should consider their own ethical and disclosure obligations when receiving referral fees.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/partners#partner-form" variant="light" size="lg">
            Become a partner
          </ButtonLink>
          <ButtonLink href="/partners" variant="ghost" size="lg" className="text-cream">
            Explore our partner programme <ArrowRight className="ml-1.5 size-4" aria-hidden />
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
