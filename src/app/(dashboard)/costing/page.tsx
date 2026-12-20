import { CalloutNote } from "@/components/shared/callout-note";
import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function CostingPage() {
  return (
    <div>
      <CalloutNote>
        Costing method is provisionally <strong>weighted average</strong>. Change only after
        qualified accountant approval. Document the method in company settings.
      </CalloutNote>
      <ModuleWorkspace
        title="Costing & management reports"
        description="Material, labour, overhead, wastage, WIP/FG cost, and order profitability."
        breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Costing" }]}
        actions={[{ label: "Order profitability", href: "/costing/orders" }]}
        sections={[
          { title: "Order costing", description: "Actual vs estimated for production orders.", href: "/costing/orders" },
          { title: "Inventory valuation", description: "Weighted-average balances by warehouse.", href: "/inventory/balances" },
          { title: "Variance", description: "Wastage and production variance views.", href: "/reports/variances" },
        ]}
        emptyTitle="No costing snapshots"
        emptyDescription="Snapshots are generated from posted material issues, labour/overhead entries, and production outputs."
      />
    </div>
  );
}
