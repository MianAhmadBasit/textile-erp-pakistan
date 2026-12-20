import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function GoodsReceiptsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Purchases", href: "/purchases" },
          { label: "Goods receipts" },
        ]}
      />
      <PageHeader title="Goods receipt notes" description="Receipts update stock balances using weighted-average cost." />
      <EmptyState title="No goods receipts" description="Optional incoming QC can gate acceptance into unrestricted stock." />
    </div>
  );
}
