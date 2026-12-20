# Textile ERP — Pakistani Textile Manufacturing

> A learning project by **[Ahmad Basit](https://ahmadbasit.com)**. More tutorials, courses and projects at **[ahmadbasit.com](https://ahmadbasit.com)**.

A connected web ERP (Enterprise Resource Planning) system for Pakistani textile mills, covering sales, purchases, inventory, production, quality control, accounts, costing and reports, all in one app.

This README is written for **students**. It explains what the project is, why it matters, how it is built, and how to learn from it step by step.

---

## Why this project is important

Most programming tutorials build todo apps or clones. Real companies pay for software that runs their **business operations**, and that is what an ERP does.

### 1. It solves a real problem in Pakistan
Textiles are among Pakistan's largest industries and export sectors. Many mills still run on paper registers, Excel sheets, or disconnected software. Owners struggle to answer simple questions:
- How much stock do we have right now, and what is it worth?
- Which customers owe us money, and for how long?
- How much yarn did this production order consume, and how much was wasted?
- Did we make a profit this month?

An ERP answers these from **one source of truth**.

### 2. It teaches skills that the job market wants
By studying this codebase you practise:

| Skill | Where you see it |
| --- | --- |
| Modern full-stack React | Next.js App Router, Server Components, TypeScript |
| Relational database design | 45+ normalized PostgreSQL tables with foreign keys and constraints |
| Security | Supabase Auth and **Row Level Security (RLS)** for multi-company isolation |
| Business logic | Double-entry accounting, stock ledgers, production costing |
| Data integrity | Immutable posted documents, audit trail, no negative stock |
| Testing | Vitest unit tests and Playwright end-to-end tests |
| Reporting | Trial balance, P&L, balance sheet, ledgers, PDF/Excel export |

### 3. It teaches you to think like a software engineer
Writing code is only part of the job. You also have to understand the business workflow, protect financial data, keep records traceable, and make the UI simple for non-technical users. The [AGENTS.md](AGENTS.md) file documents these engineering principles, and you should read it.

---

## Tech stack

- **Next.js** (App Router) + **React** + **TypeScript** (strict)
- **Supabase**: PostgreSQL, Auth, Storage, Row Level Security
- **Tailwind CSS** with accessible UI primitives
- **React Hook Form** + **Zod** for forms and validation
- **TanStack Table** for data tables, **Recharts** for charts
- **jsPDF** and **xlsx** for PDF/Excel exports
- **Vitest** (unit) and **Playwright** (end-to-end) for testing

---

## ERP modules

| Module | What it does |
| --- | --- |
| **Dashboard** | Key business figures at a glance |
| **Masters** | Company, branches, warehouses, units, items, categories |
| **Sales** | Customers, quotations, orders, deliveries, invoices, credit notes |
| **Purchases** | Suppliers, purchase requests, orders, goods receipts, bills, debit notes |
| **Inventory** | Items, stock balances, stock ledger, transfers, adjustments, physical counts |
| **Production** | Stage templates (warping, weaving, dyeing…), production orders, material issue, output and wastage |
| **Quality** | Inspections, lot quality history |
| **Accounts** | Chart of accounts, journals, receipts, payments, bank reconciliation |
| **Costing** | Order costing and variance analysis |
| **Reports** | Trial balance, profit & loss, balance sheet, customer/supplier ledgers, stock valuation |
| **Users & Approvals** | Roles, permissions, approval workflow, audit log |
| **Settings** | Company settings and configurable tax rates |

---

## Project structure

```text
src/
  app/
    (auth)/          → login and signup pages
    (dashboard)/     → every ERP module page (sales, inventory, accounts, …)
    api/             → API routes (e.g. health check)
  components/
    layout/          → sidebar, topbar, breadcrumbs
    shared/          → reusable report shell, module workspace
    ui/              → buttons, cards, inputs, badges
  lib/
    formatting/      → PKR currency formatting (Rs. 125,000.00)
    permissions/     → module-level permission definitions
    supabase/        → browser / server Supabase clients
    validations/     → shared Zod schemas
  server/
    services/        → business logic: journals, stock movements, audit
  types/             → TypeScript database types
supabase/
  migrations/        → database schema, applied in order
  seed.sql           → development roles and permissions
tests/
  unit/              → Vitest tests (formatting, journal balance, validation)
  e2e/               → Playwright smoke tests
```

---

## Getting started

### Prerequisites
- [Node.js](https://nodejs.org) 20 or newer
- A free [Supabase](https://supabase.com) account

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/MianAhmadBasit/textile-erp-pakistan.git
   cd textile-erp-pakistan
   ```

2. **Create your environment file**
   ```bash
   cp .env.example .env.local      # macOS / Linux
   copy .env.example .env.local    # Windows
   ```
   Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from your Supabase project settings. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only and **never commit it**.

3. **Set up the database**
   In the Supabase SQL editor, run the files in `supabase/migrations/` **in order** (`…0001` → `…0005`), then optionally run `supabase/seed.sql` for development roles and permissions.

4. **Install and run**
   ```bash
   npm install
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000). Without Supabase configured you can still browse the dashboard shell, but sign-in needs the environment variables.

### Useful scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript type checking |
| `npm run lint` | ESLint |
| `npm run test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end tests (Playwright) |

---

## Suggested learning path for students

Go through the project in this order. Each step builds on the previous one.

1. **Read the business rules.** Open [AGENTS.md](AGENTS.md). Understand *why* posted invoices can't be edited, and why stock can't go negative.
2. **Study the database.** Read `supabase/migrations/20250313000001_foundation.sql`. Look at how `companies`, `roles`, `user_roles` and `audit_events` relate, and find the RLS policies.
3. **Understand double-entry accounting.** Open `src/server/services/journals.ts`. Every journal must have total debits equal to total credits. Then read `tests/unit/journals-balance.test.ts` to see how that rule is tested.
4. **Understand the stock ledger.** Open `src/server/services/stock.ts`. Stock is never "just edited". Every change is a *movement* with a source document.
5. **Explore the UI.** Start from `src/app/(dashboard)/layout.tsx`, then the sidebar in `src/components/layout/sidebar.tsx`, then any module page.
6. **Learn localization.** See `src/lib/formatting/pkr.ts` for Pakistani Rupee formatting and the Asia/Karachi timezone.
7. **Run the tests.** `npm run test`. Then break a rule on purpose (for example, unbalance a journal) and watch a test fail.

### Practice exercises
- Add a new field (e.g. NTN number) to suppliers: migration → type → form → validation.
- Build a new report, such as "Top 10 customers by sales", using the shared `report-shell` component.
- Add a unit test for the stock rule that blocks negative stock.
- Add Urdu translations for the sidebar labels.

---

## Key concepts you will learn

- **Multi-tenancy:** every business record has a `company_id`, and RLS ensures one company can never see another company's data.
- **Double-entry bookkeeping:** every financial transaction has equal debits and credits.
- **Immutability:** posted documents are corrected by *reversal*, never silently edited or deleted.
- **Audit trail:** important actions record who did what, and when.
- **Weighted average costing:** how stock value is calculated. (Provisional; a real business should confirm its costing method with a qualified accountant.)

---

## Important notes

- This is an **educational project** that is still in development. Tax and accounting rules are configurable and must be reviewed by a qualified local accountant before real business use. Nothing here claims FBR compliance.
- Never commit `.env.local` or any service-role keys.
- Any demo data is for development only.

---

## About the author

Built and maintained by **Mian Ahmad Basit**, trainer and developer from Lahore, Pakistan.

🌐 **Website:** [ahmadbasit.com](https://ahmadbasit.com)
💻 **GitHub:** [@MianAhmadBasit](https://github.com/MianAhmadBasit)

If this project helped you learn, give it a ⭐ on GitHub and visit **[ahmadbasit.com](https://ahmadbasit.com)** for more learning resources.
