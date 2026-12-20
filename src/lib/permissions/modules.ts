export type RoleCode =
  | "owner"
  | "administrator"
  | "finance_manager"
  | "accountant"
  | "purchase_officer"
  | "store_manager"
  | "production_manager"
  | "quality_officer"
  | "sales_officer"
  | "read_only";

export type PermissionAction =
  | "read"
  | "create"
  | "update"
  | "post"
  | "approve"
  | "export"
  | "manage"
  | "decide";

export type AppModule =
  | "dashboard"
  | "masters"
  | "sales"
  | "purchases"
  | "inventory"
  | "production"
  | "quality"
  | "accounts"
  | "costing"
  | "reports"
  | "users"
  | "settings"
  | "approvals";

export type NavItem = {
  title: string;
  href: string;
  module: AppModule;
  description: string;
};

export const NAV_ITEMS: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", module: "dashboard", description: "Business overview" },
  { title: "Masters", href: "/masters", module: "masters", description: "Company and product masters" },
  { title: "Sales", href: "/sales", module: "sales", description: "Orders and invoices" },
  { title: "Purchases", href: "/purchases", module: "purchases", description: "POs and goods receipt" },
  { title: "Inventory", href: "/inventory", module: "inventory", description: "Stock and warehouses" },
  { title: "Production", href: "/production", module: "production", description: "Production orders" },
  { title: "Quality", href: "/quality", module: "quality", description: "Inspections" },
  { title: "Accounts", href: "/accounts", module: "accounts", description: "Ledgers and journals" },
  { title: "Costing", href: "/costing", module: "costing", description: "Order and product cost" },
  { title: "Reports", href: "/reports", module: "reports", description: "Exports and statements" },
  { title: "Users", href: "/users", module: "users", description: "Roles and access" },
  { title: "Settings", href: "/settings", module: "settings", description: "Company configuration" },
];

const ALL_READ: AppModule[] = [
  "dashboard",
  "masters",
  "sales",
  "purchases",
  "inventory",
  "production",
  "quality",
  "accounts",
  "costing",
  "reports",
  "users",
  "settings",
];

export const ROLE_MODULE_ACCESS: Record<RoleCode, AppModule[]> = {
  owner: ALL_READ,
  administrator: ALL_READ,
  finance_manager: ["dashboard", "accounts", "costing", "reports", "masters", "sales", "purchases"],
  accountant: ["dashboard", "accounts", "reports", "sales", "purchases"],
  purchase_officer: ["dashboard", "purchases", "masters", "inventory", "reports"],
  store_manager: ["dashboard", "inventory", "purchases", "production", "reports"],
  production_manager: ["dashboard", "production", "inventory", "quality", "reports"],
  quality_officer: ["dashboard", "quality", "inventory", "production", "reports"],
  sales_officer: ["dashboard", "sales", "masters", "reports"],
  read_only: ["dashboard", "reports", "masters", "sales", "purchases", "inventory", "production", "quality", "accounts", "costing"],
};

export function canAccessModule(role: RoleCode | null | undefined, module: AppModule): boolean {
  if (!role) return false;
  return ROLE_MODULE_ACCESS[role]?.includes(module) ?? false;
}
