import Link from "next/link";
import { notFound } from "next/navigation";
import clsx from "clsx";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Pencil,
  TriangleAlert,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusBadge, AITag, SparkIcon } from "@/components/ui/Badge";
import { ConfidenceScore } from "@/components/ui/ConfidenceScore";
import { getSubmission } from "@/lib/mock-data";
import type { ExtractedField } from "@/lib/types";

const sectionOrder: ExtractedField["section"][] = [
  "Insured Information",
  "Coverage Request",
  "Operations",
  "Loss History",
];

const appetiteChecks = [
  { label: "Class code 312120 within program appetite", pass: true },
  { label: "TIV under $10M per-location limit", pass: true },
  { label: "Loss ratio well below 40% threshold", pass: true },
  { label: "NY liquor liability — confirm taproom exposure", pass: false },
];

export default async function WorksheetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const s = getSubmission(id);
  if (!s?.extractedFields) notFound();

  const sections = sectionOrder
    .map((name) => ({
      name,
      fields: s.extractedFields!.filter((f) => f.section === name),
    }))
    .filter((g) => g.fields.length > 0);

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href={`/submission/${s.id}`}
          className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-navy"
        >
          <ArrowLeft className="size-4" />
          Extraction
        </Link>
        <div className="h-5 w-px bg-line" />
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-sans text-lg font-semibold text-navy">
              Underwriting Worksheet
            </h1>
            <span className="font-mono text-xs text-slate-400">{s.id}</span>
            <StatusBadge status="in_review" />
          </div>
          <p className="text-xs text-slate-500">
            {s.insured.name} · {s.linesOfBusiness.join(" + ")} · Eff.{" "}
            {s.effectiveDate}
          </p>
        </div>
        <Link href={`/submission/${s.id}/quote`}>
          <Button>
            Generate Quote
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-[1fr_340px] gap-6">
        {/* LEFT — worksheet form */}
        <div className="flex flex-col gap-6">
          {sections.map((group) => (
            <section
              key={group.name}
              className="rounded-lg border border-line bg-surface p-5"
            >
              <h2 className="font-sans text-sm font-semibold text-navy">
                {group.name}
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {group.fields.map((f) => (
                  <Field key={f.id} field={f} />
                ))}
              </div>
            </section>
          ))}

          {/* Manual-entry section — the underwriter's own judgment */}
          <section className="rounded-lg border border-line bg-surface p-5">
            <div className="flex items-center gap-2">
              <h2 className="font-sans text-sm font-semibold text-navy">
                Underwriter Assessment
              </h2>
              <span className="inline-flex items-center gap-1 rounded-sm bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                <Pencil className="size-2.5" />
                Manual
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Qlo never fills these. Judgment stays human.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <label className="col-span-2 block">
                <span className="text-xs text-slate-500">Notes</span>
                <textarea
                  rows={3}
                  placeholder="Risk observations, subjectivities, referral notes…"
                  className="mt-1 w-full rounded-md border border-line-input bg-surface px-3 py-2 text-sm text-navy placeholder:text-slate-300 focus:border-brand focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-xs text-slate-500">
                  Schedule modification
                </span>
                <select
                  defaultValue="0"
                  className="mt-1 w-full rounded-md border border-line-input bg-surface px-3 py-2 text-sm text-navy focus:border-brand focus:outline-none"
                >
                  <option value="-10">−10% credit</option>
                  <option value="-5">−5% credit</option>
                  <option value="0">No modification</option>
                  <option value="5">+5% debit</option>
                  <option value="10">+10% debit</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs text-slate-500">Property deductible</span>
                <select
                  defaultValue="5000"
                  className="mt-1 w-full rounded-md border border-line-input bg-surface px-3 py-2 text-sm text-navy focus:border-brand focus:outline-none"
                >
                  <option value="2500">$2,500</option>
                  <option value="5000">$5,000</option>
                  <option value="10000">$10,000</option>
                </select>
              </label>
            </div>
          </section>
        </div>

        {/* RIGHT — risk summary rail */}
        <aside className="flex h-fit flex-col gap-4">
          <div className="rounded-lg border border-line bg-surface p-5">
            <div className="flex items-center gap-2">
              <SparkIcon className="size-4 text-brand" />
              <h2 className="font-sans text-sm font-semibold text-navy">
                Risk Summary
              </h2>
              <AITag />
            </div>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm leading-5 text-slate-600">
              <li>
                9-year-old craft brewery, $8.5M revenue across 2 NY locations,
                120 employees.
              </li>
              <li>
                Single closed claim in 3 years ($18.4K slip &amp; fall) — loss
                ratio ≈ 0.4%.
              </li>
              <li>
                ~35% taproom revenue introduces on-premise liquor exposure not
                explicitly quantified in the application.
              </li>
              <li>
                Property schedule is concentrated: 56% of TIV at the Beacon
                location.
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5">
            <h2 className="font-sans text-sm font-semibold text-navy">
              Appetite Check
            </h2>
            <ul className="mt-3 flex flex-col gap-2">
              {appetiteChecks.map((c) => (
                <li key={c.label} className="flex items-start gap-2 text-sm">
                  {c.pass ? (
                    <Check className="mt-0.5 size-4 shrink-0 text-success" />
                  ) : (
                    <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warning" />
                  )}
                  <span
                    className={clsx(
                      "leading-5",
                      c.pass ? "text-slate-600" : "font-medium text-amber-700",
                    )}
                  >
                    {c.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* The product thesis, stated in the UI itself */}
          <p className="px-1 text-xs leading-5 text-slate-400">
            Qlo surfaces the facts and flags the gaps.{" "}
            <span className="font-medium text-slate-500">
              The decision is yours.
            </span>
          </p>
        </aside>
      </div>
    </div>
  );
}

function Field({ field }: { field: ExtractedField }) {
  return (
    <label className="block">
      <span className="flex items-center justify-between text-xs text-slate-500">
        {field.label}
        <span className="flex items-center gap-1.5">
          <ConfidenceScore value={field.confidence} />
          <AITag />
        </span>
      </span>
      <input
        defaultValue={field.value}
        className={clsx(
          "mt-1 w-full rounded-md border px-3 py-2 text-sm text-navy focus:border-brand focus:outline-none",
          field.confidence < 85
            ? "border-warning/50 bg-warning-tint"
            : "border-line-input bg-brand-tint/40",
        )}
      />
    </label>
  );
}
