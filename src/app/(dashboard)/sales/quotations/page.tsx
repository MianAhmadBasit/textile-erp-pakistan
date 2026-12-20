import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function QuotationsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Sales", href: "/sales" },
          { label: "Quotations" },
        ]}
      />
      <PageHeader title="Quotations" description="Draft quotes before confirming sales orders." />
      <EmptyState title="No quotations" description="Quotations stay editable until confirmed." />
    </div>
  );
}
