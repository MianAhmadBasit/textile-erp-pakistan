import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function PurchasesPage() {
  return (
    <ModuleWorkspace
      title="Purchase & procurement"
      description="Purchase requests → orders (with approval) → GRN → supplier bills, returns, and supplier ledger."
      breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Purchases" }]}
      actions={[
        { label: "New purchase order", href: "/purchases/orders" },
        { label: "Suppliers", href: "/purchases/suppliers" },
      ]}
      sections={[
        { title: "Purchase requests", description: "Internal demand before buying.", href: "/purchases/requests" },
        { title: "Purchase orders", description: "Approval workflow by amount/role.", href: "/purchases/orders" },
        { title: "Goods receipts", description: "Receive into warehouse with lots.", href: "/purchases/receipts" },
        { title: "Supplier bills", description: "Post payables from receipts.", href: "/purchases/bills" },
        { title: "Debit notes", description: "Purchase returns and deductions.", href: "/purchases/debit-notes" },
        { title: "Supplier ledger", description: "Outstanding and ageing.", href: "/reports/supplier-ledger" },
      ]}
      emptyTitle="No purchase documents yet"
      emptyDescription="Create a supplier and purchase order. Receiving stock always writes stock_movements — never a bare balance update."
    />
  );
}
