"use client";

import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { AlertCircle, Check, FileText, Receipt } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Customer invoices followed up",
    text: "Outstanding invoices reviewed, agreed reminders sent and exceptions escalated to you.",
  },
  {
    title: "Supplier bills organised",
    text: "Incoming bills processed, upcoming commitments monitored and payment schedules prepared for your approval.",
  },
  {
    title: "Accounting records maintained",
    text: "Transactions processed, reconciliations performed and relevant discrepancies reviewed.",
  },
  {
    title: "Financial reporting prepared",
    text: "Agreed monthly reports compiled and the relevant information shared with management.",
  },
  {
    title: "Important issues highlighted",
    text: "Overdue balances, missing information or financial exceptions brought to your attention.",
  },
];

const invoices = [
  { ref: "INV-1047", note: "12 days overdue" },
  { ref: "INV-1052", note: "Due Friday" },
  { ref: "INV-1039", note: "Disputed" },
];

const rows = [
  { payee: "Atlas Logistics", code: "5100 · Carriage", amount: "−£1,365.00" },
  { payee: "Calder & Finch", code: "4000 · Sales", amount: "+£6,300.00" },
  { payee: "Brightline Energy", code: "7200 · Utilities", amount: "−£912.40" },
];

const attention = ["INV-1039 disputed", "Receipt missing: £912.40", "Payment run to approve"];
const bars = [40, 48, 45, 56, 61, 59, 68, 74];

/** The visual for a given step (0–4). Each step adds to what came before. */
function Scene({ step, reduce }: { step: number; reduce: boolean }) {
  const ease = [0.22, 1, 0.36, 1] as const;
  const d = reduce ? 0 : 0.5;
  return (
    <div className="relative overflow-hidden rounded-panel border border-hairline bg-white p-4 shadow-float sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">March · illustrative example</p>
        <p className="tabular text-[11px] text-muted">
          Step {step + 1} of {steps.length}
        </p>
      </div>

      {/* 1. Customer invoices */}
      <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
        {invoices.map((inv, i) => {
          const disputed = inv.note === "Disputed";
          return (
            <motion.span
              key={inv.ref}
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: d, delay: reduce ? 0 : i * 0.08, ease }}
              className={cn(
                "items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px]",
                i === 2 ? "hidden sm:flex" : "flex",
                disputed ? "border-negative/40 bg-negative-light/60 text-ink" : "border-hairline bg-cream text-muted",
              )}
            >
              <FileText className="size-3.5" aria-hidden />
              {inv.ref}
              <span className="text-muted">· {disputed ? "Disputed — with you" : "Reminder sent"}</span>
              {!disputed && <Check className="size-3 text-positive" strokeWidth={3} aria-hidden />}
            </motion.span>
          );
        })}
      </div>

      {/* 2. Supplier bills → payment run for approval */}
      <motion.div
        initial={false}
        animate={{ opacity: step >= 1 ? 1 : 0.2 }}
        transition={{ duration: d, ease }}
        className="mt-3 flex items-center gap-3 rounded-card border border-hairline bg-cream/60 px-3 py-2.5 text-[12px]"
      >
        <Receipt className="size-4 shrink-0 text-steel" aria-hidden />
        <span className="min-w-0 flex-1 truncate text-ink">
          {step >= 1 ? "Payment run · 14 bills · £18,420" : "Supplier bills arriving"}
        </span>
        <span
          className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-[11px] transition-colors duration-500",
            step >= 1 ? "bg-navy text-cream" : "bg-white text-muted",
          )}
        >
          {step >= 1 ? "Awaiting your approval" : "Queued"}
        </span>
      </motion.div>

      {/* 3. Ledger */}
      <div className="mt-3 space-y-1.5">
        {rows.map((r, i) => {
          const shown = step >= 2;
          return (
            <motion.div
              key={r.payee}
              initial={false}
              animate={{ opacity: shown ? 1 : 0.2, x: shown ? 0 : -10 }}
              transition={{ duration: d, delay: reduce || !shown ? 0 : i * 0.07, ease }}
              className={cn(
                "items-center gap-3 rounded-xs px-3 py-1.5 text-[12px] transition-colors duration-500 sm:py-2",
                i === 2 ? "hidden sm:flex" : "flex",
                shown ? "bg-positive-light/55" : "bg-cream/70",
              )}
            >
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-full border transition-all duration-500",
                  shown ? "border-positive bg-positive text-white" : "border-hairline bg-white",
                )}
              >
                {shown && <Check className="size-2.5" strokeWidth={3} aria-hidden />}
              </span>
              <span className="min-w-0 flex-1 truncate text-ink">{r.payee}</span>
              <span className={cn("hidden truncate text-muted transition-opacity sm:block", shown ? "opacity-100" : "opacity-0")}>{r.code}</span>
              <span className="tabular shrink-0 text-ink">{r.amount}</span>
            </motion.div>
          );
        })}
      </div>

      {/* 4. Report */}
      <motion.div
        initial={false}
        animate={{ opacity: step >= 3 ? 1 : 0.15 }}
        transition={{ duration: d }}
        className="mt-3 grid grid-cols-[auto_1fr] items-end gap-4 rounded-card bg-navy p-3 text-cream sm:p-4"
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-cream/60">Net profit</p>
          <p className="tabular font-display text-2xl">{step >= 3 ? "£36,250" : "—"}</p>
          <p className="text-[10px] text-cream/60">Cash £248,310</p>
        </div>
        <div className="flex h-10 items-end gap-1 sm:h-14">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-t-[2px] bg-steel-light"
              initial={false}
              animate={{ height: step >= 3 ? `${h}%` : "6%" }}
              transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : i * 0.05, ease }}
            />
          ))}
        </div>
      </motion.div>

      {/* 5. Needs your attention */}
      <motion.div
        initial={false}
        animate={{ opacity: step >= 4 ? 1 : 0, height: step >= 4 ? "auto" : 0 }}
        transition={{ duration: d, ease }}
        className="overflow-hidden"
      >
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-card border border-negative/30 bg-white px-3 py-2.5">
          <AlertCircle className="size-4 text-negative" aria-hidden />
          <span className="text-[12px] font-medium text-ink">Needs your attention</span>
          {attention.map((c, i) => (
            <span key={c} className={cn("items-center rounded-full bg-cream px-2 py-0.5 text-[11px] text-muted", i === 2 ? "flex" : "hidden sm:flex")}>
              {c}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Five-step monthly operations workflow (illustrative) driven by scroll position. The visual is sticky
 * while the steps scroll past; scrolling back up reverses the sequence.
 * No scroll hijacking — the page scrolls normally.
 */
export function FinanceWorkflow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = Boolean(usePrefersReducedMotion());
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.3", "end 0.8"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.max(0, Math.min(steps.length - 1, Math.floor(p * steps.length)));
    setActive((cur) => (cur === next ? cur : next));
  });

  const step = reduce ? steps.length - 1 : active;

  return (
    <div ref={ref} className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      {/* Sticky visual (above the steps on mobile, beside them on desktop) */}
      <div className="sticky top-16 z-10 -mx-4 min-w-0 bg-mist/95 px-4 pt-3 pb-4 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:top-28 lg:order-2 lg:mx-0 lg:self-start lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <div role="img" aria-label={`Illustrative example of a month of finance operations, currently showing: ${steps[step].title}.`}>
          <Scene step={step} reduce={reduce} />
        </div>
      </div>

      <ol className="lg:order-1">
        {steps.map((s, i) => {
          const isActive = i === step || reduce;
          const done = i < step;
          return (
            <li key={s.title} className="flex min-h-[38vh] gap-5 py-6 lg:min-h-[52vh] lg:items-center">
              <span
                className={cn(
                  "tabular flex size-11 shrink-0 items-center justify-center rounded-full border font-display text-lg transition-colors duration-500",
                  isActive ? "border-navy bg-navy text-cream" : done ? "border-navy/40 bg-white text-navy" : "border-hairline bg-white text-muted",
                )}
              >
                {done ? <Check className="size-4" strokeWidth={3} aria-hidden /> : String(i + 1).padStart(2, "0")}
              </span>
              <div className={cn("transition-opacity duration-500", isActive ? "opacity-100" : "opacity-45")}>
                <Eyebrow>{String(i + 1).padStart(2, "0")}</Eyebrow>
                <h3 className="mt-2 text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
