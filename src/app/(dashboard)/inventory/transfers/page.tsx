import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function TransfersPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Inventory", href: "/inventory" },
          { label: "Transfers" },
        ]}
      />
      <PageHeader title="Stock transfers" description="Transfer out and in posted together for consistency." />
      <EmptyState title="No transfers" description="Negative stock rules apply to the issuing warehouse." />
    </div>
  );
}
