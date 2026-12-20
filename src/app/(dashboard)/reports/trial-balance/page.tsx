import { ReportShell } from "@/components/shared/report-shell";

export default function TrialBalancePage() {
  return (
    <ReportShell
      title="Trial balance"
      description="Debits and credits from posted journal lines for the selected period."
      pathLabel="Trial balance"
    />
  );
}
