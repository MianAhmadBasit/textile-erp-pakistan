import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function BankReconciliationPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Accounts", href: "/accounts" },
          { label: "Bank reconciliation" },
        ]}
      />
      <PageHeader title="Bank reconciliation" description="Compare statement balance to book balance by date." />
      <EmptyState title="No reconciliations" description="Add bank accounts linked to COA cash/bank ledgers first." />
    </div>
  );
}
