import { ModuleWorkspace } from "@/components/shared/module-workspace";

export default function MastersPage() {
  return (
    <ModuleWorkspace
      title="Company & master data"
      description="Branches, warehouses, units, categories, financial years, and document numbering."
      breadcrumbs={[
        { label: "Home", href: "/dashboard" },
        { label: "Masters" },
      ]}
      actions={[
        { label: "Company profile", href: "/settings" },
        { label: "Users & roles", href: "/users" },
      ]}
      sections={[
        { title: "Branches & warehouses", description: "Multi-branch locations and stock points.", status: "Ready" },
        { title: "Units of measure", description: "Kg, meter, cone, piece with conversions.", status: "Ready" },
        { title: "Product categories", description: "Yarn, greige, dyed, packing, chemicals.", status: "Ready" },
        { title: "Customers & suppliers", description: "Party masters used by sales and purchase.", href: "/sales/parties" },
        { title: "Items catalog", description: "Raw materials through finished goods.", href: "/inventory/items" },
        { title: "Financial years & series", description: "FY controls and document prefixes.", status: "Ready" },
      ]}
      emptyTitle="No master records loaded"
      emptyDescription="Connect Supabase and run migrations, then create company, branch, warehouse, UoM, and categories. Seed data is development-only."
    />
  );
}
