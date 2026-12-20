import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export type WorkspaceAction = {
  label: string;
  href: string;
};

export type WorkspaceSection = {
  title: string;
  description: string;
  status?: string;
  href?: string;
};

export function ModuleWorkspace({
  title,
  description,
  breadcrumbs,
  actions,
  sections,
  emptyTitle,
  emptyDescription,
}: {
  title: string;
  description: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  actions?: WorkspaceAction[];
  sections: WorkspaceSection[];
  emptyTitle: string;
  emptyDescription: string;
}) {
  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />
      <PageHeader
        title={title}
        description={description}
        actions={
          actions?.length
            ? actions.map((action) => (
                <Link key={action.href} href={action.href}>
                  <Button variant={action === actions[0] ? "teal" : "outline"}>{action.label}</Button>
                </Link>
              ))
            : undefined
        }
      />
      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => (
          <Card key={section.title}>
            <CardHeader className="flex flex-row items-start justify-between gap-2">
              <CardTitle>{section.title}</CardTitle>
              {section.status ? <Badge variant="muted">{section.status}</Badge> : null}
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted">{section.description}</p>
              {section.href ? (
                <Link href={section.href} className="text-sm font-medium text-teal hover:underline">
                  Open
                </Link>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
      <EmptyState title={emptyTitle} description={emptyDescription} />
    </div>
  );
}
