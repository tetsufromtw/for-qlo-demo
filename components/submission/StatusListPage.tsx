import { SubmissionCard } from "@/components/submission/SubmissionCard";
import { submissions } from "@/lib/mock-data";
import type { SubmissionStatus } from "@/lib/types";

export function StatusListPage({
  title,
  description,
  statuses,
}: {
  title: string;
  description: string;
  statuses: SubmissionStatus[];
}) {
  const items = submissions.filter((s) => statuses.includes(s.status));

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="font-sans text-2xl font-semibold text-navy">{title}</h1>
      <p className="mt-1 text-sm text-slate-500">{description}</p>

      <div className="mt-8 flex flex-col gap-2">
        {items.length > 0 ? (
          items.map((s) => <SubmissionCard key={s.id} submission={s} />)
        ) : (
          <div className="rounded-lg border border-dashed border-line bg-surface px-6 py-16 text-center text-sm text-slate-400">
            Nothing here yet.
          </div>
        )}
      </div>
    </div>
  );
}
