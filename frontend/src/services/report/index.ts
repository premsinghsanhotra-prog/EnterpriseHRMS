import { reports, reportSummary } from "@/constants/report";

import type {
  Report,
  ReportSummary,
  ReportType,
  ReportStatus,
} from "@/types/report";

/* ==========================================================
   Get All Reports
========================================================== */

export function getReports(): Report[] {
  return reports;
}

/* ==========================================================
   Get Report Summary
========================================================== */

export function getReportSummary(): ReportSummary {
  return reportSummary;
}

/* ==========================================================
   Get Report By ID
========================================================== */

export function getReportById(
  id: string
): Report | undefined {
  return reports.find(
    (report) => report.id === id
  );
}

/* ==========================================================
   Filter By Type
========================================================== */

export function getReportsByType(
  type: ReportType
): Report[] {
  return reports.filter(
    (report) => report.type === type
  );
}

/* ==========================================================
   Filter By Status
========================================================== */

export function getReportsByStatus(
  status: ReportStatus
): Report[] {
  return reports.filter(
    (report) => report.status === status
  );
}

/* ==========================================================
   Search Reports
========================================================== */

export function searchReports(
  keyword: string
): Report[] {
  const search = keyword.toLowerCase();

  return reports.filter((report) =>
    report.title.toLowerCase().includes(search)
  );
}