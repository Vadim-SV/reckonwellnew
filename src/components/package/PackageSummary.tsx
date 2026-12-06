import { Check, Minus, UserRound } from "lucide-react";
import { formatGbp, packagePricingNote, TAILORED_LABEL, type PackageResult } from "@/lib/scoping/finance-package";
import { cn } from "@/lib/utils";

function PriceBadge({ monthly }: { monthly: number | null }) {
  return monthly !== null ? (
    <span className="tabular inline-flex rounded-full bg-mist px-3 py-1 text-sm text-ink">
      Indicative {formatGbp(monthly)} a month
    </span>
  ) : (
    <span className="inline-flex rounded-full border border-hairline px-3 py-1 text-sm text-muted">{TAILORED_LABEL}</span>
  );
}

/**
 * The proposed scope for a finance package: per service, what Reckonwell
 * handles, what stays with the client, and what isn't included.
 */
export function PackageSummary({ result, compact = false }: { result: PackageResult; compact?: boolean }) {
  return (
    <div className="space-y-5">
      {result.lines.map((l) => (
        <article key={l.key} className="rounded-panel border border-hairline bg-white/80 p-6 shadow-card sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-2xl">{l.name}</h3>
              <p className="mt-1 text-sm text-muted">{l.frequency}</p>
            </div>
            <PriceBadge monthly={l.monthly} />
          </div>
          <div className={cn("mt-6 grid gap-6", !compact && "md:grid-cols-3")}>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">We handle</p>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                {l.included.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-positive" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">You stay responsible for</p>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                {l.client.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <UserRound className="mt-1 size-4 shrink-0 text-steel" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Not included</p>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                {l.exclusions.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Minus className="mt-1 size-4 shrink-0" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {l.priceNote && l.monthly !== null && <p className="mt-5 text-xs text-muted">Indicative fee: {l.priceNote}.</p>}
        </article>
      ))}

      <div className="rounded-panel bg-navy p-6 text-cream shadow-float sm:p-8">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-cream/60">Pricing</p>
        {result.indicativeMonthly !== null ? (
          <p className="tabular mt-3 font-display text-4xl text-cream">
            {formatGbp(result.indicativeMonthly)}
            <span className="ml-2 font-sans text-base text-cream/70">a month, indicative</span>
          </p>
        ) : (
          <p className="mt-3 font-display text-3xl text-cream">{TAILORED_LABEL}</p>
        )}
        <p className="mt-4 text-sm leading-relaxed text-cream/75">{packagePricingNote(result)}</p>
        <p className="mt-3 text-xs leading-relaxed text-cream/55">
          This is a proposed scope based on your answers, not a contract. Detailed responsibilities and exclusions are set out in
          your quotation and engagement letter.
        </p>
      </div>
    </div>
  );
}
