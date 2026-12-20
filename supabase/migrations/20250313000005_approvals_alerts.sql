-- Phase 5: Approvals, alerts, notification preferences

create table public.approval_rules (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  document_type text not null,
  min_amount numeric(18, 2) not null default 0,
  max_amount numeric(18, 2),
  required_role_code text not null,
  step_order int not null default 1,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.approval_requests (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  document_type text not null,
  document_id uuid not null,
  requested_by uuid references public.profiles (id),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected', 'cancelled')),
  current_step int not null default 1,
  amount numeric(18, 2) not null default 0,
  notes text,
  decided_by uuid references public.profiles (id),
  decided_at timestamptz,
  decision_reason text,
  created_at timestamptz not null default now()
);

create table public.alerts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  alert_type text not null check (alert_type in (
    'low_stock', 'delayed_order', 'pending_approval', 'quality_fail', 'overdue_receivable', 'overdue_payable'
  )),
  severity text not null default 'info' check (severity in ('info', 'warning', 'critical')),
  title text not null,
  message text not null,
  entity_type text,
  entity_id uuid,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.approval_rules enable row level security;
alter table public.approval_requests enable row level security;
alter table public.alerts enable row level security;

create policy approval_rules_all on public.approval_rules for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy approval_requests_all on public.approval_requests for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy alerts_all on public.alerts for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());

create index idx_alerts_company_unread on public.alerts (company_id, is_read, created_at desc);
create index idx_approvals_pending on public.approval_requests (company_id, status, created_at desc);
