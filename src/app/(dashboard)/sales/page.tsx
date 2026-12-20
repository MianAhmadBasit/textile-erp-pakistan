import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function SalesPage() {
  return (
    <ModuleWorkspace
      title="Sales & orders"
      description="Quotations → customer orders → delivery notes → invoices, returns, and customer ledger."
      breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Sales" }]}
      actions={[
        { label: "New quotation", href: "/sales/quotations" },
        { label: "Customers", href: "/sales/parties" },
      ]}
      sections={[
        { title: "Quotations", description: "Customer-specific prices and payment terms.", href: "/sales/quotations" },
        { title: "Sales orders", description: "Order status and delivery tracking.", href: "/sales/orders" },
        { title: "Delivery notes", description: "Dispatch against confirmed orders.", href: "/sales/deliveries" },
        { title: "Invoices", description: "Post to receivable; immutable once posted.", href: "/sales/invoices" },
        { title: "Credit notes", description: "Returns and outstanding adjustments.", href: "/sales/credit-notes" },
        { title: "Customer ledger", description: "Balances reconcile to posted docs.", href: "/reports/customer-ledger" },
      ]}
      emptyTitle="No sales documents yet"
      emptyDescription="Create a customer, then a quotation or sales order. Posted invoices cannot be silently edited — reverse or credit instead."
    />
  );
}
