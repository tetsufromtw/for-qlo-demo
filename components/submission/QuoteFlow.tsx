"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SparkIcon } from "@/components/ui/Badge";
import type { Submission } from "@/lib/types";

const steps = [
  { id: 1, title: "Template", action: "Use GL + Property package" },
  { id: 2, title: "Coverage & limits", action: "Confirm coverage" },
  { id: 3, title: "Premium", action: "Confirm premium" },
  { id: 4, title: "Special terms", action: "Add subjectivities" },
  { id: 5, title: "Compliance check", action: "Looks good" },
  { id: 6, title: "Generate", action: "Generate quote letter" },
];

const complianceItems = [
  "NY-approved policy forms (CG 00 01, CP 00 10)",
  "Amendatory endorsement NY 01 68 attached",
  "Producer license #1084221 verified — active",
  "Quote validity period within NY 30-day rule",
];

export function QuoteFlow({ submission }: { submission: Submission }) {
  const s = submission;
  // step = the next click the user will make (1-indexed). 7 = done.
  const [step, setStep] = useState(1);
  const done = step > 6;

  function advance() {
    setStep((v) => Math.min(v + 1, 7));
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href={`/submission/${s.id}/worksheet`}
          className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-navy"
        >
          <ArrowLeft className="size-4" />
          Worksheet
        </Link>
        <div className="h-5 w-px bg-line" />
        <div className="flex-1">
          <h1 className="font-sans text-lg font-semibold text-navy">
            Quote Letter
          </h1>
          <p className="text-xs text-slate-500">
            {s.insured.name} · {s.linesOfBusiness.join(" + ")}
          </p>
        </div>
        {/* Click counter — making the "six clicks" promise literal */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">
            {done ? "Done in 6 clicks" : `Click ${step} of 6`}
          </span>
          <div className="flex gap-1">
            {steps.map((st) => (
              <div
                key={st.id}
                className={clsx(
                  "h-1.5 w-6 rounded-full transition-colors duration-300",
                  st.id < step ? "bg-brand" : "bg-surface-muted",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-[380px_1fr] gap-6">
        {/* LEFT — stepper */}
        <div className="flex h-fit flex-col gap-2">
          {steps.map((st) => {
            const state =
              st.id < step ? "done" : st.id === step ? "active" : "upcoming";
            return (
              <div
                key={st.id}
                className={clsx(
                  "rounded-lg border transition-all duration-200",
                  state === "active"
                    ? "border-brand/40 bg-surface shadow-card"
                    : "border-line bg-surface",
                  state === "upcoming" && "opacity-50",
                )}
              >
                <div className="flex items-center gap-3 px-4 py-3">
                  <div
                    className={clsx(
                      "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                      state === "done" && "bg-brand text-white",
                      state === "active" && "bg-brand-tint text-brand",
                      state === "upcoming" && "bg-surface-muted text-slate-400",
                    )}
                  >
                    {state === "done" ? <Check className="size-3.5" /> : st.id}
                  </div>
                  <span
                    className={clsx(
                      "flex-1 font-sans text-sm font-medium",
                      state === "active" ? "text-navy" : "text-slate-500",
                    )}
                  >
                    {st.title}
                  </span>
                </div>

                {state === "active" && !done && (
                  <div className="border-t border-line px-4 py-3">
                    <StepDetail step={st.id} />
                    <Button size="sm" className="mt-3 w-full" onClick={advance}>
                      {st.action}
                    </Button>
                  </div>
                )}
              </div>
            );
          })}

          {done && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border border-success/30 bg-success-tint p-4"
            >
              <div className="flex items-center gap-2">
                <div className="flex size-6 items-center justify-center rounded-full bg-success text-white">
                  <Check className="size-3.5" />
                </div>
                <p className="font-sans text-sm font-semibold text-emerald-800">
                  Quote letter ready
                </p>
              </div>
              <p className="mt-2 text-xs leading-5 text-emerald-700">
                From broker email to legally-ready quote:{" "}
                <strong>4 minutes</strong>. The industry average is 60–140
                minutes per submission.
              </p>
              <Button size="sm" className="mt-3 w-full">
                <Send className="size-3.5" />
                Send to {s.broker.name.split(" ")[0]}
              </Button>
            </motion.div>
          )}
        </div>

        {/* RIGHT — live letter preview */}
        <div className="rounded-lg border border-line bg-surface p-10 shadow-card">
          <LetterPreview submission={s} step={step} />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */

function StepDetail({ step }: { step: number }) {
  switch (step) {
    case 1:
      return (
        <p className="text-xs leading-5 text-slate-500">
          <SparkIcon className="mr-1 inline size-3 text-brand" />
          Qlo matched this submission to your{" "}
          <strong className="text-navy">GL + Property package</strong> template
          based on the requested lines and class code.
        </p>
      );
    case 2:
      return (
        <div className="flex flex-col gap-1.5 text-xs text-slate-600">
          <Row k="GL Each Occurrence" v="$1,000,000" />
          <Row k="GL Aggregate" v="$2,000,000" />
          <Row k="Property Blanket Limit" v="$4,250,000" />
          <Row k="Deductible" v="$5,000" />
        </div>
      );
    case 3:
      return (
        <div className="flex flex-col gap-1.5 text-xs text-slate-600">
          <Row k="GL base premium" v="$14,280" />
          <Row k="Property premium" v="$9,860" />
          <Row k="Schedule mod" v="0%" />
          <div className="mt-1 border-t border-line pt-1.5">
            <Row k="Total annual premium" v="$24,140" strong />
          </div>
        </div>
      );
    case 4:
      return (
        <div className="flex flex-col gap-1.5 text-xs leading-5 text-slate-600">
          <label className="flex items-start gap-2">
            <input type="checkbox" defaultChecked className="mt-0.5 accent-brand" />
            Subject to signed liquor liability supplemental (taproom exposure)
          </label>
          <label className="flex items-start gap-2">
            <input type="checkbox" defaultChecked className="mt-0.5 accent-brand" />
            Subject to updated sprinkler certification — Beacon location
          </label>
        </div>
      );
    case 5:
      return (
        <div className="flex flex-col gap-1.5">
          {complianceItems.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="flex items-start gap-2 text-xs leading-5 text-slate-600"
            >
              <Check className="mt-0.5 size-3.5 shrink-0 text-success" />
              {item}
            </motion.div>
          ))}
        </div>
      );
    case 6:
      return (
        <p className="text-xs leading-5 text-slate-500">
          Everything checks out. One more click.
        </p>
      );
    default:
      return null;
  }
}

function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className="flex justify-between">
      <span>{k}</span>
      <span
        className={clsx("tabular", strong ? "font-semibold text-navy" : "")}
      >
        {v}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------- */

function Section({
  visible,
  children,
}: {
  visible: boolean;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LetterPreview({
  submission,
  step,
}: {
  submission: Submission;
  step: number;
}) {
  const s = submission;
  return (
    <div className="mx-auto max-w-xl font-body text-[13px] leading-6 text-slate-700">
      {/* Letterhead */}
      <div className="flex items-center justify-between border-b-2 border-navy pb-4">
        <div className="flex items-center gap-1.5">
          <span className="font-sans text-xl font-semibold text-navy">Qlo</span>
          <span className="mt-1 size-1.5 rounded-full bg-brand" />
          <span className="ml-2 text-xs text-slate-400">
            Specialty Programs, MGA
          </span>
        </div>
        <div className="text-right text-xs text-slate-400">
          <p>Quote No. Q-2026-1147</p>
          <p>July 19, 2026</p>
        </div>
      </div>

      <div className="mt-5">
        <p>
          {s.broker.name}
          <br />
          {s.broker.company}
        </p>
        <p className="mt-4">
          <strong className="text-navy">
            Re: {s.insured.name} — {s.linesOfBusiness.join(" & ")}
          </strong>
          <br />
          Proposed effective {s.effectiveDate}
        </p>
        <p className="mt-4">
          Dear {s.broker.name.split(" ")[0]}, thank you for your submission. We
          are pleased to offer the following indication:
        </p>
      </div>

      {/* Coverage — appears after click 2 */}
      <Section visible={step > 2}>
        <table className="mt-4 w-full border-collapse text-xs">
          <thead>
            <tr className="border-b border-line text-left text-slate-400">
              <th className="py-1.5 font-medium">Coverage</th>
              <th className="py-1.5 text-right font-medium">Limit</th>
            </tr>
          </thead>
          <tbody className="text-slate-600">
            <tr className="border-b border-line/60">
              <td className="py-1.5">General Liability — Each Occurrence</td>
              <td className="py-1.5 text-right tabular">$1,000,000</td>
            </tr>
            <tr className="border-b border-line/60">
              <td className="py-1.5">General Liability — Aggregate</td>
              <td className="py-1.5 text-right tabular">$2,000,000</td>
            </tr>
            <tr className="border-b border-line/60">
              <td className="py-1.5">Commercial Property — Blanket</td>
              <td className="py-1.5 text-right tabular">$4,250,000</td>
            </tr>
            <tr>
              <td className="py-1.5">Property Deductible</td>
              <td className="py-1.5 text-right tabular">$5,000</td>
            </tr>
          </tbody>
        </table>
      </Section>

      {/* Premium — appears after click 3 */}
      <Section visible={step > 3}>
        <div className="mt-4 flex items-center justify-between rounded-md bg-surface-subtle px-4 py-3">
          <span className="font-medium text-navy">Total Annual Premium</span>
          <span className="font-sans text-lg font-semibold text-navy tabular">
            $24,140
          </span>
        </div>
      </Section>

      {/* Subjectivities — appear after click 4 */}
      <Section visible={step > 4}>
        <div className="mt-4">
          <p className="font-medium text-navy">
            This quote is subject to the following:
          </p>
          <ul className="mt-1 list-disc pl-5 text-slate-600">
            <li>Signed liquor liability supplemental (taproom exposure)</li>
            <li>Updated sprinkler certification — Beacon location</li>
          </ul>
        </div>
      </Section>

      {/* Compliance footer — appears after click 5 */}
      <Section visible={step > 5}>
        <p className="mt-4 text-[11px] leading-4 text-slate-400">
          Issued on NY-approved forms CG 00 01 &amp; CP 00 10 with amendatory
          endorsement NY 01 68. This indication is valid for 30 days per New
          York State regulation. Producer license #1084221.
        </p>
      </Section>

      {/* Signature */}
      <div className="mt-6">
        <p>Sincerely,</p>
        <p className="mt-3 font-sans font-semibold text-navy">Jordan Diaz</p>
        <p className="text-xs text-slate-400">
          Senior Underwriter · Qlo Specialty Programs
        </p>
      </div>

      {/* Placeholder shimmer for not-yet-generated sections */}
      {step <= 2 && (
        <div className="mt-6 flex flex-col gap-2">
          <div className="h-3 w-3/4 animate-pulse rounded bg-surface-muted" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-surface-muted" />
          <div className="h-3 w-1/2 animate-pulse rounded bg-surface-muted" />
        </div>
      )}
    </div>
  );
}
