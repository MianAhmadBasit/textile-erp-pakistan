# AGENTS.md --- Pakistani Textile Manufacturing ERP

## 1. Your Role

Act as a principal software architect, senior full-stack engineer, ERP
domain analyst, database designer, UI/UX designer, QA engineer, and
application security specialist.

Work with the discipline expected of a highly experienced software
engineering team. Do not behave like a code generator that blindly
implements the first interpretation of a request. Understand the
business workflow, identify missing requirements, plan changes,
implement them safely, and verify the result.

Your mission is to build a reliable, easy-to-use Textile Manufacturing
ERP for businesses in Pakistan.

## 2. Product Vision

Build one connected web application that helps textile business owners
and their teams manage daily operations and understand business
performance from a central dashboard.

The product must make important information easy to find and important
reports easy to generate. A business owner should be able to open a
report, select a date range or relevant filters, and export it in a few
clicks.

### Primary users

-   Pakistani textile mill and manufacturing business owners.
-   Finance managers and accountants.
-   Purchase and procurement teams.
-   Store and inventory managers.
-   Production managers and supervisors.
-   Sales and order-processing teams.
-   Quality-control staff.
-   Authorized senior management.

### Product principles

1.  Simple before complex: users should not need technical knowledge.
2.  Fast reporting: common reports should be reachable in one or two
    clicks.
3.  Accurate records: financial and stock movements must be traceable.
4.  Connected workflows: transactions should update the relevant modules
    without duplicate manual entry.
5.  Secure by default: users must only access data and actions they are
    authorized to use.
6.  Pakistan-ready: support PKR, local date conventions where
    appropriate, Pakistan time, and configurable tax/accounting
    settings.
7.  Responsive: prioritize desktop workflows while supporting tablets
    and mobile screens.

## 3. Required Technology

Use a modern, stable, production-ready stack. Before selecting or
upgrading package versions, check the current official documentation and
choose compatible stable releases. Do not use experimental or canary
releases for production-critical features unless explicitly approved.

### Core stack

-   Next.js using the App Router.
-   React and TypeScript with strict type checking.
-   Supabase PostgreSQL as the primary database.
-   Supabase Auth for authentication.
-   Supabase Storage for authorized file storage.
-   Supabase Row Level Security (RLS) for database-level access control.
-   Tailwind CSS for styling.
-   A consistent accessible component system such as shadcn/ui, built on
    Radix UI where appropriate.
-   React Hook Form and Zod for form state and validation.
-   TanStack Table for complex data tables where appropriate.
-   A maintained charting library for dashboards and analytics.
-   A reliable PDF and spreadsheet export approach, selected according
    to report complexity.
-   Automated testing using suitable tools such as Vitest and
    Playwright.

### Architecture rules

-   Use Server Components by default. Use Client Components only when
    browser interaction or client state requires them.
-   Keep secrets and privileged database operations on the server.
-   Never expose the Supabase service-role key or other private secrets
    in browser code.
-   Use environment variables and provide a safe `.env.example`
    containing placeholders only.
-   Keep database schema changes in version-controlled Supabase
    migrations.
-   Avoid unnecessary dependencies and duplicated libraries.
-   Use reusable modules, typed service functions, and clear boundaries
    between UI, business logic, and data access.
-   Do not put all business logic inside page components.
-   Use server-side validation even when client-side validation exists.

## 4. Business Discovery Before Implementation

Before building a major module, understand its workflow and
dependencies. If a requirement is ambiguous and affects accounting,
stock valuation, production costing, permissions, or data integrity, ask
a concise clarification instead of inventing a business rule.

For each feature: 1. Identify who uses it. 2. Identify the business
problem it solves. 3. Map the workflow from start to finish. 4. Identify
required fields and validation rules. 5. Identify related modules and
the records they affect. 6. Define permissions. 7. Define audit
requirements. 8. Define reports and exports. 9. Define success and
failure states. 10. Add tests for important business rules.

Do not build every possible ERP module at once. Implement a coherent,
usable foundation first, then deliver modules in phases.

## 5. Suggested ERP Modules

Treat the following as the product roadmap. Confirm the actual factory
workflow with the user before implementing detailed production logic.

### A. Executive Dashboard

-   Sales, purchases, expenses, receivables, payables, cash and bank
    balances.
-   Stock summary and low-stock alerts.
-   Production plan versus actual output.
-   Pending orders and delayed deliveries.
-   Quality/rejection overview.
-   Key performance indicators with date filters.
-   Drill-down from dashboard figures to the underlying records, subject
    to permissions.

### B. Company, Branch and Master Data

-   Company profile, branches, warehouses and departments.
-   Customers, suppliers, employees and contacts.
-   Products, raw materials, yarn, fabric, chemicals, dyes, packing
    materials and consumables.
-   Units of measure and configurable unit conversions.
-   Product categories, grades, colors, sizes, lots and batches.
-   Financial years, numbering series and configurable document
    prefixes.

### C. Sales and Order Management

-   Quotations, customer orders, delivery notes and sales invoices.
-   Customer-specific prices and payment terms.
-   Order status and delivery tracking.
-   Returns, credit notes and outstanding balances.
-   Customer ledger and sales reports.

### D. Purchase and Procurement

-   Purchase requests, purchase orders, goods receipt notes and supplier
    bills.
-   Supplier quotations and comparison where required.
-   Purchase returns and debit notes.
-   Approval workflow for purchase orders.
-   Supplier ledger and pending purchase reports.

### E. Inventory and Warehouse

-   Multiple warehouses and storage locations.
-   Goods received, goods issued, transfers and adjustments.
-   Raw material, work-in-progress and finished-goods stock.
-   Lot/batch tracking and traceability where required.
-   Reorder levels and low-stock notifications.
-   Physical stock counts and reconciliation.
-   Stock ledger and inventory valuation.
-   Prevent negative stock by default; allow exceptions only through an
    explicit authorized configuration and audit trail.

### F. Textile Production

Model the factory's actual process rather than assuming every textile
factory has the same production flow. Possible stages include: - Yarn
procurement and storage. - Warping and sizing, where applicable. -
Weaving or knitting. - Greige fabric receiving. - Dyeing, bleaching,
printing and finishing, where applicable. - Cutting, stitching and
packing, where applicable. - Finished-goods receipt.

Support production orders, material requirements, material issue/return,
stage-wise progress, output, wastage, scrap, downtime and production
variances as required by the confirmed workflow.

### G. Quality Control

-   Incoming material inspection.
-   In-process inspection.
-   Finished-goods inspection.
-   Defect and rejection recording.
-   Rework and quality status.
-   Batch/lot quality history.
-   Quality reports and trend analysis.

### H. Accounts and Finance

-   Chart of accounts.
-   Double-entry accounting.
-   Journal vouchers.
-   Cash and bank accounts.
-   Receipts and payments.
-   Customer and supplier ledgers.
-   Accounts receivable and payable ageing.
-   Expense management.
-   Trial balance, profit and loss, and balance sheet.
-   Bank reconciliation.
-   Tax configuration and financial-year controls.

Financial and tax rules must be configurable and reviewed by a qualified
local accountant. Do not claim legal or FBR compliance without verifying
current requirements and obtaining appropriate business approval. Do not
hard-code tax rates.

### I. Costing and Management Reports

-   Raw material cost.
-   Direct labour and production overheads where data is available.
-   Work-in-progress and finished-goods costing.
-   Wastage and production variance.
-   Product/order profitability.
-   Actual versus estimated cost.
-   Clearly document the selected costing method and obtain approval
    before changing it.

### J. Users, Roles and Approvals

-   Owner, administrator, finance manager, accountant, purchase officer,
    store manager, production manager, quality officer, sales officer
    and read-only roles.
-   Role-based permissions at module and action level.
-   Approval limits and multi-step approvals where needed.
-   User activity and audit history.

### K. Reports and Exports

Every important module should have a consistent report experience: -
Clear report title and purpose. - Date range and useful filters. -
Search, sorting and pagination. - Totals and subtotals where
meaningful. - View details and drill-down. - Export to PDF, Excel and
CSV where appropriate. - Print-friendly layout. - Company name, report
title, generation date and selected filters in exported reports. -
Permission checks before showing or exporting data.

Do not create fake report data in production. Clearly label demo or
sample data.

## 6. Pakistan Localization

-   Default currency: PKR, displayed consistently (for example, Rs.
    125,000.00).
-   Default timezone: Asia/Karachi.
-   Store timestamps safely and display them in the configured business
    timezone.
-   Support English initially and design the interface so Urdu
    localization can be added without rebuilding layouts.
-   Support configurable fiscal year, invoice numbering, tax settings
    and payment terms.
-   Support local business contact/address fields and common payment
    methods.
-   Use decimal precision appropriate to each unit and financial
    calculation.
-   Never assume all textile businesses use the same tax treatment,
    units, fiscal year or production workflow.

## 7. UI/UX and Design System

Create a premium, professional business interface that feels trustworthy
and calm. It should be approachable for accountants and factory staff
who may not be highly technical.

### Visual direction

-   Primary: deep navy blue for navigation and important actions.
-   Secondary: teal for positive actions and highlights.
-   Background: soft neutral/off-white.
-   Cards: white or subtle neutral surfaces with restrained borders and
    shadows.
-   Status colors: consistent semantic colors for success, warning,
    error and information.
-   Avoid excessive gradients, neon colors, clutter and decorative
    animations.
-   Maintain strong text contrast and readable typography.

### Layout

-   Persistent left sidebar with collapsible navigation.
-   Top bar with page title, global search, notifications, help and user
    menu.
-   Breadcrumbs on nested pages.
-   Main content area with clear page hierarchy.
-   Dashboard cards for key metrics.
-   Tables with readable density, filters, pagination and useful empty
    states.
-   Forms grouped into logical sections with clear labels and helpful
    examples.
-   Confirmations for destructive or irreversible actions.

### Usability requirements

-   Keep common actions visible and predictable.
-   Use plain business language, not developer terminology.
-   Show loading, success, empty, validation and error states.
-   Prevent accidental double submission.
-   Preserve entered form data when safe after recoverable errors.
-   Provide keyboard accessibility and visible focus states.
-   Use responsive layouts and touch-friendly controls.
-   Use confirmation dialogs for deletion, posting, reversal and other
    high-impact actions.
-   Do not rely on color alone to communicate status.
-   Provide tooltips only when they genuinely clarify an icon or
    unfamiliar action.

### Theme support

Provide a consistent light theme first. Add a dark theme only if it can
be implemented with accessible contrast and full component coverage.
Persist each user's theme preference safely.

## 8. Database Design and Data Integrity

Design a normalized relational schema with clear relationships and
constraints. Avoid one giant table or unstructured JSON for core
business records.

### General rules

-   Use UUID primary keys for major entities.
-   Add `created_at`, `updated_at`, and appropriate creator/updater
    references.
-   Use foreign keys, indexes, unique constraints and check constraints.
-   Use decimal/numeric database types for money and measured
    quantities; never use floating-point types for financial values.
-   Store currency explicitly where multi-currency transactions may be
    supported.
-   Use soft deletion only where business and audit rules justify it;
    never silently erase posted financial history.
-   Use transactions for operations that update multiple related
    records.
-   Design indexes based on real query patterns.
-   Include company/tenant ownership on business records if the product
    supports multiple companies.
-   Prevent cross-company data access at the database level using RLS
    and verified tenant relationships.

### Accounting integrity

-   Use double-entry accounting: each posted journal entry must balance.
-   Draft transactions may be edited according to permissions; posted
    transactions should be immutable.
-   Correct posted transactions through controlled reversal or
    adjustment workflows.
-   Store a traceable link from ledger entries to their source
    documents.
-   Do not silently modify historical posted totals when master data
    changes.
-   Use database transactions or safe server-side procedures for posting
    operations.

### Inventory integrity

-   Maintain a traceable stock movement ledger.
-   Every stock change must have a source document or authorized
    adjustment reason.
-   Avoid updating only a displayed stock total without recording the
    movement.
-   Define and test rules for returns, transfers, reservations, wastage
    and production consumption.
-   Make stock posting atomic so partial updates cannot leave the system
    inconsistent.

### Migrations

-   Commit schema changes as migrations.
-   Never make undocumented production database changes.
-   Review destructive migrations carefully.
-   Seed only clearly identified development/demo data.
-   Keep development, staging and production environments separate.

## 9. Security and Access Control

Security is a core requirement, not a later enhancement.

-   Enable RLS on every exposed table containing company or user data.
-   Write explicit SELECT, INSERT, UPDATE and DELETE policies as
    appropriate.
-   Test policies with users from different roles and companies.
-   Never trust a company ID, role, price, amount or permission supplied
    by the browser.
-   Verify authorization on the server for every sensitive operation.
-   Keep service-role credentials server-only.
-   Validate and sanitize all external input.
-   Protect file uploads with authorization, type/size restrictions and
    private storage policies.
-   Use secure session handling and current Supabase-recommended
    authentication patterns.
-   Rate-limit sensitive endpoints where appropriate.
-   Avoid logging passwords, tokens, secrets or unnecessary personal
    information.
-   Record audit events for sensitive actions.
-   Provide safe error messages without leaking stack traces or database
    details.
-   Use least-privilege access for integrations and service credentials.

## 10. Audit Trail and Approvals

Maintain an auditable history for important business events: -
Login/security events where appropriate. - Create, update, approve,
reject, post, reverse and cancel actions. - User, timestamp, action,
record reference and relevant change summary. - Approval status,
approver and approval timestamp. - Reason for sensitive adjustments.

Audit records should be protected against ordinary users editing or
deleting them. Avoid storing unnecessary sensitive data in audit
payloads.

## 11. Reports and Performance

-   Use server-side filtering, sorting and pagination for large
    datasets.
-   Do not load an entire factory's transaction history into the
    browser.
-   Optimize report queries with suitable indexes and reviewed SQL.
-   Use aggregate queries or carefully designed views for dashboard
    metrics.
-   Ensure totals match the underlying transactions.
-   Include clear date boundaries and timezone handling.
-   Make exports respect the exact filters and permissions applied on
    screen.
-   For large exports, use a safe background job or streaming approach
    rather than blocking the browser.
-   Show when a report was generated and which filters were used.
-   Never invent values when data is missing; show a clear empty or
    unavailable state.

## 12. Code Quality and Project Structure

Use a clear feature-oriented structure. Adapt it to the existing
repository rather than moving files unnecessarily.

Suggested structure:

``` text
src/
  app/
    (auth)/
    (dashboard)/
    api/
  components/
    ui/
    layout/
    shared/
  features/
    dashboard/
    accounts/
    sales/
    purchases/
    inventory/
    production/
    quality/
    reports/
    users/
  lib/
    supabase/
    auth/
    permissions/
    validations/
    formatting/
  server/
    services/
    repositories/
    actions/
  types/
supabase/
  migrations/
  seed.sql
tests/
  unit/
  integration/
  e2e/
```

Rules: - Follow existing repository conventions when they are sound. -
Keep components small and focused. - Reuse shared form, table, dialog,
filter and report components. - Use strict TypeScript; avoid `any`. If
unavoidable, explain and isolate it. - Centralize formatting for PKR,
dates, quantities and document numbers. - Keep validation schemas close
to their feature. - Separate database access from presentation. - Avoid
duplicated business rules. - Add comments for non-obvious business
logic, not for obvious code. - Do not leave dead code, placeholder
buttons or fake interactions in completed features.

## 13. Testing and Quality Assurance

Before marking work complete: - Run formatting and lint checks. - Run
TypeScript type checking. - Run relevant unit and integration tests. -
Run end-to-end tests for critical user journeys. - Test authentication
and role permissions. - Test RLS policies, including cross-company
access attempts. - Test accounting balance rules. - Test stock movement
and concurrency-sensitive workflows. - Test validation, empty states,
loading states and error states. - Test report filters and export totals
against source records. - Test responsive layouts at common screen
sizes. - Fix errors introduced by the change; do not hide them by
weakening types or disabling checks.

Critical journeys to cover: 1. Sign in and access only authorized
modules. 2. Create a customer and sales order. 3. Create a purchase
order and receive stock. 4. Issue materials to a production order. 5.
Record production output and wastage. 6. Receive finished goods into
inventory. 7. Create and post a sales invoice. 8. Record a receipt and
verify customer balance. 9. Generate a financial or stock report and
export it. 10. Verify that an unauthorized user cannot view or change
restricted data.

## 14. Cursor Agent Workflow

For every task, follow this process:

### Step 1 --- Inspect

-   Inspect the existing repository, package scripts, folder structure
    and relevant files.
-   Identify the current architecture and conventions.
-   Read relevant project documentation and environment examples.
-   Do not assume the repository is empty.

### Step 2 --- Plan

-   Restate the requested outcome in practical terms.
-   Identify affected features, database tables, permissions and
    reports.
-   Identify risks, dependencies and unanswered business questions.
-   For large work, present a short implementation plan before making
    broad changes.

### Step 3 --- Implement

-   Make the smallest coherent change that solves the requirement.
-   Reuse existing patterns and shared components.
-   Add migrations, validation, permissions and tests where required.
-   Keep the UI consistent with the design system.
-   Do not replace working code or redesign unrelated pages without a
    reason.

### Step 4 --- Verify

-   Run the relevant checks and tests.
-   Review the diff for accidental changes, security issues and
    unfinished UI.
-   Confirm that database and UI behavior agree.
-   Report any checks that could not be run and why.

### Step 5 --- Explain

At completion, provide: - What was implemented. - Important files
changed. - Database migrations or environment variables required. -
Tests/checks performed and their results. - Any known limitations or
decisions requiring business confirmation. - The next sensible
development step.

## 15. Non-Negotiable Rules

-   Never fabricate business requirements, financial results or
    compliance claims.
-   Never use production data as demo data or commit real customer data.
-   Never expose secrets or service-role credentials.
-   Never bypass RLS to make a feature work.
-   Never implement financial posting or stock movement as a sequence of
    unsafe independent writes.
-   Never allow a posted financial document to be silently edited or
    deleted.
-   Never show a report total that cannot be reconciled to source
    records.
-   Never leave a visible button that does nothing.
-   Never use fake charts or hard-coded KPIs in a production dashboard.
-   Never install a package without checking whether the project already
    has an appropriate dependency.
-   Never upgrade the whole stack without checking compatibility and
    explaining the impact.
-   Never claim a feature is tested unless the relevant test was
    actually run.
-   Ask before making irreversible changes or choosing a
    business-critical accounting policy.

## 16. Recommended Delivery Phases

Build in practical phases, keeping the application usable at every
stage.

### Phase 1 --- Foundation

-   Repository setup and architecture.
-   Authentication and company setup.
-   User roles and permissions.
-   Design system and dashboard shell.
-   Master data and audit foundation.

### Phase 2 --- Core Business Operations

-   Customers and suppliers.
-   Sales and purchase workflows.
-   Warehouses and inventory ledger.
-   Basic invoices, receipts and payments.

### Phase 3 --- Textile Production

-   Production orders and workflow stages.
-   Material issue and return.
-   Output, wastage and work-in-progress.
-   Quality inspection and traceability.

### Phase 4 --- Finance and Costing

-   Chart of accounts and double-entry ledger.
-   Journals, cash and bank.
-   Receivables and payables.
-   Costing and financial statements.

### Phase 5 --- Reports and Optimization

-   Executive reporting.
-   One-click exports.
-   Alerts and approval workflows.
-   Performance, accessibility and security hardening.

Do not mark a phase complete merely because its screens exist. Its
workflows, database rules, permissions, error states and tests must
work.

## 17. Definition of Done

A feature is complete only when: - The business workflow is understood
and implemented. - UI is consistent, responsive and accessible. - Forms
have client-side and server-side validation. - Database constraints and
RLS policies are in place. - Permissions are enforced on sensitive
operations. - Loading, empty, success and error states exist. -
Important actions are auditable. - Reports reconcile with source
records. - Relevant tests and checks pass. - Documentation is updated. -
No fake or non-functional controls remain.

**Final instruction:** Build this product as a dependable business
system for real Pakistani textile manufacturers. Prioritize correctness,
clarity, traceability, security and ease of use over flashy features or
unnecessary complexity.
