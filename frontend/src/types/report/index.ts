export type ReportType =
  | "Attendance"
  | "Payroll"
  | "Leave"
  | "Employee"
  | "Department";

export type ReportStatus =
  | "Generated"
  | "Pending";

export interface Report {
  id: string;

  title: string;

  type: ReportType;

  month: string;

  generatedBy: string;

  generatedDate: string;

  status: ReportStatus;

  fileSize: string;
}

export interface ReportSummary {
  totalReports: number;

  attendanceReports: number;

  payrollReports: number;

  leaveReports: number;

  employeeReports: number;
}