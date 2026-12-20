import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function AdjustmentsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Inventory", href: "/inventory" },
          { label: "Adjustments" },
        ]}
      />
      <PageHeader title="Stock adjustments" description="Authorized adjustments with reason and audit event." />
      <EmptyState title="No adjustments" description="Use physical counts for cycle-count variances when possible." />
    </div>
  );
}
