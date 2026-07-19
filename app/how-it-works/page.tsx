import Link from "next/link";
import { Inbox, ScanSearch, ClipboardList, FileText } from "lucide-react";
import { AITag } from "@/components/ui/Badge";

const steps = [
  {
    icon: Inbox,
    href: "/inbox",
    title: "1 · Inbox",
    body: "Broker emails land here already read. The AI sorts new business from renewals, pulls out the effective date and lines of business, and lists what came attached. All of this happens before anyone opens the email. The orange tags mark what the AI filled in.",
  },
  {
    icon: ScanSearch,
    href: "/submission/SUB-2481",
    title: "2 · Extraction",
    body: "Documents on the left, extracted fields on the right. Hover a field and the sentence it came from lights up in the source. Every field carries a confidence score. Anything under 85% turns yellow and waits for a human to check it. The AI is not allowed to guess quietly.",
  },
  {
    icon: ClipboardList,
    href: "/submission/SUB-2481/worksheet",
    title: "3 · Worksheet",
    body: "AI-filled fields have an orange tint, and every one of them can be edited. Judgment fields like notes, credits and deductibles always start empty, because the AI never touches them. The risk summary on the right lists facts and open questions, then stops. No recommendation. That call belongs to the underwriter.",
  },
  {
    icon: FileText,
    href: "/submission/SUB-2481/quote",
    title: "4 · Quote",
    body: "Six clicks, counted at the top of the screen. The letter builds itself as you go: coverage table, premium, subjectivities, then a compliance check before it can be sent. What used to take an hour of writing and formatting is now a review, not a chore.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="font-sans text-2xl font-semibold text-navy">
        How this workstation works
      </h1>

      <div className="mt-4 flex flex-col gap-4 text-sm leading-6 text-slate-600">
        <p>
          Commercial underwriting runs on email. A mid-size MGA gets hundreds
          of submissions a day, and a lot of them never get quoted. Not because
          the risks are bad, but because reading emails, retyping PDFs and
          formatting quote letters eats the whole day.
        </p>
        <p>
          This workstation goes after that exact problem. The AI does the
          reading, the typing and the drafting. The underwriter keeps the one
          thing that actually needs a human:{" "}
          <strong className="text-navy">the decision.</strong>
        </p>
      </div>

      {/* The flow */}
      <h2 className="mt-10 font-sans text-sm font-semibold uppercase tracking-wide text-slate-400">
        The flow
      </h2>
      <div className="mt-3 flex flex-col gap-3">
        {steps.map((s) => (
          <Link
            key={s.title}
            href={s.href}
            className="group flex gap-4 rounded-lg border border-line bg-surface p-5 transition-all hover:border-line-input hover:shadow-card"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-brand-tint text-brand">
              <s.icon className="size-4.5" strokeWidth={2} />
            </div>
            <div>
              <h3 className="font-sans text-sm font-semibold text-navy group-hover:text-brand">
                {s.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{s.body}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* The one rule */}
      <h2 className="mt-10 font-sans text-sm font-semibold uppercase tracking-wide text-slate-400">
        The one rule
      </h2>
      <div className="mt-3 rounded-lg border border-line bg-surface p-5">
        <p className="text-sm leading-6 text-slate-600">
          One rule holds the whole interface together:{" "}
          <strong className="text-navy">
            if it&apos;s orange, the AI made it.
          </strong>{" "}
          Prefilled fields, tags like <AITag />, confidence scores, source
          highlights. So at any moment you know exactly which part is the
          machine&apos;s work and which part is yours. Trust doesn&apos;t come
          from hiding the AI. It comes from being able to check it.
        </p>
      </div>

      {/* What this is */}
      <h2 className="mt-10 font-sans text-sm font-semibold uppercase tracking-wide text-slate-400">
        What this is
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-500">
        A front-end concept, nothing more. One submission (Hudson Valley
        Brewing Co.) is wired from email to quote letter. The other rows show
        what different queue states look like. There is no backend and no real
        AI behind it — the pipeline is simulated so the interaction design can
        be judged on its own.
      </p>

      <div className="mt-8">
        <Link
          href="/inbox"
          className="font-sans text-sm font-medium text-brand hover:text-brand-hover"
        >
          Start from the inbox →
        </Link>
      </div>
    </div>
  );
}
