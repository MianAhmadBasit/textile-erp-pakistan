import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function ReportsPage() {
  return (
    <ModuleWorkspace
      title="Reports & exports"
      description="Consistent report experience: filters, totals, drill-down, PDF/Excel/CSV with company name and generation stamp."
      breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Reports" }]}
      sections={[
        { title: "Trial balance", description: "From posted journals only.", href: "/reports/trial-balance" },
        { title: "Profit & loss", description: "Date-bounded P&L.", href: "/reports/profit-loss" },
        { title: "Balance sheet", description: "As-of statement.", href: "/reports/balance-sheet" },
        { title: "Customer ledger", description: "AR movements and outstanding.", href: "/reports/customer-ledger" },
        { title: "Supplier ledger", description: "AP movements and outstanding.", href: "/reports/supplier-ledger" },
        { title: "Stock valuation", description: "Weighted-average inventory value.", href: "/reports/stock-valuation" },
        { title: "Quality summary", description: "Pass/fail/rework trends.", href: "/reports/quality" },
        { title: "Production variances", description: "Plan vs actual and wastage.", href: "/reports/variances" },
      ]}
      emptyTitle="Reports await posted data"
      emptyDescription="Exports never invent totals. Permission checks run before view and export. Large exports should stream or run as jobs."
    />
  );
}
