import { SubmissionCard } from "@/components/submission/SubmissionCard";
import { submissions, inboxMetrics } from "@/lib/mock-data";

export default function InboxPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-sans text-2xl font-semibold text-navy">
            Submission Inbox
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Every broker email, already read, classified, and ready to work.
          </p>
        </div>
      </div>

      {/* Metrics — the throughput story in three numbers */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        {inboxMetrics.map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-line bg-surface px-5 py-4"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {m.label}
            </p>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="font-sans text-2xl font-semibold text-navy tabular">
                {m.value}
              </span>
              {m.note && (
                <span className="text-xs font-medium text-brand">{m.note}</span>
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Submission list — active queue only; quoted/declined live in their own views */}
      <div className="mt-8 flex flex-col gap-2">
        {submissions
          .filter((s) =>
            ["processing", "ready", "needs_info"].includes(s.status),
          )
          .map((s) => (
            <SubmissionCard key={s.id} submission={s} />
          ))}
      </div>
    </div>
  );
}
