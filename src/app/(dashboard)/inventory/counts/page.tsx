import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function PhysicalCountsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Inventory", href: "/inventory" },
          { label: "Physical counts" },
        ]}
      />
      <PageHeader title="Physical stock counts" description="Count sheets reconcile to ledger balances." />
      <EmptyState title="No counts" description="Posting a count creates adjustment movements for variances." />
    </div>
  );
}
