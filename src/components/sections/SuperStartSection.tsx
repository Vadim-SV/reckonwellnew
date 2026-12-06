import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { GrowthJourney } from "@/components/illustrations/GrowthJourney";

export const superStartStages = [
  { title: "Start", text: "Get guidance on setting up your UK limited company and understanding the registration process." },
  { title: "Set up", text: "Organise your accounting, invoices, records and financial processes from the beginning." },
  { title: "Stay compliant", text: "Understand your Corporation Tax, annual accounts, VAT and payroll responsibilities." },
  { title: "Grow", text: "Access ongoing accounting and finance support as your business develops." },
];

/** Shorter stage wording for the homepage; /startups uses the full `superStartStages`. */
const homeStages = [
  { title: "Start", text: "Guidance on setting up your UK limited company." },
  { title: "Set up", text: "Accounting, invoices and records organised from day one." },
  { title: "Stay compliant", text: "Corporation Tax, accounts, VAT and payroll explained." },
  { title: "Grow", text: "Ongoing support as your business develops." },
];

/** Super Start — Reckonwell's offer for new and recently formed companies (homepage). */
export function SuperStartSection() {
  return (
    <Section aria-labelledby="super-start-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <Reveal>
            <Eyebrow>Starting a business?</Eyebrow>
            <h2 id="super-start-title" className="mt-4 text-4xl leading-tight sm:text-5xl">
              Give your business a <em className="text-navy">Super Start.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed">
              Company formation support, accounting and tax compliance for new businesses.
            </p>
          </Reveal>
        </div>

        <GrowthJourney stages={homeStages} className="mt-14" />

        <Reveal className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/startups#calculator" size="lg">
            Plan your business launch
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" size="lg">
            Speak to an accountant
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
