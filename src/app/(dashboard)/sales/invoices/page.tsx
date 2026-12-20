import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function InvoicesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Sales", href: "/sales" },
          { label: "Invoices" },
        ]}
      />
      <PageHeader title="Sales invoices" description="Posted invoices are immutable; use credit notes for corrections." />
      <EmptyState title="No invoices" description="Tax rates come from company configuration — never hard-coded." />
    </div>
  );
}
