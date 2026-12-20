import { ReportShell } from "@/components/shared/report-shell";

export default function QualityReportPage() {
  return (
    <ReportShell
      title="Quality summary"
      description="Inspection outcomes, rejection quantities, and trends."
      pathLabel="Quality"
    />
  );
}
