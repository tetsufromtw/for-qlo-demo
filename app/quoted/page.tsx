import { StatusListPage } from "@/components/submission/StatusListPage";

export default function QuotedPage() {
  return (
    <StatusListPage
      title="Quoted"
      description="Quotes sent and awaiting broker response."
      statuses={["quoted"]}
    />
  );
}
