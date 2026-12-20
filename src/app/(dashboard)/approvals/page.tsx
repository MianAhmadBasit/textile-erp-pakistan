import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function ApprovalsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/dashboard" }, { label: "Approvals" }]} />
      <PageHeader
        title="Approvals & alerts"
        description="Pending purchase approvals, low-stock, delayed orders, quality fails, and overdue AR/AP alerts."
      />
      <EmptyState
        title="Inbox clear"
        description="Approval rules and alerts populate after operational documents and stock exist. Decisions are audited."
      />
    </div>
  );
}
