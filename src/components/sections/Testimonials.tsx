import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CredentialsStrip } from "@/components/trust/CredentialsStrip";
import { TESTIMONIALS_APPROVED, reviewsProfile, testimonials } from "@/content/testimonials";

/**
 * "What our clients say." Shows genuine, approved reviews only, copied in by
 * hand (Google once a verified profile and approved reviews exist, otherwise
 * the existing Trustpilot reviews). Until quotes are approved, it shows a link
 * to the real review profile instead. No ratings, review counts, invented
 * reviews, widgets or review structured data.
 *
 * With `withCredentials`, the credentials strip sits above the reviews in the
 * same section, forming one trust block beneath the homepage hero.
 */
export function Testimonials({
  approved = TESTIMONIALS_APPROVED,
  withCredentials = false,
}: {
  approved?: boolean;
  withCredentials?: boolean;
}) {
  return (
    <Section tone={withCredentials ? "sand" : "mist"} aria-labelledby="testimonials-title">
      <Container>
        {withCredentials && (
          <div className="mb-14 border-b border-hairline pb-12 sm:mb-16">
            <CredentialsStrip />
          </div>
        )}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <h2 id="testimonials-title" className="text-4xl leading-tight sm:text-5xl">
              What our clients say.
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Genuine reviews from the businesses we work with, each linked to the original.
            </p>
          </Reveal>
          {approved && (
            <Reveal delay={0.1}>
              <a
                href={reviewsProfile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-steel underline-offset-4 hover:underline"
              >
                {reviewsProfile.label} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </Reveal>
          )}
        </div>

        {approved ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.sourceUrl} delay={i * 0.1}>
                <figure className="relative flex h-full flex-col justify-between overflow-hidden rounded-panel border border-hairline bg-white/80 p-7 shadow-card sm:p-8">
                  <span aria-hidden className="pointer-events-none absolute -top-6 left-6 font-display text-[9rem] leading-none text-steel-light/40">
                    &ldquo;
                  </span>
                  <blockquote className="relative pt-6">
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
              href={reviewsProfile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 flex flex-col justify-between gap-4 rounded-panel border border-hairline bg-white/70 p-7 shadow-card transition-colors hover:border-navy/40 sm:flex-row sm:items-center sm:p-8"
            >
              <span className="font-display text-2xl text-ink">Read reviews from our clients on {reviewsProfile.source}.</span>
              <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-steel">
                {reviewsProfile.label}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
            </a>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
