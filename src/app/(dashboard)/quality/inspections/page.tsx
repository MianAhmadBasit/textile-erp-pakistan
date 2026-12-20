import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function InspectionsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Quality", href: "/quality" },
          { label: "Inspections" },
        ]}
      />
      <PageHeader title="Quality inspections" description="Incoming, in-process, and finished-goods checks." />
      <EmptyState title="No inspections" description="Failed lots can be held in quarantine warehouses." />
    </div>
  );
}
