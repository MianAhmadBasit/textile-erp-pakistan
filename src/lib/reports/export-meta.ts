export type ReportExportMeta = {
  companyName: string;
  reportTitle: string;
  generatedAt: string;
  timezone: string;
  filters: Record<string, string>;
};

export function buildExportBanner(meta: ReportExportMeta): string[] {
  const filterLine = Object.entries(meta.filters)
    .map(([key, value]) => `${key}: ${value}`)
    .join(" · ");
  return [
    meta.companyName,
    meta.reportTitle,
    `Generated: ${meta.generatedAt} (${meta.timezone})`,
    filterLine ? `Filters: ${filterLine}` : "Filters: none",
  ];
}

export function toCsv(headers: string[], rows: Array<Array<string | number>>): string {
  const escape = (value: string | number) => {
    const text = String(value);
    if (text.includes(",") || text.includes('"') || text.includes("\n")) {
      return `"${text.replaceAll('"', '""')}"`;
    }
    return text;
  };
  return [headers.map(escape).join(","), ...rows.map((row) => row.map(escape).join(","))].join("\n");
}
