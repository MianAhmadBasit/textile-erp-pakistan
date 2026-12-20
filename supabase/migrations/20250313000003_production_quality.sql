-- Phase 3: Textile production + quality control

create table public.production_stage_templates (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  template_code text not null,
  name text not null,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (company_id, template_code)
);

create table public.production_stage_template_steps (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  template_id uuid not null references public.production_stage_templates (id) on delete cascade,
  step_order int not null,
  code text not null,
  name text not null,
  unique (template_id, step_order)
);

create table public.production_orders (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  branch_id uuid references public.branches (id) on delete set null,
  order_number text not null,
  template_id uuid references public.production_stage_templates (id) on delete set null,
  item_id uuid not null references public.items (id),
  target_quantity numeric(18, 4) not null check (target_quantity > 0),
  completed_quantity numeric(18, 4) not null default 0,
  wastage_quantity numeric(18, 4) not null default 0,
  status text not null default 'draft'
    check (status in ('draft', 'released', 'in_progress', 'completed', 'cancelled')),
  planned_start date,
  planned_end date,
  actual_start date,
  actual_end date,
  notes text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, order_number)
);

create table public.production_order_stages (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  production_order_id uuid not null references public.production_orders (id) on delete cascade,
  step_order int not null,
  code text not null,
  name text not null,
  status text not null default 'pending'
    check (status in ('pending', 'in_progress', 'completed', 'skipped')),
  started_at timestamptz,
  completed_at timestamptz,
  downtime_minutes int not null default 0,
  notes text,
  unique (production_order_id, step_order)
);

create table public.production_bom_lines (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  production_order_id uuid not null references public.production_orders (id) on delete cascade,
  component_item_id uuid not null references public.items (id),
  required_quantity numeric(18, 4) not null check (required_quantity > 0),
  issued_quantity numeric(18, 4) not null default 0,
  returned_quantity numeric(18, 4) not null default 0,
  uom_id uuid not null references public.units_of_measure (id)
);

create table public.production_material_issues (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  production_order_id uuid not null references public.production_orders (id) on delete cascade,
  warehouse_id uuid not null references public.warehouses (id),
  issue_number text not null,
  status text not null default 'draft' check (status in ('draft', 'posted', 'cancelled')),
  issue_date date not null default current_date,
  notes text,
  posted_at timestamptz,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  unique (company_id, issue_number)
);

create table public.production_material_issue_lines (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  issue_id uuid not null references public.production_material_issues (id) on delete cascade,
  item_id uuid not null references public.items (id),
  lot_id uuid references public.stock_lots (id),
  quantity numeric(18, 4) not null check (quantity > 0),
  is_return boolean not null default false
);

create table public.production_outputs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  production_order_id uuid not null references public.production_orders (id) on delete cascade,
  stage_id uuid references public.production_order_stages (id) on delete set null,
  warehouse_id uuid not null references public.warehouses (id),
  output_quantity numeric(18, 4) not null default 0 check (output_quantity >= 0),
  wastage_quantity numeric(18, 4) not null default 0 check (wastage_quantity >= 0),
  scrap_quantity numeric(18, 4) not null default 0 check (scrap_quantity >= 0),
  lot_id uuid references public.stock_lots (id),
  recorded_at timestamptz not null default now(),
  created_by uuid references public.profiles (id),
  notes text
);

create table public.quality_inspections (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  inspection_number text not null,
  inspection_type text not null check (inspection_type in ('incoming', 'in_process', 'finished')),
  status text not null default 'draft'
    check (status in ('draft', 'passed', 'failed', 'rework', 'cancelled')),
  item_id uuid not null references public.items (id),
  lot_id uuid references public.stock_lots (id),
  production_order_id uuid references public.production_orders (id) on delete set null,
  purchase_document_id uuid references public.purchase_documents (id) on delete set null,
  inspected_quantity numeric(18, 4) not null check (inspected_quantity > 0),
  rejected_quantity numeric(18, 4) not null default 0,
  defect_notes text,
  inspected_at date not null default current_date,
  inspected_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  unique (company_id, inspection_number)
);

create trigger production_orders_updated_at before update on public.production_orders
  for each row execute function public.set_updated_at();

alter table public.production_stage_templates enable row level security;
alter table public.production_stage_template_steps enable row level security;
alter table public.production_orders enable row level security;
alter table public.production_order_stages enable row level security;
alter table public.production_bom_lines enable row level security;
alter table public.production_material_issues enable row level security;
alter table public.production_material_issue_lines enable row level security;
alter table public.production_outputs enable row level security;
alter table public.quality_inspections enable row level security;

create policy prod_templates_all on public.production_stage_templates for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy prod_template_steps_all on public.production_stage_template_steps for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy prod_orders_all on public.production_orders for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy prod_stages_all on public.production_order_stages for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy prod_bom_all on public.production_bom_lines for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy prod_issues_all on public.production_material_issues for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy prod_issue_lines_all on public.production_material_issue_lines for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy prod_outputs_all on public.production_outputs for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy qc_all on public.quality_inspections for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());

create index idx_prod_orders_company_status on public.production_orders (company_id, status);
create index idx_qc_company_date on public.quality_inspections (company_id, inspected_at desc);
