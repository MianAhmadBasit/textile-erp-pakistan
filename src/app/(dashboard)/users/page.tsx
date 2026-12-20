import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function UsersPage() {
  return (
    <ModuleWorkspace
      title="Users, roles & approvals"
      description="Owner, administrator, finance, purchase, store, production, quality, sales, and read-only roles with module/action permissions."
      breadcrumbs={[{ label: "Home", href: "/dashboard" }, { label: "Users" }]}
      actions={[{ label: "Approvals inbox", href: "/approvals" }]}
      sections={[
        { title: "Users", description: "Invite and activate company users.", status: "RLS ready" },
        { title: "Roles", description: "Ten system roles with permission matrix.", status: "Seeded" },
        { title: "Approvals", description: "PO and amount-based approval steps.", href: "/approvals" },
        { title: "Audit history", description: "Create, post, approve, reverse events.", href: "/users/audit" },
      ]}
      emptyTitle="No company users loaded"
      emptyDescription="After Supabase Auth is connected, assign roles via user_roles. Permissions are enforced on the server and with RLS."
    />
  );
}
