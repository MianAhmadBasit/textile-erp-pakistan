import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function ChartOfAccountsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Accounts", href: "/accounts" },
          { label: "Chart of accounts" },
        ]}
      />
      <PageHeader title="Chart of accounts" description="Company-specific COA with postable control accounts." />
      <EmptyState title="No accounts" description="Seed a starter COA after company setup, then customize with your accountant." />
    </div>
  );
}
