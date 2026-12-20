import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function TaxSettingsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Settings", href: "/settings" },
          { label: "Tax" },
        ]}
      />
      <PageHeader
        title="Tax configuration"
        description="Rates are company-configurable. Do not hard-code. Legal/FBR compliance requires accountant review."
      />
      <EmptyState
        title="No tax rates configured"
        description="Add named rates (for example sales tax) when your accountant confirms the treatment for your mill."
      />
    </div>
  );
}
