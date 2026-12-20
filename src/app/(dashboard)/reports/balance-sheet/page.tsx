import { ReportShell } from "@/components/shared/report-shell";

export default function BalanceSheetPage() {
  return (
    <ReportShell
      title="Balance sheet"
      description="Assets, liabilities, and equity as of the end date."
      pathLabel="Balance sheet"
    />
  );
}
