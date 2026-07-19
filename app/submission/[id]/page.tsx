import { notFound } from "next/navigation";
import { getSubmission } from "@/lib/mock-data";
import { ExtractionView } from "@/components/submission/ExtractionView";

export default async function SubmissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = getSubmission(id);
  if (!submission?.extractedFields) notFound();
  return <ExtractionView submission={submission} />;
}
