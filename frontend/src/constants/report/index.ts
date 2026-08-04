import type {
  Report,
  ReportSummary,
} from "@/types/report";

export const reports: Report[] = [
  {
    id: "RPT-1001",
    title: "July Attendance Report",
    type: "Attendance",
    month: "July 2026",
    generatedBy: "Prem Singh",
    generatedDate: "2026-08-01",
    status: "Generated",
    fileSize: "1.8 MB",
  },

  {
    id: "RPT-1002",
    title: "July Payroll Report",
    type: "Payroll",
    month: "July 2026",
    generatedBy: "Prem Singh",
    generatedDate: "2026-08-01",
    status: "Generated",
    fileSize: "2.4 MB",
  },

  {
    id: "RPT-1003",
    title: "Leave Summary",
    type: "Leave",
    month: "July 2026",
    generatedBy: "HR Team",
    generatedDate: "2026-08-02",
    status: "Pending",
    fileSize: "950 KB",
  },

  {
    id: "RPT-1004",
    title: "Employee Master Report",
    type: "Employee",
    month: "July 2026",
    generatedBy: "Admin",
    generatedDate: "2026-08-03",
    status: "Generated",
    fileSize: "3.1 MB",
  },

  {
    id: "RPT-1005",
    title: "Department Summary",
    type: "Department",
    month: "July 2026",
    generatedBy: "Admin",
    generatedDate: "2026-08-03",
    status: "Generated",
    fileSize: "1.2 MB",
  },
];

export const reportSummary: ReportSummary = {
  totalReports: reports.length,

  attendanceReports: reports.filter(
    (report) => report.type === "Attendance"
  ).length,

  payrollReports: reports.filter(
    (report) => report.type === "Payroll"
  ).length,

  leaveReports: reports.filter(
    (report) => report.type === "Leave"
  ).length,

  employeeReports: reports.filter(
    (report) => report.type === "Employee"
  ).length,
};