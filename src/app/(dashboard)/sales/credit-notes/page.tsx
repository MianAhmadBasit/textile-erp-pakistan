import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function CreditNotesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Sales", href: "/sales" },
          { label: "Credit notes" },
        ]}
      />
      <PageHeader title="Credit notes" description="Returns and invoice adjustments with audit trail." />
      <EmptyState title="No credit notes" description="Link credit notes to the original invoice when applicable." />
    </div>
  );
}
