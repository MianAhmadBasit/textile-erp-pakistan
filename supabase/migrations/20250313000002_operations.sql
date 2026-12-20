-- Phase 2: Parties, items, sales, purchase, inventory, receipts/payments

create table public.parties (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  party_type text not null check (party_type in ('customer', 'supplier', 'both')),
  code text not null,
  name text not null,
  contact_person text,
  phone text,
  email text,
  address_line1 text,
  city text,
  ntn text,
  payment_terms_days int not null default 0 check (payment_terms_days >= 0),
  credit_limit numeric(18, 2) not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.employees (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  branch_id uuid references public.branches (id) on delete set null,
  department_id uuid references public.departments (id) on delete set null,
  code text not null,
  full_name text not null,
  phone text,
  email text,
  designation text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.items (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  category_id uuid references public.product_categories (id) on delete set null,
  item_type text not null check (item_type in (
    'raw_material', 'yarn', 'fabric', 'chemical', 'dye', 'packing', 'consumable', 'finished_good', 'semi_finished'
  )),
  code text not null,
  name text not null,
  description text,
  uom_id uuid not null references public.units_of_measure (id),
  grade text,
  color text,
  size_label text,
  track_lots boolean not null default false,
  reorder_level numeric(18, 4) not null default 0,
  standard_cost numeric(18, 4) not null default 0,
  sales_price numeric(18, 4) not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, code)
);

create table public.sales_documents (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  branch_id uuid references public.branches (id) on delete set null,
  doc_type text not null check (doc_type in ('quotation', 'order', 'delivery_note', 'invoice', 'credit_note')),
  doc_number text not null,
  party_id uuid not null references public.parties (id),
  status text not null default 'draft'
    check (status in ('draft', 'confirmed', 'posted', 'cancelled', 'closed')),
  doc_date date not null default current_date,
  due_date date,
  currency_code text not null default 'PKR',
  subtotal numeric(18, 2) not null default 0,
  tax_amount numeric(18, 2) not null default 0,
  total_amount numeric(18, 2) not null default 0,
  notes text,
  source_document_id uuid references public.sales_documents (id) on delete set null,
  posted_at timestamptz,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, doc_type, doc_number)
);

create table public.sales_document_lines (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  document_id uuid not null references public.sales_documents (id) on delete cascade,
  line_no int not null,
  item_id uuid not null references public.items (id),
  description text,
  quantity numeric(18, 4) not null check (quantity > 0),
  uom_id uuid not null references public.units_of_measure (id),
  unit_price numeric(18, 4) not null default 0,
  tax_rate numeric(8, 4) not null default 0,
  line_total numeric(18, 2) not null default 0,
  unique (document_id, line_no)
);

create table public.purchase_documents (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  branch_id uuid references public.branches (id) on delete set null,
  warehouse_id uuid references public.warehouses (id) on delete set null,
  doc_type text not null check (doc_type in (
    'purchase_request', 'purchase_order', 'goods_receipt', 'supplier_bill', 'debit_note'
  )),
  doc_number text not null,
  party_id uuid references public.parties (id),
  status text not null default 'draft'
    check (status in ('draft', 'pending_approval', 'approved', 'confirmed', 'posted', 'cancelled', 'closed')),
  doc_date date not null default current_date,
  due_date date,
  currency_code text not null default 'PKR',
  subtotal numeric(18, 2) not null default 0,
  tax_amount numeric(18, 2) not null default 0,
  total_amount numeric(18, 2) not null default 0,
  notes text,
  approved_by uuid references public.profiles (id),
  approved_at timestamptz,
  source_document_id uuid references public.purchase_documents (id) on delete set null,
  posted_at timestamptz,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (company_id, doc_type, doc_number)
);

create table public.purchase_document_lines (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  document_id uuid not null references public.purchase_documents (id) on delete cascade,
  line_no int not null,
  item_id uuid not null references public.items (id),
  description text,
  quantity numeric(18, 4) not null check (quantity > 0),
  uom_id uuid not null references public.units_of_measure (id),
  unit_price numeric(18, 4) not null default 0,
  tax_rate numeric(8, 4) not null default 0,
  line_total numeric(18, 2) not null default 0,
  unique (document_id, line_no)
);

create table public.stock_lots (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  item_id uuid not null references public.items (id) on delete cascade,
  lot_number text not null,
  manufactured_on date,
  expires_on date,
  created_at timestamptz not null default now(),
  unique (company_id, item_id, lot_number)
);

create table public.stock_balances (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  warehouse_id uuid not null references public.warehouses (id) on delete cascade,
  item_id uuid not null references public.items (id) on delete cascade,
  lot_id uuid references public.stock_lots (id) on delete set null,
  quantity_on_hand numeric(18, 4) not null default 0,
  average_cost numeric(18, 6) not null default 0,
  updated_at timestamptz not null default now(),
  unique (company_id, warehouse_id, item_id, lot_id)
);

create table public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  warehouse_id uuid not null references public.warehouses (id),
  item_id uuid not null references public.items (id),
  lot_id uuid references public.stock_lots (id),
  movement_type text not null check (movement_type in (
    'receipt', 'issue', 'transfer_in', 'transfer_out', 'adjustment', 'production_in', 'production_out', 'wastage'
  )),
  quantity numeric(18, 4) not null,
  unit_cost numeric(18, 6) not null default 0,
  source_document_type text not null,
  source_document_id uuid not null,
  notes text,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  check (quantity <> 0)
);

create table public.stock_transfers (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  transfer_number text not null,
  from_warehouse_id uuid not null references public.warehouses (id),
  to_warehouse_id uuid not null references public.warehouses (id),
  status text not null default 'draft' check (status in ('draft', 'posted', 'cancelled')),
  transfer_date date not null default current_date,
  notes text,
  posted_at timestamptz,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  unique (company_id, transfer_number),
  check (from_warehouse_id <> to_warehouse_id)
);

create table public.stock_transfer_lines (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  transfer_id uuid not null references public.stock_transfers (id) on delete cascade,
  line_no int not null,
  item_id uuid not null references public.items (id),
  lot_id uuid references public.stock_lots (id),
  quantity numeric(18, 4) not null check (quantity > 0),
  unique (transfer_id, line_no)
);

create table public.money_transactions (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete cascade,
  txn_type text not null check (txn_type in ('receipt', 'payment')),
  txn_number text not null,
  party_id uuid references public.parties (id),
  status text not null default 'draft' check (status in ('draft', 'posted', 'cancelled')),
  txn_date date not null default current_date,
  payment_method text not null default 'cash'
    check (payment_method in ('cash', 'bank_transfer', 'cheque', 'card', 'other')),
  amount numeric(18, 2) not null check (amount > 0),
  currency_code text not null default 'PKR',
  reference_no text,
  notes text,
  sales_document_id uuid references public.sales_documents (id),
  purchase_document_id uuid references public.purchase_documents (id),
  posted_at timestamptz,
  created_by uuid references public.profiles (id),
  created_at timestamptz not null default now(),
  unique (company_id, txn_type, txn_number)
);

create trigger parties_updated_at before update on public.parties
  for each row execute function public.set_updated_at();
create trigger items_updated_at before update on public.items
  for each row execute function public.set_updated_at();
create trigger sales_documents_updated_at before update on public.sales_documents
  for each row execute function public.set_updated_at();
create trigger purchase_documents_updated_at before update on public.purchase_documents
  for each row execute function public.set_updated_at();

-- Prevent edits to posted sales/purchase docs
create or replace function public.prevent_posted_document_mutation()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'UPDATE' and old.status = 'posted' and new.status = 'posted' then
    raise exception 'Posted documents are immutable; use reversal or adjustment';
  end if;
  if tg_op = 'DELETE' and old.status = 'posted' then
    raise exception 'Posted documents cannot be deleted';
  end if;
  return coalesce(new, old);
end;
$$;

create trigger sales_posted_immutable
  before update or delete on public.sales_documents
  for each row execute function public.prevent_posted_document_mutation();
create trigger purchase_posted_immutable
  before update or delete on public.purchase_documents
  for each row execute function public.prevent_posted_document_mutation();

alter table public.parties enable row level security;
alter table public.employees enable row level security;
alter table public.items enable row level security;
alter table public.sales_documents enable row level security;
alter table public.sales_document_lines enable row level security;
alter table public.purchase_documents enable row level security;
alter table public.purchase_document_lines enable row level security;
alter table public.stock_lots enable row level security;
alter table public.stock_balances enable row level security;
alter table public.stock_movements enable row level security;
alter table public.stock_transfers enable row level security;
alter table public.stock_transfer_lines enable row level security;
alter table public.money_transactions enable row level security;

create policy parties_all on public.parties for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy employees_all on public.employees for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy items_all on public.items for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy sales_docs_all on public.sales_documents for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy sales_lines_all on public.sales_document_lines for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy purchase_docs_all on public.purchase_documents for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy purchase_lines_all on public.purchase_document_lines for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy stock_lots_all on public.stock_lots for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy stock_balances_all on public.stock_balances for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy stock_movements_all on public.stock_movements for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy stock_transfers_all on public.stock_transfers for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy stock_transfer_lines_all on public.stock_transfer_lines for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());
create policy money_txns_all on public.money_transactions for all
  using (company_id = public.current_company_id()) with check (company_id = public.current_company_id());

create index idx_parties_company_type on public.parties (company_id, party_type);
create index idx_items_company_type on public.items (company_id, item_type);
create index idx_sales_docs_company_date on public.sales_documents (company_id, doc_date desc);
create index idx_purchase_docs_company_date on public.purchase_documents (company_id, doc_date desc);
create index idx_stock_movements_item on public.stock_movements (company_id, item_id, created_at desc);
create index idx_stock_balances_wh_item on public.stock_balances (warehouse_id, item_id);
