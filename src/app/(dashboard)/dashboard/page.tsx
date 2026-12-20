import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { NAV_ITEMS } from "@/lib/permissions/modules";

const KPI_CARDS = [
  { title: "Sales", href: "/sales", note: "No posted invoices in range" },
  { title: "Purchases", href: "/purchases", note: "No posted bills in range" },
  { title: "Receivables", href: "/accounts", note: "Unavailable until ledgers post" },
  { title: "Payables", href: "/accounts", note: "Unavailable until ledgers post" },
  { title: "Cash & bank", href: "/accounts", note: "Unavailable until accounts open" },
  { title: "Stock alerts", href: "/inventory", note: "No low-stock items yet" },
  { title: "Production", href: "/production", note: "No open production orders" },
  { title: "Quality", href: "/quality", note: "No inspections recorded" },
];

export default function DashboardPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/dashboard" }, { label: "Dashboard" }]} />
      <PageHeader
        title="Executive dashboard"
        description="Figures appear only from posted transactions. Empty states mean no data — not zeros invented for display."
      />
      <div className="mb-4">
        <Badge variant="info">Date filter ready · Asia/Karachi · PKR</Badge>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_CARDS.map((card) => (
          <Link key={card.title} href={card.href}>
            <Card className="h-full transition-colors hover:border-teal">
              <CardHeader>
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>No data yet</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted">{card.note}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <div className="mt-8">
        <h2 className="mb-3 text-lg font-semibold text-navy">Modules</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {NAV_ITEMS.filter((item) => item.href !== "/dashboard").map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg border border-border bg-surface p-4 hover:border-teal">
              <p className="font-medium text-navy">{item.title}</p>
              <p className="text-sm text-muted">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
