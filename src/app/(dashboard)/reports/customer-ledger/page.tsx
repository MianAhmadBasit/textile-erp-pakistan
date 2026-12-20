import { ReportShell } from "@/components/shared/report-shell";

export default function CustomerLedgerPage() {
  return (
    <ReportShell
      title="Customer ledger"
      description="Invoice, credit note, and receipt movements per customer."
      pathLabel="Customer ledger"
    />
  );
}
