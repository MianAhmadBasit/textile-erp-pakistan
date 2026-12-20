-- Development seed only — clearly labeled demo data. Do not use production data.

insert into public.permissions (module, action, description) values
  ('dashboard', 'read', 'View executive dashboard'),
  ('settings', 'read', 'View company settings'),
  ('settings', 'update', 'Update company settings'),
  ('masters', 'read', 'View master data'),
  ('masters', 'create', 'Create master data'),
  ('masters', 'update', 'Update master data'),
  ('sales', 'read', 'View sales'),
  ('sales', 'create', 'Create sales documents'),
  ('sales', 'update', 'Update sales documents'),
  ('sales', 'post', 'Post sales documents'),
  ('purchases', 'read', 'View purchases'),
  ('purchases', 'create', 'Create purchase documents'),
  ('purchases', 'update', 'Update purchase documents'),
  ('purchases', 'approve', 'Approve purchase orders'),
  ('purchases', 'post', 'Post purchase documents'),
  ('inventory', 'read', 'View inventory'),
  ('inventory', 'create', 'Create stock documents'),
  ('inventory', 'post', 'Post stock movements'),
  ('production', 'read', 'View production'),
  ('production', 'create', 'Create production orders'),
  ('production', 'update', 'Update production'),
  ('production', 'post', 'Post material issues/outputs'),
  ('quality', 'read', 'View quality'),
  ('quality', 'create', 'Record inspections'),
  ('quality', 'update', 'Update inspections'),
  ('accounts', 'read', 'View accounts'),
  ('accounts', 'create', 'Create journals/receipts'),
  ('accounts', 'post', 'Post financial documents'),
  ('costing', 'read', 'View costing reports'),
  ('reports', 'read', 'View reports'),
  ('reports', 'export', 'Export reports'),
  ('users', 'read', 'View users'),
  ('users', 'manage', 'Manage users and roles'),
  ('approvals', 'decide', 'Approve or reject requests')
on conflict (module, action) do nothing;

-- System role templates (company_id null = global template codes)
insert into public.roles (company_id, code, name, description, is_system) values
  (null, 'owner', 'Owner', 'Full access', true),
  (null, 'administrator', 'Administrator', 'Configure system', true),
  (null, 'finance_manager', 'Finance Manager', 'Finance oversight', true),
  (null, 'accountant', 'Accountant', 'Day books', true),
  (null, 'purchase_officer', 'Purchase Officer', 'Buying', true),
  (null, 'store_manager', 'Store Manager', 'Stock', true),
  (null, 'production_manager', 'Production Manager', 'Factory floor', true),
  (null, 'quality_officer', 'Quality Officer', 'QC', true),
  (null, 'sales_officer', 'Sales Officer', 'Selling', true),
  (null, 'read_only', 'Read-only', 'View only', true)
on conflict do nothing;
