import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function StockLedgerPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Inventory", href: "/inventory" },
          { label: "Ledger" },
        ]}
      />
      <PageHeader title="Stock ledger" description="Traceable movements with source document type and id." />
      <EmptyState title="No movements" description="Filter by date, warehouse, and item once data exists. Exports respect the same filters." />
    </div>
  );
}
