import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function SalesOrdersPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Sales", href: "/sales" },
          { label: "Orders" },
        ]}
      />
      <PageHeader title="Sales orders" description="Track confirmation, delivery, and closure." />
      <EmptyState title="No sales orders" description="Convert a quotation or create an order directly." />
    </div>
  );
}
