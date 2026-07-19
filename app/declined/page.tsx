import { StatusListPage } from "@/components/submission/StatusListPage";

export default function DeclinedPage() {
  return (
    <StatusListPage
      title="Declined"
      description="Outside appetite — declined with reasons logged."
      statuses={["declined"]}
    />
  );
}
