import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function PaymentsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Accounts", href: "/accounts" },
          { label: "Payments" },
        ]}
      />
      <PageHeader title="Payments" description="Supplier payments and authorized expenses." />
      <EmptyState title="No payments" description="Link payments to bills when settling payables." />
    </div>
  );
}
