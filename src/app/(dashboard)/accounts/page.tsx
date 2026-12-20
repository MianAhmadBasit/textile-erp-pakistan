import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function AccountsPage() {
  return (
    <ModuleWorkspace
      title="Accounts & finance"
      description="Chart of accounts, double-entry journals, cash/bank, receipts/payments, AR/AP, and statements. Tax rates are configurable."
      breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Accounts" }]}
      actions={[
        { label: "Journals", href: "/accounts/journals" },
        { label: "Chart of accounts", href: "/accounts/coa" },
      ]}
      sections={[
        { title: "Chart of accounts", description: "Assets, liabilities, equity, income, expense.", href: "/accounts/coa" },
        { title: "Journal vouchers", description: "Must balance before posting.", href: "/accounts/journals" },
        { title: "Receipts", description: "Customer collections.", href: "/accounts/receipts" },
        { title: "Payments", description: "Supplier and expense payments.", href: "/accounts/payments" },
        { title: "Bank reconciliation", description: "Match statement to books.", href: "/accounts/bank-reconciliation" },
        { title: "Tax configuration", description: "No hard-coded rates.", href: "/settings/tax" },
      ]}
      emptyTitle="No financial postings yet"
      emptyDescription="Posted journals are immutable. Reverse with a linked reversing entry. Do not claim FBR compliance without local accountant review."
    />
  );
}
