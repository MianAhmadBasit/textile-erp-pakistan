import { ReportShell } from "@/components/shared/report-shell";

export default function StockValuationPage() {
  return (
    <ReportShell
      title="Stock valuation"
      description="On-hand quantity × weighted-average cost by warehouse and item."
      pathLabel="Stock valuation"
    />
  );
}
