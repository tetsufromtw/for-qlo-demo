"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, FileText, Mail, Table2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusBadge, AITag, SparkIcon } from "@/components/ui/Badge";
import { ConfidenceScore } from "@/components/ui/ConfidenceScore";
import type { Attachment, ExtractedField, Submission } from "@/lib/types";

const SCAN_DURATION_MS = 1600;

const docIcons = {
  email: Mail,
  acord: FileText,
  loss_run: FileText,
  sov: Table2,
  other: FileText,
};

export function ExtractionView({ submission }: { submission: Submission }) {
  const s = submission;
  const fields = s.extractedFields ?? [];

  const [phase, setPhase] = useState<"scanning" | "done">("scanning");
  const [activeDocId, setActiveDocId] = useState(s.attachments[0].id);
  const [hoveredFieldId, setHoveredFieldId] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setPhase("done"), SCAN_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  const hoveredField = fields.find((f) => f.id === hoveredFieldId) ?? null;

  const sections = useMemo(() => {
    const order: ExtractedField["section"][] = [
      "Insured Information",
      "Coverage Request",
      "Operations",
      "Loss History",
    ];
    return order
      .map((name) => ({
        name,
        fields: fields.filter((f) => f.section === name),
      }))
      .filter((g) => g.fields.length > 0);
  }, [fields]);

  function handleFieldHover(field: ExtractedField) {
    setHoveredFieldId(field.id);
    setActiveDocId(field.sourceId);
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/inbox"
          className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-navy"
        >
          <ArrowLeft className="size-4" />
          Inbox
        </Link>
        <div className="h-5 w-px bg-line" />
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="font-sans text-lg font-semibold text-navy">
              {s.insured.name}
            </h1>
            <span className="font-mono text-xs text-slate-400">{s.id}</span>
            <StatusBadge status={s.status} />
          </div>
          <p className="text-xs text-slate-500">
            {s.broker.name} · {s.broker.company} · Received {s.receivedAt}
          </p>
        </div>
        <Link href={`/submission/${s.id}/worksheet`}>
          <Button disabled={phase !== "done"}>
            Confirm &amp; Open Worksheet
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>

      {/* Split pane */}
      <div className="mt-6 grid grid-cols-2 gap-6">
        {/* LEFT — source documents */}
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          {/* Doc tabs */}
          <div className="flex gap-1 border-b border-line bg-surface-subtle px-3 pt-2">
            {s.attachments.map((att) => {
              const Icon = docIcons[att.type];
              const active = att.id === activeDocId;
              return (
                <button
                  key={att.id}
                  onClick={() => setActiveDocId(att.id)}
                  className={clsx(
                    "flex items-center gap-1.5 rounded-t-md border border-b-0 px-3 py-2 text-xs font-medium transition-colors",
                    active
                      ? "border-line bg-surface text-navy"
                      : "border-transparent text-slate-500 hover:text-navy",
                  )}
                >
                  <Icon className="size-3.5" />
                  <span className="max-w-32 truncate">{att.name}</span>
                </button>
              );
            })}
          </div>

          {/* Doc body */}
          <div className="relative h-[560px] overflow-y-auto p-6">
            <SourceDocument
              submission={s}
              attachment={
                s.attachments.find((a) => a.id === activeDocId) ??
                s.attachments[0]
              }
              fields={fields}
              hoveredField={hoveredField}
            />

            {/* Scan animation overlay */}
            <AnimatePresence>
              {phase === "scanning" && (
                <motion.div
                  className="absolute inset-0 bg-surface/60"
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-brand/15 to-transparent"
                    initial={{ top: "-15%" }}
                    animate={{ top: "100%" }}
                    transition={{
                      duration: SCAN_DURATION_MS / 1000,
                      ease: "linear",
                    }}
                  >
                    <div className="absolute inset-x-0 bottom-0 h-px bg-brand/60" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT — extracted fields */}
        <div className="flex h-[610px] flex-col overflow-hidden rounded-lg border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line bg-surface-subtle px-5 py-3">
            <div className="flex items-center gap-2">
              <SparkIcon className="size-4 text-brand" />
              <h2 className="font-sans text-sm font-semibold text-navy">
                {phase === "scanning"
                  ? "Reading documents…"
                  : `${fields.length} fields extracted`}
              </h2>
            </div>
            {phase === "done" && (
              <span className="text-xs text-slate-400">
                Hover a field to see its source
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {phase === "scanning" ? (
              <FieldSkeletons />
            ) : (
              <div className="flex flex-col gap-5">
                {sections.map((group, gi) => (
                  <div key={group.name}>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {group.name}
                    </h3>
                    <div className="mt-2 flex flex-col gap-1">
                      {group.fields.map((field, fi) => (
                        <motion.div
                          key={field.id}
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: gi * 0.25 + fi * 0.08,
                            type: "spring",
                            stiffness: 320,
                            damping: 28,
                          }}
                          onMouseEnter={() => handleFieldHover(field)}
                          onMouseLeave={() => setHoveredFieldId(null)}
                          className={clsx(
                            "flex cursor-default items-center justify-between gap-3 rounded-md border px-3 py-2 transition-colors",
                            hoveredFieldId === field.id
                              ? "border-brand/40 bg-brand-tint"
                              : "border-transparent hover:bg-surface-subtle",
                          )}
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-slate-500">
                              {field.label}
                            </p>
                            <p className="truncate text-sm font-medium text-navy">
                              {field.value}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <ConfidenceScore value={field.confidence} />
                            <AITag />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Low-confidence callout */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="rounded-md border border-warning/30 bg-warning-tint px-3 py-2.5 text-xs text-amber-700"
                >
                  <strong className="font-semibold">1 field</strong> is below
                  the 85% confidence threshold and needs your review. The AI
                  never guesses silently.
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */

function FieldSkeletons() {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="h-9 flex-1 animate-pulse rounded-md bg-surface-muted" />
          <div className="h-4 w-10 animate-pulse rounded bg-surface-muted" />
        </div>
      ))}
    </div>
  );
}

function Snippet({
  text,
  highlighted,
}: {
  text: string;
  highlighted: boolean;
}) {
  return (
    <span
      className={clsx(
        "rounded-sm transition-colors duration-150",
        highlighted && "bg-brand/20 ring-2 ring-brand/40",
      )}
    >
      {text}
    </span>
  );
}

/** Renders the email body with AI-extracted snippets highlightable on hover. */
function EmailDoc({
  submission,
  fields,
  hoveredField,
}: {
  submission: Submission;
  fields: ExtractedField[];
  hoveredField: ExtractedField | null;
}) {
  const body = submission.emailBody ?? "";
  const emailFields = fields.filter((f) => f.sourceId === "att-email");

  // Split the body around each snippet so snippets render as spans.
  const nodes: React.ReactNode[] = [];
  let rest = body;
  let key = 0;
  const remaining = [...emailFields];
  while (rest.length > 0) {
    let earliest: { idx: number; field: ExtractedField } | null = null;
    for (const f of remaining) {
      const idx = rest.indexOf(f.sourceSnippet);
      if (idx !== -1 && (earliest === null || idx < earliest.idx)) {
        earliest = { idx, field: f };
      }
    }
    if (!earliest) {
      nodes.push(rest);
      break;
    }
    nodes.push(rest.slice(0, earliest.idx));
    nodes.push(
      <Snippet
        key={key++}
        text={earliest.field.sourceSnippet}
        highlighted={hoveredField?.id === earliest.field.id}
      />,
    );
    rest = rest.slice(earliest.idx + earliest.field.sourceSnippet.length);
    remaining.splice(remaining.indexOf(earliest.field), 1);
  }

  return (
    <div>
      <div className="border-b border-line pb-3 text-xs text-slate-500">
        <p>
          <span className="font-medium text-navy">From:</span>{" "}
          {submission.broker.name} &lt;{submission.broker.email}&gt;
        </p>
        <p className="mt-0.5">
          <span className="font-medium text-navy">Subject:</span>{" "}
          {submission.emailSubject}
        </p>
      </div>
      <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">
        {nodes}
      </p>
    </div>
  );
}

/** Stylized mock of a structured document (ACORD / loss runs / SOV). */
function StructuredDoc({
  title,
  subtitle,
  fillerBefore,
  fillerAfter,
  fields,
  hoveredField,
}: {
  title: string;
  subtitle: string;
  fillerBefore: string[];
  fillerAfter: string[];
  fields: ExtractedField[];
  hoveredField: ExtractedField | null;
}) {
  return (
    <div className="font-mono text-xs leading-6 text-slate-600">
      <p className="font-sans text-sm font-semibold text-navy">{title}</p>
      <p className="font-sans text-xs text-slate-400">{subtitle}</p>
      <div className="mt-4 flex flex-col gap-1.5">
        {fillerBefore.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {fields.map((f) => (
          <p key={f.id}>
            <Snippet
              text={f.sourceSnippet}
              highlighted={hoveredField?.id === f.id}
            />
          </p>
        ))}
        {fillerAfter.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}

function SourceDocument({
  submission,
  attachment,
  fields,
  hoveredField,
}: {
  submission: Submission;
  attachment: Attachment;
  fields: ExtractedField[];
  hoveredField: ExtractedField | null;
}) {
  const docFields = fields.filter((f) => f.sourceId === attachment.id);

  switch (attachment.type) {
    case "email":
      return (
        <EmailDoc
          submission={submission}
          fields={fields}
          hoveredField={hoveredField}
        />
      );
    case "acord":
      return (
        <StructuredDoc
          title="ACORD 125 (2016/03)"
          subtitle="Commercial Insurance Application — Applicant Information Section"
          fillerBefore={[
            "DATE (MM/DD/YYYY): 07/14/2026",
            "PRODUCER: Marsh McLennan Agency — New York, NY",
            "CARRIER: — · POLICY NUMBER: —",
          ]}
          fillerAfter={[
            "BUSINESS TYPE: LLC · YEARS IN BUSINESS: 9",
            "DESCRIPTION OF OPERATIONS: Craft brewery with two taproom locations…",
          ]}
          fields={docFields}
          hoveredField={hoveredField}
        />
      );
    case "loss_run":
      return (
        <StructuredDoc
          title="Loss Run Report"
          subtitle="Carrier loss history · 2023–2026 · Valued as of 06/30/2026"
          fillerBefore={[
            "INSURED: Hudson Valley Brewing Co., LLC",
            "POLICY: CPP-88214-03 · LINE: GL + PROPERTY",
          ]}
          fillerAfter={[
            "TOTAL INCURRED (3 YRS): $18,400",
            "END OF REPORT",
          ]}
          fields={docFields}
          hoveredField={hoveredField}
        />
      );
    case "sov":
      return (
        <StructuredDoc
          title="Statement of Values"
          subtitle="Property schedule · 2 locations"
          fillerBefore={[
            "LOC 1 · 48 Mill Street, Beacon, NY · BUILDING: $2,400,000",
            "LOC 2 · 12 Depot Road, Kingston, NY · BUILDING: $1,150,000",
            "BPP + EQUIPMENT: $700,000",
          ]}
          fillerAfter={["VALUATION: REPLACEMENT COST · COINSURANCE: 90%"]}
          fields={docFields}
          hoveredField={hoveredField}
        />
      );
    default:
      return null;
  }
}
