export interface ReportKpi {
  label: string;
  value: string;
  delta: string;
}

export interface ReportSection {
  slug: string;
  title: string;
  subtitle: string;
  metrics: Array<{ label: string; value: string }>;
}
