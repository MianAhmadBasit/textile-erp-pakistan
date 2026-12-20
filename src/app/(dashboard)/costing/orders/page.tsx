import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function OrderCostingPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Costing", href: "/costing" },
          { label: "Orders" },
        ]}
      />
      <PageHeader title="Order profitability" description="Material + labour + overhead − wastage, tied to production orders." />
      <EmptyState title="No order costs" description="Complete production posts before expecting order cost snapshots." />
    </div>
  );
}
