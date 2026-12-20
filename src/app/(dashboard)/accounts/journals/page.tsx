import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function JournalsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Accounts", href: "/accounts" },
          { label: "Journals" },
        ]}
      />
      <PageHeader title="Journal vouchers" description="Server-side balance check before post; DB trigger reinforces integrity." />
      <EmptyState title="No journals" description="Draft freely; posting locks the entry for ordinary edits." />
    </div>
  );
}
