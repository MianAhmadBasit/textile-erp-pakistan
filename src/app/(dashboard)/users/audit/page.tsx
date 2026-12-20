import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function AuditPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Users", href: "/users" },
          { label: "Audit" },
        ]}
      />
      <PageHeader
        title="Audit history"
        description="Protected audit_events — ordinary users cannot update or delete rows."
      />
      <EmptyState
        title="No audit events"
        description="Sensitive actions (create, update, approve, post, reverse, cancel) write here with actor, timestamp, and summary."
      />
    </div>
  );
}
