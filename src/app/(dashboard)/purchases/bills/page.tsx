import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function SupplierBillsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Purchases", href: "/purchases" },
          { label: "Supplier bills" },
        ]}
      />
      <PageHeader title="Supplier bills" description="Posted bills feed payables and supplier ledger." />
      <EmptyState title="No supplier bills" description="Match bills to goods receipts where required by your process." />
    </div>
  );
}
