import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function ItemsPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Inventory", href: "/inventory" },
          { label: "Items" },
        ]}
      />
      <PageHeader title="Items" description="Product masters with UoM, reorder level, and optional lot tracking." />
      <EmptyState title="No items" description="Create UoM and categories first, then add yarn, fabric, dyes, and finished goods." />
    </div>
  );
}
