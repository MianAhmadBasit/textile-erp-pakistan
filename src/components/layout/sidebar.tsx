"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/lib/permissions/modules";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex h-screen flex-col border-r border-navy-600 bg-navy text-white transition-all",
        collapsed ? "w-[72px]" : "w-64",
      )}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-4">
        {!collapsed ? (
          <div>
            <p className="text-sm font-semibold tracking-wide">Textile ERP</p>
            <p className="text-xs text-white/60">Pakistan mills</p>
          </div>
        ) : (
          <span className="text-sm font-semibold">TE</span>
        )}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/10"
          onClick={() => setCollapsed((v) => !v)}
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
        >
          {collapsed ? "»" : "«"}
        </Button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-2" aria-label="Main">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.description}
              className={cn(
                "block rounded-md px-3 py-2 text-sm transition-colors",
                active ? "bg-teal text-white" : "text-white/80 hover:bg-white/10 hover:text-white",
              )}
            >
              {collapsed ? item.title.slice(0, 1) : item.title}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
