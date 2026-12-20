import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function ProductionOutputsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Production", href: "/production" },
          { label: "Outputs" },
        ]}
      />
      <PageHeader title="Outputs, wastage & scrap" description="Finished goods receipts update inventory; wastage is recorded explicitly." />
      <EmptyState title="No outputs recorded" description="Output quantities feed costing snapshots and plan-vs-actual reports." />
    </div>
  );
}
