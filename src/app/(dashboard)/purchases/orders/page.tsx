import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function PurchaseOrdersPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Purchases", href: "/purchases" },
          { label: "Orders" },
        ]}
      />
      <PageHeader title="Purchase orders" description="Pending approval uses company approval rules and audit." />
      <EmptyState title="No purchase orders" description="Approved POs can be received into warehouses." />
    </div>
  );
}
