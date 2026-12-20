import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function ReceiptsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Accounts", href: "/accounts" },
          { label: "Receipts" },
        ]}
      />
      <PageHeader title="Receipts" description="Cash, bank transfer, cheque, and other local payment methods." />
      <EmptyState title="No receipts" description="Posted receipts update customer outstanding balances." />
    </div>
  );
}
