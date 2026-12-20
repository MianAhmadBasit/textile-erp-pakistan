import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function PurchaseRequestsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Purchases", href: "/purchases" },
          { label: "Requests" },
        ]}
      />
      <PageHeader title="Purchase requests" description="Internal requisitions before PO creation." />
      <EmptyState title="No purchase requests" description="Store or production teams can raise requests for approval." />
    </div>
  );
}
