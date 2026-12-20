import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function ProductionOrdersPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Production", href: "/production" },
          { label: "Orders" },
        ]}
      />
      <PageHeader title="Production orders" description="Target quantity, stages, BOM, and completion status." />
      <EmptyState title="No production orders" description="Release an order to start material issues and stage progress." />
    </div>
  );
}
