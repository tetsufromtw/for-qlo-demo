import { StatusListPage } from "@/components/submission/StatusListPage";

export default function InReviewPage() {
  return (
    <StatusListPage
      title="In Review"
      description="Submissions an underwriter is actively working."
      statuses={["in_review"]}
    />
  );
}
