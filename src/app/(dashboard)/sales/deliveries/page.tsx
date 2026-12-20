import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function DeliveriesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Sales", href: "/sales" },
          { label: "Delivery notes" },
        ]}
      />
      <PageHeader title="Delivery notes" description="Goods issue to customers updates stock via the movement ledger." />
      <EmptyState title="No delivery notes" description="Posting a delivery creates stock movements atomically." />
    </div>
  );
}
