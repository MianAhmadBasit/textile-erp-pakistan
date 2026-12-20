import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/dashboard" }, { label: "Settings" }]} />
      <PageHeader
        title="Company settings"
        description="Pakistan defaults: PKR, Asia/Karachi, configurable fiscal year, tax, payment terms, and costing method."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Localization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted">
            <p>Currency: PKR</p>
            <p>Timezone: Asia/Karachi</p>
            <p>Language: English (Urdu-ready layout)</p>
            <p>Theme: Light (persisted per user)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Accounting policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted">
            <p>Costing method: weighted average (provisional)</p>
            <p>Negative stock: blocked by default</p>
            <p>Fiscal year start month: configurable (default July)</p>
            <Link href="/settings/tax" className="font-medium text-teal hover:underline">
              Tax configuration
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
