-- Phase 1: Foundation — companies, branches, auth profiles, roles, audit
create extension if not exists "pgcrypto";

create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  legal_name text,
  ntn text,
  strn text,
  address_line1 text,
  address_line2 text,
  city text,
  province text,
  country text not null default 'Pakistan',
  phone text,
  email text,
  currency_code text not null default 'PKR',
  timezone text not null default 'Asia/Karachi',
  fiscal_year_start_month int not null default 7 check (fiscal_year_start_month between 1 and 12),
  allow_negative_stock boolean not null default false,
  costing_method text not null default 'weighted_average'
    check (costing_method in ('weighted_average', 'fifo', 'standard')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.branches (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  code text not null,
  name text not null,
  address_line1 text,
  city text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.warehouses (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  branch_id uuid references public.branches (id) on delete set null,
  code text not null,
  name text not null,
  warehouse_type text not null default 'general'
    check (warehouse_type in ('general', 'raw_material', 'wip', 'finished_goods', 'quarantine')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  branch_id uuid references public.branches (id) on delete set null,
  code text not null,
  name text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  company_id uuid references public.companies (id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  is_active boolean not null default true,
  theme_preference text not null default 'light' check (theme_preference in ('light', 'dark')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.roles (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies (id) on delete cascade,
  code text not null,
  name text not null,
  description text,
  is_system boolean not null default false,
  created_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.permissions (
  id uuid primary key default gen_random_uuid(),
  module text not null,
  action text not null,
  description text,
  unique (module, action)
);

create table public.role_permissions (
  role_id uuid not null references public.roles (id) on delete cascade,
  permission_id uuid not null references public.permissions (id) on delete cascade,
  primary key (role_id, permission_id)
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role_id uuid not null references public.roles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (company_id, user_id, role_id)
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies (id) on delete set null,
  actor_user_id uuid references public.profiles (id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  summary text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.units_of_measure (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  code text not null,
  name text not null,
  decimal_places int not null default 3 check (decimal_places between 0 and 6),
  created_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.uom_conversions (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  from_uom_id uuid not null references public.units_of_measure (id) on delete cascade,
  to_uom_id uuid not null references public.units_of_measure (id) on delete cascade,
  factor numeric(18, 8) not null check (factor > 0),
  unique (company_id, from_uom_id, to_uom_id)
);

create table public.product_categories (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  parent_id uuid references public.product_categories (id) on delete set null,
  code text not null,
  name text not null,
  created_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.financial_years (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  name text not null,
  start_date date not null,
  end_date date not null,
  is_closed boolean not null default false,
  created_at timestamptz not null default now(),
  check (end_date > start_date),
  unique (company_id, name)
);

create table public.document_series (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  document_type text not null,
  prefix text not null,
  next_number bigint not null default 1 check (next_number > 0),
  padding int not null default 5 check (padding between 1 and 10),
  unique (company_id, document_type)
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger companies_updated_at before update on public.companies
  for each row execute function public.set_updated_at();
create trigger branches_updated_at before update on public.branches
  for each row execute function public.set_updated_at();
create trigger warehouses_updated_at before update on public.warehouses
  for each row execute function public.set_updated_at();
create trigger departments_updated_at before update on public.departments
  for each row execute function public.set_updated_at();
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

create or replace function public.current_company_id()
returns uuid
language sql
stable
as $$
  select company_id from public.profiles where id = auth.uid();
$$;

create or replace function public.has_permission(p_module text, p_action text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.role_permissions rp on rp.role_id = ur.role_id
    join public.permissions p on p.id = rp.permission_id
    where ur.user_id = auth.uid()
      and ur.company_id = public.current_company_id()
      and p.module = p_module
      and p.action = p_action
  );
$$;

alter table public.companies enable row level security;
alter table public.branches enable row level security;
alter table public.warehouses enable row level security;
alter table public.departments enable row level security;
alter table public.profiles enable row level security;
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.user_roles enable row level security;
alter table public.audit_events enable row level security;
alter table public.units_of_measure enable row level security;
alter table public.uom_conversions enable row level security;
alter table public.product_categories enable row level security;
alter table public.financial_years enable row level security;
alter table public.document_series enable row level security;

create policy companies_select on public.companies for select
  using (id = public.current_company_id());
create policy companies_update on public.companies for update
  using (id = public.current_company_id() and public.has_permission('settings', 'update'));

create policy branches_all on public.branches for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());

create policy warehouses_all on public.warehouses for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());

create policy departments_all on public.departments for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());

create policy profiles_select on public.profiles for select
  using (id = auth.uid() or company_id = public.current_company_id());
create policy profiles_update_self on public.profiles for update
  using (id = auth.uid());

create policy roles_select on public.roles for select
  using (company_id is null or company_id = public.current_company_id());
create policy permissions_select on public.permissions for select using (true);
create policy role_permissions_select on public.role_permissions for select using (true);

create policy user_roles_all on public.user_roles for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());

create policy audit_select on public.audit_events for select
  using (company_id = public.current_company_id());
create policy audit_insert on public.audit_events for insert
  with check (company_id = public.current_company_id());
-- No update/delete policies for ordinary users on audit_events

create policy uom_all on public.units_of_measure for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());
create policy uom_conv_all on public.uom_conversions for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());
create policy categories_all on public.product_categories for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());
create policy fy_all on public.financial_years for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());
create policy series_all on public.document_series for all
  using (company_id = public.current_company_id())
  with check (company_id = public.current_company_id());

create index idx_branches_company on public.branches (company_id);
create index idx_warehouses_company on public.warehouses (company_id);
create index idx_profiles_company on public.profiles (company_id);
create index idx_user_roles_user on public.user_roles (user_id, company_id);
create index idx_audit_company_created on public.audit_events (company_id, created_at desc);
