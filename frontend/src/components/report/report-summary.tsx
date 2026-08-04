import {
  FileText,
  CalendarDays,
  Wallet,
  Plane,
  Users,
} from "lucide-react";

import ReportStatCard from "./report-stat-card";

import { getReportSummary } from "@/services/report";

export default function ReportSummary() {
  const summary = getReportSummary();

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">

      <ReportStatCard
        title="Total Reports"
        value={summary.totalReports}
        icon={FileText}
        iconColor="text-violet-600"
      />

      <ReportStatCard
        title="Attendance"
        value={summary.attendanceReports}
        icon={CalendarDays}
        iconColor="text-blue-600"
      />

      <ReportStatCard
        title="Payroll"
        value={summary.payrollReports}
        icon={Wallet}
        iconColor="text-green-600"
      />

      <ReportStatCard
        title="Leave"
        value={summary.leaveReports}
        icon={Plane}
        iconColor="text-orange-600"
      />

      <ReportStatCard
        title="Employee"
        value={summary.employeeReports}
        icon={Users}
        iconColor="text-pink-600"
      />

    </div>
  );
}