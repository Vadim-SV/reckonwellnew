import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { PackageSummary } from "@/components/package/PackageSummary";
import { buildPackage, decodePackage, encodePackage } from "@/lib/scoping/finance-package";

export const metadata: Metadata = pageMetadata({
  title: "Get a Quote for Outsourced Finance & Accounting",
  description:
    "Request a tailored proposal for outsourced finance operations, bookkeeping, payroll, VAT or accounting. We confirm scope and fees before any work starts.",
  path: "/get-a-quote",
});

type Props = { searchParams: Promise<{ package?: string | string[] }> };

export default async function GetAQuotePage({ searchParams }: Props) {
  const { package: param } = await searchParams;
  const inputs = decodePackage(Array.isArray(param) ? param[0] : param);
  const result = inputs ? buildPackage(inputs) : null;
  const hasPackage = Boolean(inputs && result && result.lines.length);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Get a quote", href: "/get-a-quote" }]}
        eyebrow="Get a quote"
        title={hasPackage ? "Request your proposal." : "Tell us what you need."}
        lede={
          hasPackage
            ? "Check your package below, add your details and we'll review it with you. We'll confirm the scope, responsibilities and fees in writing before any work starts."
            : "Describe the finance or accounting support you're looking for and we'll come back with a tailored proposal. We confirm scope and fees before any work starts."
        }
      />

      <section aria-labelledby="quote-form-title" className="bg-sand py-16 sm:py-24">
        <Container className={hasPackage ? "grid items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14" : "max-w-3xl"}>
          {hasPackage && inputs && result && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-3xl">Your finance package</h2>
                <Link
                  href={`/outsourced-finance-quote?package=${encodePackage(inputs)}#builder`}
                  className="inline-flex min-h-11 items-center text-sm text-steel underline-offset-4 hover:underline"
                >
                  Change my answers
                </Link>
              </div>
              <div className="mt-6">
                <PackageSummary result={result} compact />
              </div>
            </div>
          )}
          <div className="rounded-panel border border-hairline bg-cream p-6 shadow-card sm:p-10 lg:sticky lg:top-28">
            <h2 id="quote-form-title" className="text-3xl">
              {hasPackage ? "Your details" : "Request a quote"}
            </h2>
            <p className="mt-3 text-body">
              {hasPackage
                ? "We'll email you a copy of your package as a PDF and get in touch to arrange a short call."
                : "A few details and a short description of what you need is enough to get started."}
            </p>
            <div className="mt-8">
              <EnquiryForm
                source="get-a-quote"
                calculator={hasPackage && inputs ? { key: "finance-package", inputs: inputs as Record<string, unknown> } : undefined}
                submitLabel={hasPackage ? "Request my proposal" : "Request a quote"}
                messagePlaceholder={hasPackage ? "Anything else we should know? (optional)" : "What would you like us to help with?"}
              />
            </div>
            {!hasPackage && (
              <p className="mt-8 border-t border-hairline pt-6 text-sm text-muted">
                Prefer to choose services yourself?{" "}
                <Link href="/outsourced-finance-quote" className="text-steel underline-offset-4 hover:underline">
                  Build your finance package
                </Link>{" "}
                or get an{" "}
                <Link href="/instant-quote" className="text-steel underline-offset-4 hover:underline">
                  instant quote for accounts and tax
                </Link>
                .
              </p>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
