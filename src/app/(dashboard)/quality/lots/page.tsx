import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function LotQualityPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Quality", href: "/quality" },
          { label: "Lot history" },
        ]}
      />
      <PageHeader title="Lot / batch quality history" description="Inspection timeline per lot for traceability." />
      <EmptyState title="No lot history" description="Enable track_lots on items that require batch control." />
    </div>
  );
}
