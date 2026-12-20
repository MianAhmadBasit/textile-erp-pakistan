import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function DebitNotesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Purchases", href: "/purchases" },
          { label: "Debit notes" },
        ]}
      />
      <PageHeader title="Debit notes" description="Purchase returns and price deductions." />
      <EmptyState title="No debit notes" description="Stock returns post issue movements with a source document." />
    </div>
  );
}
