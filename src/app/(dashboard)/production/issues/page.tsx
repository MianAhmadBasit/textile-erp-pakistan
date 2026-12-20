import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function MaterialIssuesPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Production", href: "/production" },
          { label: "Material issues" },
        ]}
      />
      <PageHeader title="Material issues & returns" description="Posted issues create production_out stock movements." />
      <EmptyState title="No material issues" description="Negative stock rules apply unless the company explicitly allows overrides." />
    </div>
  );
}
