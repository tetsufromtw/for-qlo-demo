import Link from "next/link";
import { Paperclip, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge, TypeBadge, AITag } from "@/components/ui/Badge";
import type { Submission } from "@/lib/types";

export function SubmissionCard({ submission }: { submission: Submission }) {
  const s = submission;
  const clickable = s.status === "ready";

  const body = (
    <Card
      interactive={clickable}
      className="group flex items-center gap-4 px-5 py-4"
    >
      {/* Broker avatar */}
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted font-sans text-sm font-semibold text-slate-600">
        {s.broker.initials}
      </div>

      {/* Main info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate font-sans text-sm font-semibold text-navy">
            {s.insured.name}
          </span>
          <TypeBadge type={s.type} />
        </div>
        <p className="mt-0.5 truncate text-sm text-slate-500">
          {s.emailSubject}
        </p>
        <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-400">
          <span>
            {s.broker.name} · {s.broker.company}
          </span>
          <span className="flex items-center gap-1">
            <Paperclip className="size-3" />
            {s.attachments.length}
          </span>
        </div>
      </div>

      {/* AI-read metadata — orange = extracted by Qlo's AI */}
      <div className="hidden shrink-0 flex-col items-end gap-1 lg:flex">
        <div className="flex items-center gap-1.5">
          <AITag />
          <span className="text-xs font-medium text-slate-600">
            Eff. {s.effectiveDate}
          </span>
        </div>
        <span className="text-xs text-slate-400">
          {s.linesOfBusiness.join(" + ")}
        </span>
      </div>

      {/* Status */}
      <div className="flex w-36 shrink-0 flex-col items-end gap-1">
        <StatusBadge status={s.status} />
        <span className="text-xs text-slate-400">{s.receivedAt}</span>
      </div>

      {clickable && (
        <ArrowRight className="size-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
      )}
    </Card>
  );

  return clickable ? (
    <Link href={`/submission/${s.id}`}>{body}</Link>
  ) : (
    body
  );
}
