import clsx from "clsx";
import type { SubmissionStatus, SubmissionType } from "@/lib/types";

const statusConfig: Record<
  SubmissionStatus,
  { label: string; className: string; dot?: string }
> = {
  processing: {
    label: "Processing",
    className: "bg-brand-tint text-brand",
    dot: "bg-brand animate-pulse",
  },
  ready: {
    label: "Ready for review",
    className: "bg-success-tint text-emerald-700",
    dot: "bg-success",
  },
  needs_info: {
    label: "Needs info",
    className: "bg-warning-tint text-amber-700",
    dot: "bg-warning",
  },
  in_review: {
    label: "In review",
    className: "bg-surface-muted text-slate-600",
    dot: "bg-slate-400",
  },
  quoted: {
    label: "Quoted",
    className: "bg-success-tint text-emerald-700",
    dot: "bg-success",
  },
  declined: {
    label: "Declined",
    className: "bg-rose-50 text-destructive",
    dot: "bg-destructive",
  },
};

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  const config = statusConfig[status];
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium font-sans",
        config.className,
      )}
    >
      {config.dot && (
        <span className={clsx("size-1.5 rounded-full", config.dot)} />
      )}
      {config.label}
    </span>
  );
}

const typeLabels: Record<SubmissionType, string> = {
  new: "New Business",
  renewal: "Renewal",
  endorsement: "Endorsement",
};

export function TypeBadge({ type }: { type: SubmissionType }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-line bg-surface px-2 py-0.5 text-xs font-medium text-slate-600">
      {typeLabels[type]}
    </span>
  );
}

/** Marks a value as AI-generated — brand orange is Qlo's "AI at work" color. */
export function AITag({ label = "AI" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-sm bg-brand-tint px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand">
      <SparkIcon className="size-2.5" />
      {label}
    </span>
  );
}

export function SparkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M8 0l1.9 6.1L16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9L8 0z" />
    </svg>
  );
}
