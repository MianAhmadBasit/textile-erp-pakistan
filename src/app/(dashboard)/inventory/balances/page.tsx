import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function StockBalancesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Inventory", href: "/inventory" },
          { label: "Balances" },
        ]}
      />
      <PageHeader title="Stock balances" description="Quantity on hand and weighted-average cost by warehouse." />
      <EmptyState title="No balances" description="Balances appear after the first posted receipt or production output." />
    </div>
  );
}
