import Link from "next/link";
import { Input } from "@/components/ui/input";

export function Topbar({ title }: { title: string }) {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b border-border bg-surface px-6">
      <div>
        <p className="text-xs uppercase tracking-wide text-muted">Workspace</p>
        <h2 className="text-lg font-semibold text-navy">{title}</h2>
      </div>
      <div className="flex flex-1 items-center justify-end gap-3">
        <div className="hidden w-full max-w-sm md:block">
          <Input placeholder="Search documents, parties, items…" aria-label="Global search" />
        </div>
        <Link
          href="/approvals"
          className="rounded-md border border-border px-3 py-2 text-sm text-foreground hover:bg-background"
        >
          Alerts
        </Link>
        <Link
          href="/settings"
          className="rounded-md bg-navy px-3 py-2 text-sm text-white hover:bg-navy-600"
        >
          Account
        </Link>
      </div>
    </header>
  );
}
