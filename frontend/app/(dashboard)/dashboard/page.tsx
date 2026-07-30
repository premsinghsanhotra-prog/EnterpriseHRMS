import AttendanceOverview from "@/components/dashboard/attendance-overview/attendance-overview";
import DepartmentSummary from "@/components/dashboard/department-summary/department-summary";
import EmployeeChart from "@/components/dashboard/employee-chart/employee-chart";
import HolidaySummary from "@/components/dashboard/holiday-summary/holiday-summary";
import LeaveSummary from "@/components/dashboard/leave-summary/leave-summary";
import PayrollSummary from "@/components/dashboard/payroll-summary/payroll-summary";
import QuickActions from "@/components/dashboard/quick-actions/quick-actions";
import RecentActivity from "@/components/dashboard/recent-activity/recent-activity";
import RecentEmployees from "@/components/dashboard/recent-employees/recent-employees";
import RecentLeaves from "@/components/dashboard/recent-leaves/recent-leaves";
import StatsCard from "@/components/dashboard/stats-card/stats-card";
import UpcomingBirthdays from "@/components/dashboard/upcoming-birthdays/upcoming-birthdays";
import Announcements from "@/components/dashboard/announcements/announcements";
import PageHeader from "@/components/ui/page-header/page-header";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Welcome to Enterprise HRMS."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Total Employees" value={0} />
        <StatsCard title="Present Today" value={0} />
        <StatsCard title="On Leave" value={0} />
        <StatsCard title="Departments" value={0} />
      </div>

      <div className="mt-6">
        <AttendanceOverview />
      </div>

      <div className="mt-6">
        <LeaveSummary />
      </div>

      <div className="mt-6">
        <DepartmentSummary />
      </div>

      <div className="mt-6">
        <PayrollSummary />
      </div>

      <div className="mt-6">
        <EmployeeChart />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <HolidaySummary />
        <UpcomingBirthdays />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Announcements />
        <RecentLeaves />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <RecentEmployees />
        <RecentActivity />
      </div>

      <div className="mt-6">
        <QuickActions />
      </div>
    </>
  );
}