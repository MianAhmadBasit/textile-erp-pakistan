import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { PRODUCTION_STAGE_TEMPLATES } from "@/lib/production/stage-templates";

export default function ProductionTemplatesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Production", href: "/production" },
          { label: "Templates" },
        ]}
      />
      <PageHeader
        title="Production stage templates"
        description="Provisional templates. Exact factory stages should be confirmed before production rules are finalized."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {PRODUCTION_STAGE_TEMPLATES.map((template) => (
          <Card key={template.code}>
            <CardHeader>
              <CardTitle>{template.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-muted">
                {template.steps.map((step) => (
                  <li key={step.code}>{step.name}</li>
                ))}
              </ol>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
