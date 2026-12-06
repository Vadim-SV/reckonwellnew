import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { PackageBuilder } from "@/components/package/PackageBuilder";
import { decodePackage, financePackageDefaults } from "@/lib/scoping/finance-package";

export const metadata: Metadata = pageMetadata({
  title: "Build Your Outsourced Finance Package",
  description:
    "Choose the finance work you'd like to outsource — credit control, supplier payments, bookkeeping, payroll, VAT and reporting — and see your proposed scope.",
  path: "/outsourced-finance-quote",
});

type Props = { searchParams: Promise<{ package?: string | string[] }> };

export default async function OutsourcedFinanceQuotePage({ searchParams }: Props) {
  const { package: param } = await searchParams;
  const initial = decodePackage(Array.isArray(param) ? param[0] : param) ?? financePackageDefaults;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Build your finance package", href: "/outsourced-finance-quote" }]}
        eyebrow="Finance package builder"
        title="Build your finance package."
        lede="Choose the financial work you'd like us to take care of and answer a few questions. You'll see what we'd handle, what stays with you and how it's priced — then send it to us for a proposal."
        primary={{ label: "Start building", href: "#builder" }}
        secondary={{ label: "Get a quote instead", href: "/get-a-quote" }}
      />
      <section id="builder" aria-label="Finance package builder" className="scroll-mt-24 bg-sand py-16 sm:py-24">
        <Container>
          <PackageBuilder initial={initial} />
        </Container>
      </section>
    </>
  );
}
