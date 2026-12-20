import { ReportShell } from "@/components/shared/report-shell";

export default function VariancesReportPage() {
  return (
    <ReportShell
      title="Production variances"
      description="Plan versus actual output and wastage by order."
      pathLabel="Variances"
    />
  );
}
