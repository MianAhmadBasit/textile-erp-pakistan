import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function SalesPartiesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Sales", href: "/sales" },
          { label: "Customers" },
        ]}
      />
      <PageHeader
        title="Customers"
        description="Customer masters with payment terms, credit limit, NTN, and contact fields."
      />
      <EmptyState
        title="No customers"
        description="Add customers before creating quotations or invoices. Validation runs on client and server."
      />
    </div>
  );
}
