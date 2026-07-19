import clsx from "clsx";

/**
 * Confidence below this threshold is flagged for human review.
 * Design rule: the AI never hides uncertainty — it surfaces it.
 */
export const REVIEW_THRESHOLD = 85;

export function ConfidenceScore({ value }: { value: number }) {
  const needsReview = value < REVIEW_THRESHOLD;
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 text-xs font-medium tabular",
        needsReview ? "text-amber-600" : "text-slate-400",
      )}
      title={
        needsReview
          ? `Confidence ${value}% — below ${REVIEW_THRESHOLD}%, please verify`
          : `Confidence ${value}%`
      }
    >
      {needsReview && (
        <svg viewBox="0 0 16 16" fill="currentColor" className="size-3">
          <path d="M8 1l7 13H1L8 1zm0 4.5a.75.75 0 00-.75.75v3a.75.75 0 001.5 0v-3A.75.75 0 008 5.5zm0 6a.9.9 0 100 1.8.9.9 0 000-1.8z" />
        </svg>
      )}
      {value}%
    </span>
  );
}
