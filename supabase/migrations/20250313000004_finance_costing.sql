-- Phase 4: Chart of accounts, journals, tax, costing support

create table public.chart_of_accounts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  code text not null,
  name text not null,
  account_type text not null check (account_type in (
    'asset', 'liability', 'equity', 'revenue', 'expense', 'cogs'
  )),
  parent_id uuid references public.chart_of_accounts (id) on delete set null,
  is_postable boolean not null default true,
  is_active boolean not null default true,
  currency_code text not null default 'PKR',
  created_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.tax_rates (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  code text not null,
  name text not null,
  rate_percent numeric(8, 4) not null check (rate_percent >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  entry_number text not null,
  entry_date date not null default current_date,
  status text not null default 'draft' check (status in ('draft', 'posted', 'reversed')),
  memo text,
  source_document_type text,
  source_document_id uuid,
  posted_at timestamptz,
  reversed_entry_id uuid references public.journal_entries (id),
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  unique (company_id, entry_number)
);

create table public.journal_lines (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  journal_entry_id uuid not null references public.journal_entries (id) on delete cascade,
  line_no int not null,
  account_id uuid not null references public.chart_of_accounts (id),
  description text,
  debit numeric(18, 2) not null default 0 check (debit >= 0),
  credit numeric(18, 2) not null default 0 check (credit >= 0),
  party_id uuid references public.parties (id),
  check (not (debit > 0 and credit > 0)),
  check (debit > 0 or credit > 0),
  unique (journal_entry_id, line_no)
);

create or replace function public.assert_journal_balanced()
returns trigger
language plpgsql
as $$
declare
  v_debit numeric(18, 2);
  v_credit numeric(18, 2);
  v_status text;
begin
  select status into v_status from public.journal_entries where id = coalesce(new.journal_entry_id, old.journal_entry_id);
  if v_status = 'posted' then
    select coalesce(sum(debit), 0), coalesce(sum(credit), 0)
      into v_debit, v_credit
    from public.journal_lines
    where journal_entry_id = coalesce(new.journal_entry_id, old.journal_entry_id);
    if v_debit <> v_credit then
      raise exception 'Journal entry must balance before/while posted (debit %, credit %)', v_debit, v_credit;
    end if;
  end if;
  return coalesce(new, old);
end;
$$;

create trigger journal_lines_balance_check
  after insert or update or delete on public.journal_lines
  for each row execute function public.assert_journal_balanced();

create or replace function public.prevent_posted_journal_mutation()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'UPDATE' and old.status = 'posted' and new.status = 'posted' then
    if old.entry_date is distinct from new.entry_date
       or old.memo is distinct from new.memo
       or old.entry_number is distinct from new.entry_number then
      raise exception 'Posted journal entries are immutable; reverse instead';
    end if;
  end if;
  if tg_op = 'DELETE' and old.status = 'posted' then
    raise exception 'Posted journal entries cannot be deleted';
  end if;
  return coalesce(new, old);
end;
$$;

create trigger journals_posted_immutable
  before update or delete on public.journal_entries
  for each row execute function public.prevent_posted_journal_mutation();

create table public.bank_accounts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  account_id uuid not null references public.chart_of_accounts (id),
  bank_name text not null,
  account_number text,
  branch_name text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.bank_reconciliations (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  bank_account_id uuid not null references public.bank_accounts (id) on delete cascade,
  statement_date date not null,
  statement_balance numeric(18, 2) not null,
  status text not null default 'open' check (status in ('open', 'completed')),
  notes text,
  created_at timestamptz not null default now()
);

create table public.costing_snapshots (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  production_order_id uuid references public.production_orders (id) on delete set null,
  item_id uuid not null references public.items (id),
  costing_method text not null default 'weighted_average',
  material_cost numeric(18, 2) not null default 0,
  labour_cost numeric(18, 2) not null default 0,
  overhead_cost numeric(18, 2) not null default 0,
  wastage_cost numeric(18, 2) not null default 0,
  total_cost numeric(18, 2) not null default 0,
  quantity numeric(18, 4) not null default 0,
  unit_cost numeric(18, 6) not null default 0,
  estimated_total_cost numeric(18, 2),
  notes text,
  created_at timestamptz not null default now()
);

alter table public.chart_of_accounts enable row level security;
alter table public.tax_rates enable row level security;
alter table public.journal_entries enable row level security;
alter table public.journal_lines enable row level security;
alter table public.bank_accounts enable row level security;
alter table public.bank_reconciliations enable row level security;
alter table public.costing_snapshots enable row level security;

create policy coa_all on public.chart_of_accounts for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy tax_all on public.tax_rates for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy journals_all on public.journal_entries for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy journal_lines_all on public.journal_lines for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy bank_accounts_all on public.bank_accounts for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy bank_recon_all on public.bank_reconciliations for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy costing_all on public.costing_snapshots for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());

create index idx_coa_company on public.chart_of_accounts (company_id, code);
create index idx_journals_company_date on public.journal_entries (company_id, entry_date desc);
create index idx_journal_lines_account on public.journal_lines (account_id);
