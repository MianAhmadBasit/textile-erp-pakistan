import { ModuleWorkspace } from "@/components/shared/module-workspace";
import { PRODUCTION_STAGE_TEMPLATES } from "@/lib/production/stage-templates";

export default function ProductionPage() {
  return (
    <ModuleWorkspace
      title="Textile production"
      description="Configurable stages with material issue/return, output, wastage, scrap, and downtime. Confirm your factory flow before locking stages."
      breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Production" }]}
      actions={[
        { label: "Production orders", href: "/production/orders" },
        { label: "Stage templates", href: "/production/templates" },
      ]}
      sections={[
        { title: "Production orders", description: "Plan, release, and complete orders.", href: "/production/orders" },
        { title: "Stage templates", description: `${PRODUCTION_STAGE_TEMPLATES.length} built-in templates ready to seed.`, href: "/production/templates" },
        { title: "Material issues", description: "Issue/return components to orders.", href: "/production/issues" },
        { title: "Outputs & wastage", description: "Record FG output and scrap.", href: "/production/outputs" },
      ]}
      emptyTitle="No production orders"
      emptyDescription="Pick a stage template (weaving, knitting, dyeing/finishing, or garments), set BOM, issue materials, then record output."
    />
  );
}
