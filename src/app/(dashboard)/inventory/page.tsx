import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function InventoryPage() {
  return (
    <ModuleWorkspace
      title="Inventory & warehouse"
      description="Multi-warehouse stock, lots, transfers, adjustments, counts. Negative stock blocked by default."
      breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Inventory" }]}
      actions={[
        { label: "Items", href: "/inventory/items" },
        { label: "Stock ledger", href: "/inventory/ledger" },
      ]}
      sections={[
        { title: "Items", description: "Yarn, fabric, chemicals, FG, consumables.", href: "/inventory/items" },
        { title: "Stock balances", description: "On-hand by warehouse and lot.", href: "/inventory/balances" },
        { title: "Stock ledger", description: "Every movement with source document.", href: "/inventory/ledger" },
        { title: "Transfers", description: "Warehouse-to-warehouse with audit.", href: "/inventory/transfers" },
        { title: "Adjustments", description: "Authorized reasons required.", href: "/inventory/adjustments" },
        { title: "Physical counts", description: "Count and reconcile to ledger.", href: "/inventory/counts" },
      ]}
      emptyTitle="No stock movements yet"
      emptyDescription="Receive goods via purchase GRN or production output. Balances always reconcile to stock_movements."
    />
  );
}
