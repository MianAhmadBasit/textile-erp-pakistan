import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function QualityPage() {
  return (
    <ModuleWorkspace
      title="Quality control"
      description="Incoming, in-process, and finished inspections with defects, rework, and lot history."
      breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Quality" }]}
      actions={[{ label: "New inspection", href: "/quality/inspections" }]}
      sections={[
        { title: "Inspections", description: "Record pass, fail, or rework.", href: "/quality/inspections" },
        { title: "Lot quality history", description: "Traceability by lot/batch.", href: "/quality/lots" },
        { title: "Quality reports", description: "Rejection trends and filters.", href: "/reports/quality" },
      ]}
      emptyTitle="No inspections yet"
      emptyDescription="Link inspections to GRNs or production orders for full traceability."
    />
  );
}
