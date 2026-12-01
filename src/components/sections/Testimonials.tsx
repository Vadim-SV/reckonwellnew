import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { REVIEWS_URL, TESTIMONIALS_APPROVED, testimonials } from "@/content/testimonials";

/**
 * "What our clients say." Shows genuine, approved quotes only. Until the
 * quotes are approved, it shows a link to the real review profile instead.
 * No ratings, invented reviews or review structured data.
 */
export function Testimonials({ approved = TESTIMONIALS_APPROVED }: { approved?: boolean }) {
  return (
    <Section tone="mist" aria-labelledby="testimonials-title">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <h2 id="testimonials-title" className="text-4xl leading-tight sm:text-5xl">
              What our clients say.
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Trusted accounting support for businesses that value reliability, responsiveness and professional expertise.
            </p>
          </Reveal>
          {approved && (
            <Reveal delay={0.1}>
              <a
                href={REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-steel underline-offset-4 hover:underline"
              >
                Read our reviews <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </Reveal>
          )}
        </div>

        {approved ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.sourceUrl} delay={i * 0.1}>
                <figure className="relative flex h-full flex-col justify-between overflow-hidden rounded-panel border border-hairline bg-white/80 p-8 shadow-card sm:p-10">
                  <span aria-hidden className="pointer-events-none absolute -top-6 left-6 font-display text-[9rem] leading-none text-steel-light/40">
                    &ldquo;
                  </span>
                  <blockquote className="relative pt-10">
                    <p className="font-display text-2xl leading-snug text-ink sm:text-3xl">{t.quote}</p>
                  </blockquote>
                  <figcaption className="relative mt-8 flex flex-wrap items-end justify-between gap-3 border-t border-hairline pt-5">
                    <span>
                      <span className="block font-medium text-ink">{t.name}</span>
                      <span className="block text-sm text-muted">
                        {t.context ? `${t.context} · ` : ""}
                        {t.date}
                      </span>
                    </span>
                    <a
                      href={t.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1 text-sm text-steel underline-offset-4 hover:underline"
                    >
                      Review on {t.source} <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <a
              href={REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 flex flex-col justify-between gap-4 rounded-panel border border-hairline bg-white/70 p-7 shadow-card transition-colors hover:border-navy/40 sm:flex-row sm:items-center sm:p-8"
            >
              <span className="font-display text-2xl text-ink">Read reviews from our clients on Trustpilot.</span>
              <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-steel">
                Read our reviews
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
            </a>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
