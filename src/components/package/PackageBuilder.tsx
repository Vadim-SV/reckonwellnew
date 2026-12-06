"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Banknote, ChartColumn, Check, HandCoins, Receipt, ReceiptText, Wallet } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Choice, NumberField, Toggle, YesNo } from "@/components/calculators/controls";
import {
  buildPackage,
  encodePackage,
  formatGbp,
  isSelected,
  packageLabels,
  packageOptions,
  packageServices,
  TAILORED_LABEL,
  type FinancePackageInputs,
  type PackageServiceKey,
} from "@/lib/scoping/finance-package";
import { cn } from "@/lib/utils";
import { PackageSummary } from "./PackageSummary";

type Set = (patch: Partial<FinancePackageInputs>) => void;

function opts<G extends keyof typeof packageOptions>(group: G) {
  const labels = packageLabels[group] as Record<string, string>;
  return (packageOptions[group] as readonly string[]).map((v) => ({ value: v, label: labels[v] ?? v })) as {
    value: (typeof packageOptions)[G][number];
    label: string;
  }[];
}

const serviceCards: Record<PackageServiceKey, { icon: typeof Receipt; text: string }> = {
  bookkeeping: { icon: Receipt, text: "Transactions recorded and accounts reconciled." },
  creditControl: { icon: HandCoins, text: "Unpaid customer invoices followed up." },
  supplierPayments: { icon: ReceiptText, text: "Supplier bills organised and payment runs prepared." },
  payrollVat: { icon: Banknote, text: "Payroll runs and VAT returns kept on schedule." },
  reporting: { icon: ChartColumn, text: "Regular reports on performance, costs and profit." },
  cashFlow: { icon: Wallet, text: "Expected receipts and commitments kept in view." },
};

const steps = ["Services", "Customer payments", "Supplier payments", "Workload", "Your package"] as const;

function ServicesStep({ v, set }: { v: FinancePackageInputs; set: Set }) {
  const toggle = (key: PackageServiceKey) => {
    const on = !isSelected(v, key);
    if (key === "supplierPayments") set({ supplierMode: on ? "manage-and-prepare" : "self" });
    else if (key === "payrollVat") set({ payroll: on, vat: on });
    else set({ [key]: on } as Partial<FinancePackageInputs>);
  };
  return (
    <fieldset>
      <legend className="text-[15px] font-medium text-ink">Choose everything that applies. You can refine each one next.</legend>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {packageServices.map((s) => {
          const on = isSelected(v, s.key);
          const Icon = serviceCards[s.key].icon;
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(s.key)}
              className={cn(
                "flex min-h-11 items-start gap-4 rounded-card border bg-white p-4 text-left transition-colors",
                on ? "border-navy bg-mist/60 shadow-[inset_0_0_0_1px_var(--color-navy)]" : "border-hairline hover:border-navy/40",
              )}
            >
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors",
                  on ? "bg-navy text-cream" : "bg-mist text-steel",
                )}
              >
                {on ? <Check className="size-5" aria-hidden /> : <Icon className="size-5" aria-hidden />}
              </span>
              <span>
                <span className="block font-medium text-ink">{s.name}</span>
                <span className="mt-0.5 block text-sm text-muted">{serviceCards[s.key].text}</span>
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function CustomerStep({ v, set }: { v: FinancePackageInputs; set: Set }) {
  return (
    <div className="space-y-8">
      <YesNo
        label="Would you like us to chase unpaid customer invoices?"
        value={v.creditControl}
        onChange={(b) => set({ creditControl: b })}
      />
      {v.creditControl && (
        <>
          <Choice label="How many customer invoices do you raise a month?" columns={4} value={v.ccInvoices} onChange={(x) => set({ ccInvoices: x })} options={opts("volume")} />
          <Choice label="Roughly how many invoices are overdue today?" columns={4} value={v.ccOverdue} onChange={(x) => set({ ccOverdue: x })} options={opts("overdue")} />
          <Choice label="How often should we follow up?" columns={3} value={v.ccFollowUp} onChange={(x) => set({ ccFollowUp: x })} options={opts("followUp")} />
          <Choice label="How should we contact your customers?" value={v.ccChannel} onChange={(x) => set({ ccChannel: x })} options={opts("channel")} />
          <Choice label="Automated or personal follow-ups?" columns={3} value={v.ccStyle} onChange={(x) => set({ ccStyle: x })} options={opts("style")} />
          <p className="rounded-card border border-hairline bg-cream px-4 py-3 text-sm leading-relaxed text-muted">
            We follow up in the tone and at the times you agree. Commercial decisions, disputes and any legal action stay with
            you. We can&apos;t guarantee that any amount will be collected, and we don&apos;t provide legal debt recovery.
          </p>
        </>
      )}
    </div>
  );
}

function SupplierStep({ v, set }: { v: FinancePackageInputs; set: Set }) {
  return (
    <div className="space-y-8">
      <Choice
        label="How would you like us to help with supplier payments?"
        value={v.supplierMode}
        onChange={(x) => set({ supplierMode: x })}
        options={opts("supplierMode")}
      />
      {v.supplierMode !== "self" && (
        <>
          <Choice label="How many supplier invoices do you receive a month?" columns={4} value={v.apInvoices} onChange={(x) => set({ apInvoices: x })} options={opts("volume")} />
          <Choice label="How often do you pay suppliers?" columns={3} value={v.apRuns} onChange={(x) => set({ apRuns: x })} options={opts("paymentRuns")} />
          {v.supplierMode !== "inform" && (
            <Toggle
              label="Reconcile supplier statements each month"
              hint="Check your records against what suppliers say you owe."
              checked={v.apStatements}
              onChange={(b) => set({ apStatements: b })}
            />
          )}
          <NumberField label="Bank accounts you pay suppliers from" value={v.apBankAccounts} min={1} max={50} onChange={(n) => set({ apBankAccounts: n })} />
          <p className="rounded-card border border-hairline bg-cream px-4 py-3 text-sm leading-relaxed text-muted">
            We prepare payments; you authorise them. Every payment is approved and released by you from your own bank account
            — we don&apos;t hold or control your funds.
          </p>
        </>
      )}
    </div>
  );
}

function WorkloadStep({ v, set }: { v: FinancePackageInputs; set: Set }) {
  const payrollVat = isSelected(v, "payrollVat");
  return (
    <div className="space-y-8">
      <Choice label="Which accounting software do you use?" columns={3} value={v.software} onChange={(x) => set({ software: x })} options={opts("software")} />
      {v.bookkeeping && (
        <NumberField
          label="Bookkeeping: transactions a month"
          hint="Bank, card and payment-account lines combined. A rough figure is fine."
          value={v.transactionsPerMonth}
          min={0}
          max={100_000}
          step={10}
          onChange={(n) => set({ transactionsPerMonth: n })}
        />
      )}
      {payrollVat && (
        <div className="space-y-6 rounded-card border border-hairline bg-cream/60 p-5">
          <p className="font-medium text-ink">Payroll & VAT</p>
          <Toggle label="Run our payroll" checked={v.payroll} onChange={(b) => set({ payroll: b })} />
          {v.payroll && (
            <NumberField label="Employees on payroll" value={v.employees} min={1} max={10_000} onChange={(n) => set({ employees: n })} />
          )}
          <Toggle label="Prepare and submit our VAT returns" checked={v.vat} onChange={(b) => set({ vat: b })} />
          {v.vat && <Choice label="VAT returns" value={v.vatFrequency} onChange={(x) => set({ vatFrequency: x })} options={opts("vatFrequency")} />}
        </div>
      )}
      {v.reporting && (
        <Choice label="Management reporting: how often?" value={v.reportFrequency} onChange={(x) => set({ reportFrequency: x })} options={opts("reportFrequency")} />
      )}
      {v.cashFlow && (
        <Choice label="Cash flow updates: how often?" value={v.cashFlowFrequency} onChange={(x) => set({ cashFlowFrequency: x })} options={opts("cashFlowFrequency")} />
      )}
      {!v.bookkeeping && !payrollVat && !v.reporting && !v.cashFlow && (
        <p className="text-sm text-muted">No further questions for the services you&apos;ve chosen.</p>
      )}
    </div>
  );
}

/** Live, compact view of the package while the visitor answers. */
function LivePanel({ v }: { v: FinancePackageInputs }) {
  const r = useMemo(() => buildPackage(v), [v]);
  return (
    <div className="overflow-hidden rounded-panel bg-navy text-cream shadow-float" aria-live="polite">
      <div className="p-6 sm:p-7">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-cream/60">Your finance package</p>
        {r.lines.length ? (
          <ul className="mt-4 space-y-3">
            {r.lines.map((l) => (
              <li key={l.key} className="flex items-start justify-between gap-4 border-b border-cream/10 pb-3 text-sm">
                <span className="text-cream">{l.name}</span>
                <span className="tabular shrink-0 text-right text-cream/70">
                  {l.monthly !== null ? `${formatGbp(l.monthly)}/mo` : "Tailored"}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-cream/70">Choose the services you&apos;d like us to handle.</p>
        )}
      </div>
      <div className="border-t border-cream/10 bg-navy-deep/60 px-6 py-5 sm:px-7">
        <p className="text-xs text-cream/60">Indicative monthly fee</p>
        <p className="tabular mt-1 font-display text-3xl">
          {r.indicativeMonthly !== null ? formatGbp(r.indicativeMonthly) : r.lines.length ? TAILORED_LABEL : "—"}
        </p>
        {r.indicativeMonthly !== null && r.tailored.length > 0 && (
          <p className="mt-2 text-xs leading-relaxed text-cream/60">Plus a tailored quotation for {r.tailored.length} service{r.tailored.length === 1 ? "" : "s"}.</p>
        )}
      </div>
    </div>
  );
}

/**
 * Step-by-step outsourced finance package builder. Shows only the questions
 * that apply, then a proposed scope with responsibilities and indicative
 * pricing where an approved calculation exists. "Request my proposal" carries
 * the answers (never personal data) to /get-a-quote in the URL.
 */
export function PackageBuilder({ initial }: { initial: FinancePackageInputs }) {
  const [v, setV] = useState<FinancePackageInputs>(initial);
  const [step, setStep] = useState(0);
  const top = useRef<HTMLHeadingElement>(null);
  const set: Set = (patch) => setV((cur) => ({ ...cur, ...patch }));
  const result = useMemo(() => buildPackage(v), [v]);
  const last = steps.length - 1;

  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => {
      top.current?.scrollIntoView({ block: "start" });
      top.current?.focus({ preventScroll: true });
    });
  };

  const titles = [
    "What would you like us to take care of?",
    "Customer payments",
    "Supplier payments",
    "A little about your workload",
    "Your proposed finance package",
  ];

  return (
    <div>
      <ol className="flex flex-wrap gap-2" aria-label="Steps">
        {steps.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => i < step && go(i)}
              disabled={i > step}
              aria-current={i === step ? "step" : undefined}
              className={cn(
                "flex min-h-10 items-center gap-2 rounded-full border px-3 text-xs font-medium transition-colors sm:text-sm",
                i === step && "border-navy bg-navy text-cream",
                i < step && "border-navy/40 bg-white text-navy hover:border-navy",
                i > step && "border-hairline text-muted",
              )}
            >
              <span className="tabular">{String(i + 1).padStart(2, "0")}</span>
              <span className={cn(i !== step && "hidden sm:inline")}>{s}</span>
            </button>
          </li>
        ))}
      </ol>

      <h2 ref={top} tabIndex={-1} className="mt-8 scroll-mt-28 text-3xl outline-none sm:text-4xl">
        {titles[step]}
      </h2>

      {step < last ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-12">
          <div className="rounded-panel border border-hairline bg-cream p-6 shadow-card sm:p-8">
            {step === 0 && <ServicesStep v={v} set={set} />}
            {step === 1 && <CustomerStep v={v} set={set} />}
            {step === 2 && <SupplierStep v={v} set={set} />}
            {step === 3 && <WorkloadStep v={v} set={set} />}
            <div className="mt-10 flex flex-col-reverse gap-3 border-t border-hairline pt-6 sm:flex-row sm:justify-between">
              {step > 0 ? (
                <Button variant="secondary" onClick={() => go(step - 1)}>
                  <ArrowLeft className="size-4" aria-hidden /> Back
                </Button>
              ) : (
                <span />
              )}
              <Button onClick={() => go(step + 1)}>
                {step === last - 1 ? "See my package" : "Continue"} <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </div>
          <div className="lg:sticky lg:top-28">
            <LivePanel v={v} />
          </div>
        </div>
      ) : (
        <div className="mt-8">
          {result.lines.length ? (
            <>
              <p className="max-w-2xl text-lg leading-relaxed">
                Here&apos;s what we&apos;d take care of, what stays with you and how it&apos;s priced. Send it to us and we&apos;ll
                review it with you before confirming anything.
              </p>
              <div className="mt-8">
                <PackageSummary result={result} />
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={`/get-a-quote?package=${encodePackage(v)}`} size="lg">
                  Request My Proposal <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
                <Button variant="secondary" size="lg" onClick={() => go(0)}>
                  Change my answers
                </Button>
              </div>
            </>
          ) : (
            <div className="rounded-panel border border-hairline bg-cream p-8">
              <p className="text-lg">You haven&apos;t chosen any services yet.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button onClick={() => go(0)}>Choose services</Button>
                <ButtonLink href="/get-a-quote" variant="secondary">
                  Ask us for a tailored quote instead
                </ButtonLink>
              </div>
            </div>
          )}
          <p className="mt-8 text-sm text-muted">
            Want to compare outsourcing with hiring?{" "}
            <Link href="/outsourced-financial-operations#calculator" className="text-steel underline-offset-4 hover:underline">
              Use our outsource-or-hire calculator
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
