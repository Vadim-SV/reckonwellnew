import { describe, expect, it } from "vitest";
import { buildEnquiryPdf } from "@/lib/pdf/estimate-pdf";
import { safeEstimate } from "@/lib/pricing/registry";
import {
  buildPackage,
  decodePackage,
  encodePackage,
  financePackageDefaults,
  TAILORED_LABEL,
  type FinancePackageInputs,
} from "./finance-package";
import { safeScope } from "./registry";

const none: FinancePackageInputs = {
  ...financePackageDefaults,
  bookkeeping: false,
  creditControl: false,
  supplierMode: "self",
  payroll: false,
  vat: false,
  reporting: false,
  cashFlow: false,
};

const monthly = (key: string, inputs: unknown) => {
  const r = safeEstimate(key, inputs);
  if (!r.ok) throw new Error(`no estimate for ${key}`);
  return r.estimate.monthly;
};

describe("finance package builder", () => {
  it("prices bookkeeping, payroll and VAT exactly as the existing calculators", () => {
    const r = buildPackage({ ...none, bookkeeping: true, transactionsPerMonth: 200, payroll: true, employees: 12, vat: true, vatFrequency: "quarterly" });
    const bk = monthly("bookkeeping", { transactionsPerMonth: 200, cleanupRequired: false, cleanupMonths: 0, softwareSetupRequired: false });
    const pr = monthly("payroll", { employees: 12 });
    const vat = monthly("vat", { returnsPerYear: 4, registration: false });
    expect(bk).toBe(400);
    expect(pr).toBe(48);
    expect(vat).toBe(50);
    expect(r.lines.find((l) => l.key === "bookkeeping")?.monthly).toBe(bk);
    expect(r.lines.find((l) => l.key === "payrollVat")?.monthly).toBe(98);
    expect(r.indicativeMonthly).toBe(498);
    expect(r.tailored).toEqual([]);
  });

  it("applies the payroll minimum", () => {
    const r = buildPackage({ ...none, payroll: true, employees: 2 });
    expect(r.lines[0].monthly).toBe(25);
  });

  it("never prices credit control, supplier payments, reporting or cash flow", () => {
    const r = buildPackage({ ...none, creditControl: true, supplierMode: "manage-and-prepare", reporting: true, cashFlow: true });
    expect(r.indicativeMonthly).toBeNull();
    expect(r.lines.every((l) => l.monthly === null)).toBe(true);
    expect(r.tailored).toHaveLength(4);
  });

  it("only includes supplier payments when the client wants help", () => {
    expect(buildPackage({ ...none, supplierMode: "self" }).lines).toHaveLength(0);
    const r = buildPackage({ ...none, supplierMode: "prepare-runs", apStatements: true });
    const ap = r.lines[0];
    expect(ap.included.join(" ")).toMatch(/sent to you for authorisation/);
    expect(ap.client.join(" ")).toMatch(/Authorise and release every payment/);
    expect(ap.exclusions).toContain("Authorising or releasing payments");
    // "Keep us informed" never prepares runs or reconciles statements
    const inform = buildPackage({ ...none, supplierMode: "inform", apStatements: true }).lines[0];
    expect(inform.included.join(" ")).not.toMatch(/payment runs prepared|statements reconciled/i);
  });

  it("never promises collection or legal recovery for credit control", () => {
    const cc = buildPackage({ ...none, creditControl: true }).lines[0];
    expect(cc.exclusions.join(" ")).toMatch(/Guaranteed collection/);
    expect(cc.exclusions.join(" ")).toMatch(/Legal debt recovery/);
    expect(cc.client.join(" ")).toMatch(/disputed invoices/);
  });

  it("round-trips answers through the URL and rejects tampered values", () => {
    const v = { ...none, creditControl: true, ccStyle: "personal" as const };
    expect(decodePackage(encodePackage(v))).toEqual(v);
    expect(decodePackage("not-base64!!")).toBeNull();
    const bad = Buffer.from(JSON.stringify({ ...v, transactionsPerMonth: -5 })).toString("base64url");
    expect(decodePackage(bad)).toBeNull();
  });

  it("is validated and summarised on the server, with a tailored note when unpriced", () => {
    const r = safeScope("finance-package", { ...none, creditControl: true });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.summary.pricingNote).toContain(TAILORED_LABEL);
    expect(r.summary.sections?.[0].title).toContain("Customer Payments & Credit Control");
    expect(safeScope("finance-package", { bookkeeping: "yes" }).ok).toBe(false);
  });

  it("builds a PDF for a full package", async () => {
    const r = safeScope("finance-package", {
      ...financePackageDefaults,
      creditControl: true,
      supplierMode: "manage-and-prepare",
      payroll: true,
      vat: true,
      reporting: true,
      cashFlow: true,
    });
    if (!r.ok) throw new Error("invalid");
    const pdf = await buildEnquiryPdf({
      reference: "RW-TEST",
      issuedAt: new Date("2026-12-06T10:00:00Z"),
      serviceLabel: "Get a quote (finance package)",
      customer: { name: "Jane Smith", email: "jane@example.com" },
      scope: r.summary,
      inputs: r.inputs as Record<string, unknown>,
    });
    expect(pdf.byteLength).toBeGreaterThan(2000);
  });
});
