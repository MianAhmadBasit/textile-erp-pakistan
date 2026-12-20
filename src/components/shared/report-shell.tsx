import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/ui/page-header";

export function ReportShell({
  title,
  description,
  pathLabel,
}: {
  title: string;
  description: string;
  pathLabel: string;
}) {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/dashboard" },
          { label: "Reports", href: "/reports" },
          { label: pathLabel },
        ]}
      />
      <PageHeader
        title={title}
        description={description}
        actions={<Badge variant="muted">CSV / Excel / PDF unlock after rows load</Badge>}
      />
      <div className="mb-6 grid gap-4 rounded-lg border border-border bg-surface p-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="from">From date</Label>
          <Input id="from" type="date" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="to">To date</Label>
          <Input id="to" type="date" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="branch">Branch</Label>
          <Input id="branch" placeholder="All branches" />
        </div>
      </div>
      <EmptyState
        title="No rows for selected filters"
        description="Exports stay disabled until there is reconcilable source data. Generated reports will stamp company name, title, filters, and Asia/Karachi timestamp."
      />
    </div>
  );
}
