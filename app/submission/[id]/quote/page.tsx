import { notFound } from "next/navigation";
import { getSubmission } from "@/lib/mock-data";
import { QuoteFlow } from "@/components/submission/QuoteFlow";

export default async function QuotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = getSubmission(id);
  if (!submission?.extractedFields) notFound();
  return <QuoteFlow submission={submission} />;
}
