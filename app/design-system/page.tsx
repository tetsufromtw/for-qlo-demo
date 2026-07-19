import { Button } from "@/components/ui/Button";
import { StatusBadge, TypeBadge, AITag, SparkIcon } from "@/components/ui/Badge";
import { ConfidenceScore } from "@/components/ui/ConfidenceScore";
import type { SubmissionStatus } from "@/lib/types";

const brandColors = [
  { name: "brand", hex: "#FD5215", usage: "CTAs · everything the AI produced" },
  { name: "brand-tint", hex: "#FFF3F0", usage: "AI field backgrounds, hover" },
  { name: "navy", hex: "#0F172A", usage: "Headings, primary text" },
];

const neutralColors = [
  { name: "surface", hex: "#FFFFFF", usage: "Cards, panels" },
  { name: "surface-subtle", hex: "#F8FAFC", usage: "App background" },
  { name: "surface-muted", hex: "#F1F5F9", usage: "Wells, skeletons" },
  { name: "line", hex: "#E2E8F0", usage: "Borders, dividers" },
  { name: "line-input", hex: "#CBD5E1", usage: "Input borders" },
];

const semanticColors = [
  { name: "success", hex: "#10B981", usage: "Ready, compliance pass" },
  { name: "warning", hex: "#F59E0B", usage: "Low confidence, needs info" },
  { name: "destructive", hex: "#E11D48", usage: "Declined, errors" },
];

const statuses: SubmissionStatus[] = [
  "processing",
  "ready",
  "needs_info",
  "in_review",
  "quoted",
  "declined",
];

export default function DesignSystemPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="font-sans text-2xl font-semibold text-navy">
        Design System
      </h1>
      <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
        Tokens sourced from Qlo&apos;s production brand system, extended with
        the component rules an underwriting workstation needs. One rule
        anchors everything:{" "}
        <strong className="text-navy">
          brand orange marks whatever the AI produced
        </strong>{" "}
        — so trust is a visual primitive, not a footnote.
      </p>

      {/* The core rule, demonstrated */}
      <Section title="The orange rule">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg border border-line bg-surface p-5">
            <div className="flex items-center gap-2">
              <SparkIcon className="size-4 text-brand" />
              <span className="font-sans text-sm font-semibold text-navy">
                AI-produced
              </span>
              <AITag />
            </div>
            <label className="mt-3 block">
              <span className="flex items-center justify-between text-xs text-slate-500">
                Named Insured
                <span className="flex items-center gap-1.5">
                  <ConfidenceScore value={99} />
                  <AITag />
                </span>
              </span>
              <input
                readOnly
                value="Hudson Valley Brewing Co., LLC"
                className="mt-1 w-full rounded-md border border-line-input bg-brand-tint/40 px-3 py-2 text-sm text-navy"
              />
            </label>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              Orange tint + tag + confidence score. Every AI value shows its
              provenance and can be edited.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-5">
            <div className="flex items-center gap-2">
              <span className="font-sans text-sm font-semibold text-navy">
                Human-owned
              </span>
              <span className="rounded-sm bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                Manual
              </span>
            </div>
            <label className="mt-3 block">
              <span className="text-xs text-slate-500">Schedule modification</span>
              <input
                readOnly
                value="No modification"
                className="mt-1 w-full rounded-md border border-line-input bg-surface px-3 py-2 text-sm text-navy"
              />
            </label>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              Plain surface, no orange. Judgment fields are never pre-filled —
              the decision stays human.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Color">
        <div className="flex flex-col gap-6">
          <Palette label="Brand" colors={brandColors} />
          <Palette label="Neutrals (slate)" colors={neutralColors} />
          <Palette label="Semantic" colors={semanticColors} />
        </div>
      </Section>

      <Section title="Typography">
        <div className="rounded-lg border border-line bg-surface p-6">
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-xs text-slate-400">
                Poppins Semibold · headings &amp; UI chrome
              </p>
              <p className="mt-1 font-sans text-2xl font-semibold text-navy">
                Underwriting Worksheet
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Inter · body &amp; data</p>
              <p className="mt-1 max-w-lg text-sm leading-6 text-slate-600">
                Solid account: $8.5M in annual sales across two locations, 120
                employees, clean ops. One small slip &amp; fall in &apos;24,
                closed at $18.4K.
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">
                SF Mono, tabular · money, IDs, policy numbers
              </p>
              <p className="mt-1 font-mono text-sm text-navy tabular">
                $24,140 · SUB-2481 · CPP-88214-03
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex items-center gap-3 rounded-lg border border-line bg-surface p-6">
          <Button>Generate Quote</Button>
          <Button variant="secondary">Request Info</Button>
          <Button variant="ghost">Cancel</Button>
          <Button disabled>Processing…</Button>
        </div>
      </Section>

      <Section title="Status badges">
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-surface p-6">
          {statuses.map((s) => (
            <StatusBadge key={s} status={s} />
          ))}
          <div className="mx-2 h-5 w-px bg-line" />
          <TypeBadge type="new" />
          <TypeBadge type="renewal" />
          <TypeBadge type="endorsement" />
        </div>
      </Section>

      <Section title="Confidence">
        <div className="flex items-center gap-8 rounded-lg border border-line bg-surface p-6">
          <div className="flex items-center gap-2">
            <ConfidenceScore value={97} />
            <span className="text-xs text-slate-400">≥ 85% — quiet</span>
          </div>
          <div className="flex items-center gap-2">
            <ConfidenceScore value={74} />
            <span className="text-xs text-slate-400">
              &lt; 85% — flagged for human review, field gets a warning tint
            </span>
          </div>
        </div>
      </Section>

      <Section title="Elevation & radius">
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-md border border-line bg-surface p-4 text-xs text-slate-500">
            radius-md 8px · shadow-ring
            <br />
            inline elements
          </div>
          <div className="rounded-lg border border-line bg-surface p-4 text-xs text-slate-500 shadow-card">
            radius-lg 12px · shadow-card
            <br />
            cards, panels
          </div>
          <div className="rounded-xl border border-line bg-surface p-4 text-xs text-slate-500 shadow-overlay">
            radius-xl 20px · shadow-overlay
            <br />
            modals, popovers
          </div>
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="font-sans text-sm font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Palette({
  label,
  colors,
}: {
  label: string;
  colors: { name: string; hex: string; usage: string }[];
}) {
  return (
    <div>
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <div className="mt-2 grid grid-cols-3 gap-3">
        {colors.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-3 rounded-lg border border-line bg-surface p-3"
          >
            <div
              className="size-10 shrink-0 rounded-md border border-line/60"
              style={{ backgroundColor: c.hex }}
            />
            <div className="min-w-0">
              <p className="font-mono text-xs font-medium text-navy">
                {c.name}
              </p>
              <p className="font-mono text-[10px] text-slate-400">{c.hex}</p>
              <p className="truncate text-[10px] text-slate-400">{c.usage}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
