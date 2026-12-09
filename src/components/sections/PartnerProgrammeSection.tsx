import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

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
              Let&apos;s grow <em className="text-steel-light">together.</em>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              Refer clients who need professional accounting support or extend your practice&apos;s capacity with Reckonwell.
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

        <Reveal className="mt-14 rounded-card border border-cream/15 p-6 text-sm leading-relaxed text-cream/75">
          <p>
            <span className="font-medium text-cream">Referral commission:</span> 10% of the net monthly fee, paid monthly while the
            client remains, subject to programme terms and your own professional disclosure obligations. Outsourcing arrangements
            are agreed separately.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <ButtonLink href="/partners" variant="light" size="lg">
            Become a Partner <ArrowRight className="ml-1.5 size-4" aria-hidden />
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
