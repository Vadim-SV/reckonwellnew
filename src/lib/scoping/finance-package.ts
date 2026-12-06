import { z } from "zod";
import { safeEstimate } from "@/lib/pricing/registry";

/**
 * Outsourced finance package — the answers from the package builder
 * (/outsourced-finance-quote), turned into a proposed scope.
 *
 * Prices come only from the existing calculators (bookkeeping, payroll, VAT),
 * via the pricing registry, so there is one source of truth. Services without
 * an approved calculation (credit control, supplier payments, reporting, cash
 * flow) are always "Tailored quotation required" — no figures are invented.
 *
 * The enquiry API re-validates the answers and rebuilds this summary on the
 * server; it never trusts anything the browser computed.
 */

export const packageOptions = {
  volume: ["under-50", "50-200", "200-500", "500-plus"] as const,
  overdue: ["none", "1-10", "11-50", "over-50"] as const,
  followUp: ["weekly", "fortnightly", "monthly"] as const,
  channel: ["email", "email-phone"] as const,
  style: ["automated", "personal", "mixed"] as const,
  supplierMode: ["self", "inform", "prepare-runs", "manage-and-prepare"] as const,
  paymentRuns: ["weekly", "fortnightly", "monthly"] as const,
  software: ["xero", "quickbooks", "sage", "spreadsheets", "other"] as const,
  vatFrequency: ["quarterly", "monthly"] as const,
  reportFrequency: ["monthly", "quarterly"] as const,
  cashFlowFrequency: ["weekly", "monthly"] as const,
};

export const packageLabels = {
  volume: { "under-50": "Under 50", "50-200": "50–200", "200-500": "200–500", "500-plus": "500+" },
  overdue: { none: "None at the moment", "1-10": "1–10", "11-50": "11–50", "over-50": "More than 50" },
  followUp: { weekly: "Weekly", fortnightly: "Fortnightly", monthly: "Monthly" },
  channel: { email: "Email", "email-phone": "Email and phone" },
  style: {
    automated: "Automated reminders from your accounting software",
    personal: "Personal follow-ups from our team",
    mixed: "Automated reminders, then personal follow-ups",
  },
  supplierMode: {
    self: "We'll manage supplier payments ourselves",
    inform: "Keep us informed about upcoming payments",
    "prepare-runs": "Prepare payment runs for our approval",
    "manage-and-prepare": "Manage supplier bills and prepare payment runs",
  },
  paymentRuns: { weekly: "Weekly", fortnightly: "Fortnightly", monthly: "Monthly" },
  software: { xero: "Xero", quickbooks: "QuickBooks", sage: "Sage", spreadsheets: "Spreadsheets", other: "Other / not sure" },
  vatFrequency: { quarterly: "Quarterly", monthly: "Monthly" },
  reportFrequency: { monthly: "Monthly", quarterly: "Quarterly" },
  cashFlowFrequency: { weekly: "Weekly", monthly: "Monthly" },
} as const;

/** The six services, in the order they appear on the site. */
export const packageServices = [
  { key: "bookkeeping", name: "Bookkeeping & Reconciliations" },
  { key: "creditControl", name: "Customer Payments & Credit Control" },
  { key: "supplierPayments", name: "Supplier Bills & Payment Management" },
  { key: "payrollVat", name: "Payroll & VAT" },
  { key: "reporting", name: "Monthly Management Reporting" },
  { key: "cashFlow", name: "Cash Flow Monitoring" },
] as const;

export type PackageServiceKey = (typeof packageServices)[number]["key"];

const pick = <T extends string>(values: readonly [T, ...T[]]) => z.enum(values);
const count = (max: number, min = 0) => z.number().int().min(min).max(max);

export const financePackageSchema = z.object({
  bookkeeping: z.boolean(),
  transactionsPerMonth: count(100_000),

  creditControl: z.boolean(),
  ccInvoices: pick(packageOptions.volume),
  ccOverdue: pick(packageOptions.overdue),
  ccFollowUp: pick(packageOptions.followUp),
  ccChannel: pick(packageOptions.channel),
  ccStyle: pick(packageOptions.style),

  supplierMode: pick(packageOptions.supplierMode),
  apInvoices: pick(packageOptions.volume),
  apRuns: pick(packageOptions.paymentRuns),
  apStatements: z.boolean(),
  apBankAccounts: count(50, 1),

  payroll: z.boolean(),
  employees: count(10_000),
  vat: z.boolean(),
  vatFrequency: pick(packageOptions.vatFrequency),

  reporting: z.boolean(),
  reportFrequency: pick(packageOptions.reportFrequency),

  cashFlow: z.boolean(),
  cashFlowFrequency: pick(packageOptions.cashFlowFrequency),

  software: pick(packageOptions.software),
});

export type FinancePackageInputs = z.infer<typeof financePackageSchema>;

export const financePackageDefaults: FinancePackageInputs = {
  bookkeeping: true,
  transactionsPerMonth: 150,
  creditControl: false,
  ccInvoices: "50-200",
  ccOverdue: "1-10",
  ccFollowUp: "weekly",
  ccChannel: "email",
  ccStyle: "mixed",
  supplierMode: "self",
  apInvoices: "50-200",
  apRuns: "fortnightly",
  apStatements: false,
  apBankAccounts: 1,
  payroll: false,
  employees: 10,
  vat: false,
  vatFrequency: "quarterly",
  reporting: false,
  reportFrequency: "monthly",
  cashFlow: false,
  cashFlowFrequency: "monthly",
  software: "xero",
};

/** Is a service part of the package? (Supplier payments are chosen by mode.) */
export function isSelected(i: FinancePackageInputs, key: PackageServiceKey): boolean {
  switch (key) {
    case "supplierPayments":
      return i.supplierMode !== "self";
    case "payrollVat":
      return i.payroll || i.vat;
    default:
      return i[key];
  }
}

export type PackageLine = {
  key: PackageServiceKey;
  name: string;
  frequency: string;
  included: string[];
  client: string[];
  exclusions: string[];
  /** Indicative monthly fee in £, or null when a tailored quotation is required. */
  monthly: number | null;
  priceNote?: string;
};

export type PackageResult = {
  lines: PackageLine[];
  /** Sum of the services that have an approved calculation; null when none do. */
  indicativeMonthly: number | null;
  /** Names of selected services that need a tailored quotation. */
  tailored: string[];
};

export const TAILORED_LABEL = "Tailored quotation required";

const L = <G extends keyof typeof packageLabels>(group: G, value: keyof (typeof packageLabels)[G]) =>
  packageLabels[group][value] as string;

function price(key: string, inputs: unknown): number | null {
  const r = safeEstimate(key, inputs);
  return r.ok && r.estimate.monthly ? r.estimate.monthly : null;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Build the proposed scope for each selected service. */
export function buildPackage(i: FinancePackageInputs): PackageResult {
  const lines: PackageLine[] = [];
  const software = L("software", i.software);

  if (i.bookkeeping) {
    const monthly = i.transactionsPerMonth > 0 ? price("bookkeeping", {
      transactionsPerMonth: i.transactionsPerMonth,
      cleanupRequired: false,
      cleanupMonths: 0,
      softwareSetupRequired: false,
    }) : null;
    lines.push({
      key: "bookkeeping",
      name: "Bookkeeping & Reconciliations",
      frequency: "Weekly processing, monthly reconciliations",
      included: [
        `About ${i.transactionsPerMonth.toLocaleString("en-GB")} transactions a month recorded in ${i.software === "spreadsheets" || i.software === "other" ? "your accounting software" : software}`,
        "Bank, card and payment accounts reconciled each month",
        "Missing items and discrepancies queried with you",
      ],
      client: ["Provide receipts, invoices and explanations when asked", "Give access to your accounting software and bank feeds"],
      exclusions: ["Catching up on older, incomplete records (quoted separately)", "Year-end accounts and tax returns, unless selected separately"],
      monthly,
      priceNote: monthly ? "Based on your monthly transaction volume" : undefined,
    });
  }

  if (i.creditControl) {
    const style =
      i.ccStyle === "automated"
        ? "Automated reminders set up and monitored in your accounting software"
        : i.ccStyle === "personal"
          ? `Personal follow-ups by ${L("channel", i.ccChannel).toLowerCase()}, in the tone you agree`
          : `Automated reminders, then personal follow-ups by ${L("channel", i.ccChannel).toLowerCase()}`;
    lines.push({
      key: "creditControl",
      name: "Customer Payments & Credit Control",
      frequency: `${L("followUp", i.ccFollowUp)} review and follow-up`,
      included: [
        `Outstanding invoices reviewed ${L("followUp", i.ccFollowUp).toLowerCase()} (${L("volume", i.ccInvoices)} customer invoices a month)`,
        style,
        "Customer receipts matched to invoices",
        "Disputes, promises to pay and exceptions reported back to you",
        ...(i.ccOverdue === "11-50" || i.ccOverdue === "over-50" ? ["An initial review of the current overdue balances"] : []),
      ],
      client: [
        "Commercial decisions, credit terms and disputed invoices",
        "Instructions on when and how to escalate",
        "Any decision to take legal action or use a collection agency",
      ],
      exclusions: ["Guaranteed collection of any amount", "Legal debt recovery or debt collection agency work", "Receiving or holding customer funds"],
      monthly: null,
    });
  }

  if (i.supplierMode !== "self") {
    const included =
      i.supplierMode === "inform"
        ? [
            "Supplier bills and due dates monitored",
            `A ${L("paymentRuns", i.apRuns).toLowerCase()} summary of upcoming supplier payments`,
            "Overdue or unusual bills highlighted",
          ]
        : i.supplierMode === "prepare-runs"
          ? [
              `${L("paymentRuns", i.apRuns)} payment runs prepared from approved bills`,
              "Payment schedules sent to you for authorisation",
              "Payments recorded and matched once you've released them",
            ]
          : [
              `Supplier bills captured, coded and recorded (${L("volume", i.apInvoices)} a month)`,
              "Due dates monitored and bills queried with suppliers where needed",
              `${L("paymentRuns", i.apRuns)} payment runs prepared for your authorisation`,
              "Payments recorded and matched once you've released them",
            ];
    if (i.apStatements && i.supplierMode !== "inform") included.push("Supplier statements reconciled each month");
    lines.push({
      key: "supplierPayments",
      name: "Supplier Bills & Payment Management",
      frequency: i.supplierMode === "inform" ? `${L("paymentRuns", i.apRuns)} updates` : `${L("paymentRuns", i.apRuns)} payment runs`,
      included,
      client: [
        "Approve supplier bills",
        "Authorise and release every payment from your own bank account",
        `Keep bank mandates and approval limits up to date${i.apBankAccounts > 1 ? ` (${i.apBankAccounts} bank accounts)` : ""}`,
      ],
      exclusions: ["Authorising or releasing payments", "Holding or controlling client funds", "Negotiating commercial terms with suppliers"],
      monthly: null,
    });
  }

  if (i.payroll || i.vat) {
    const included: string[] = [];
    const client: string[] = [];
    let monthly = 0;
    let priced = true;
    const notes: string[] = [];
    if (i.payroll) {
      included.push(`Monthly payroll for ${i.employees} employee${i.employees === 1 ? "" : "s"}, payslips and RTI submissions to HMRC`);
      client.push("Approve each payroll and pay wages", "Tell us about starters, leavers and changes before the cut-off");
      const p = i.employees > 0 ? price("payroll", { employees: i.employees }) : null;
      if (p) {
        monthly += p;
        notes.push("payroll £4 per employee, minimum £25");
      } else priced = false;
    }
    if (i.vat) {
      included.push(`${L("vatFrequency", i.vatFrequency)} VAT returns prepared and, once you approve them, submitted under Making Tax Digital`);
      client.push("Approve each VAT return before submission and pay HMRC");
      const v = price("vat", { returnsPerYear: i.vatFrequency === "monthly" ? 12 : 4, registration: false });
      if (v) {
        monthly += v;
        notes.push("VAT £150 per return");
      } else priced = false;
    }
    lines.push({
      key: "payrollVat",
      name: "Payroll & VAT",
      frequency: [i.payroll ? "Monthly payroll" : "", i.vat ? `${L("vatFrequency", i.vatFrequency)} VAT returns` : ""].filter(Boolean).join(" · "),
      included,
      client,
      exclusions: ["Paying wages, pension contributions or tax on your behalf", "HR or employment law advice"],
      monthly: priced && monthly > 0 ? round2(monthly) : null,
      priceNote: notes.length ? notes.join("; ") : undefined,
    });
  }

  if (i.reporting) {
    lines.push({
      key: "reporting",
      name: "Monthly Management Reporting",
      frequency: `${L("reportFrequency", i.reportFrequency)} reports`,
      included: [
        `${L("reportFrequency", i.reportFrequency)} profit and loss, balance sheet and key figures`,
        "A short note on what changed and what needs attention",
      ],
      client: ["Business decisions based on the reports", "Information we need to close the period on time"],
      exclusions: ["Statutory year-end accounts, unless selected separately", "Regulated investment or financial advice"],
      monthly: null,
    });
  }

  if (i.cashFlow) {
    lines.push({
      key: "cashFlow",
      name: "Cash Flow Monitoring",
      frequency: `${L("cashFlowFrequency", i.cashFlowFrequency)} updates`,
      included: [
        "Expected customer receipts and upcoming commitments tracked",
        `A ${L("cashFlowFrequency", i.cashFlowFrequency).toLowerCase()} cash position update`,
        "Potential cash pressures flagged early",
      ],
      client: ["Decisions on spending, timing of payments and funding"],
      exclusions: ["Arranging finance or lending", "Any guarantee about future cash position"],
      monthly: null,
    });
  }

  const pricedLines = lines.filter((l) => l.monthly !== null);
  const indicativeMonthly = pricedLines.length ? round2(pricedLines.reduce((s, l) => s + (l.monthly ?? 0), 0)) : null;
  return { lines, indicativeMonthly, tailored: lines.filter((l) => l.monthly === null).map((l) => l.name) };
}

const gbp = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

/** Plain-text pricing line shared by the site, emails and PDF. */
export function packagePricingNote(r: PackageResult): string {
  if (!r.lines.length) return "Choose at least one service to see your proposed scope.";
  const confirm = "We'll confirm the scope, responsibilities and fees in writing before any work starts.";
  if (r.indicativeMonthly === null) return `${TAILORED_LABEL}. ${confirm}`;
  const pricedNames = r.lines.filter((l) => l.monthly !== null).map((l) => l.name);
  const parts = [`Indicative fee for ${pricedNames.join(" and ")}: about ${gbp(r.indicativeMonthly)} a month.`];
  if (r.tailored.length) parts.push(`${TAILORED_LABEL} for ${r.tailored.join(", ")}.`);
  parts.push(confirm);
  return parts.join(" ");
}

export { gbp as formatGbp };

/** Answers shown back to the visitor (and in the email / PDF). */
export function packageAnswers(i: FinancePackageInputs): { label: string; value: string }[] {
  const items: { label: string; value: string }[] = [];
  items.push({ label: "Accounting software", value: L("software", i.software) });
  if (i.bookkeeping) items.push({ label: "Transactions a month", value: i.transactionsPerMonth.toLocaleString("en-GB") });
  items.push({ label: "Chase unpaid customer invoices", value: i.creditControl ? "Yes" : "No" });
  if (i.creditControl) {
    items.push(
      { label: "Customer invoices a month", value: L("volume", i.ccInvoices) },
      { label: "Overdue invoices now", value: L("overdue", i.ccOverdue) },
      { label: "Follow-up frequency", value: L("followUp", i.ccFollowUp) },
      { label: "Communication channel", value: L("channel", i.ccChannel) },
      { label: "Follow-up style", value: L("style", i.ccStyle) },
    );
  }
  items.push({ label: "Supplier payments", value: L("supplierMode", i.supplierMode) });
  if (i.supplierMode !== "self") {
    items.push(
      { label: "Supplier invoices a month", value: L("volume", i.apInvoices) },
      { label: "Payment frequency", value: L("paymentRuns", i.apRuns) },
      { label: "Supplier statement reconciliations", value: i.apStatements ? "Yes" : "No" },
      { label: "Bank accounts used for payments", value: String(i.apBankAccounts) },
    );
  }
  if (i.payroll) items.push({ label: "Employees on payroll", value: String(i.employees) });
  if (i.vat) items.push({ label: "VAT returns", value: L("vatFrequency", i.vatFrequency) });
  if (i.reporting) items.push({ label: "Management reports", value: L("reportFrequency", i.reportFrequency) });
  if (i.cashFlow) items.push({ label: "Cash flow updates", value: L("cashFlowFrequency", i.cashFlowFrequency) });
  return items;
}

/** Compact URL-safe encoding of the answers, used to carry them to /get-a-quote. */
export function encodePackage(i: FinancePackageInputs): string {
  const json = JSON.stringify(i);
  const b64 = typeof window === "undefined" ? Buffer.from(json, "utf8").toString("base64") : btoa(json);
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Decode and validate answers from a URL parameter. Returns null if anything is wrong. */
export function decodePackage(param: string | undefined | null): FinancePackageInputs | null {
  if (!param || param.length > 2000) return null;
  try {
    const b64 = param.replace(/-/g, "+").replace(/_/g, "/");
    const json = typeof window === "undefined" ? Buffer.from(b64, "base64").toString("utf8") : atob(b64);
    const parsed = financePackageSchema.safeParse(JSON.parse(json));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
