import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function SuppliersPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Purchases", href: "/purchases" },
          { label: "Suppliers" },
        ]}
      />
      <PageHeader title="Suppliers" description="Supplier masters for procurement and payables." />
      <EmptyState title="No suppliers" description="Add suppliers before raising purchase orders." />
    </div>
  );
}
