import DashboardLayout from "@/layouts/dashboard-layout";

import DashboardStatCard from "@/components/dashboard-stat-card";
import AttendanceOverview from "@/components/attendance-overview";
import QuickActions from "@/components/quick-actions";
import RecentEmployees from "@/components/recent-employees";
import RecentActivities from "@/components/recent-activities";

import { dashboardStats } from "@/constants/dashboard";

const today = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-8 text-white shadow-lg">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold">
                👋 Welcome back, Prem Singh
              </h1>

              <p className="mt-2 text-violet-100">
                Here's an overview of your Enterprise HRMS.
              </p>
            </div>

            <div className="rounded-xl bg-white/10 px-6 py-4 backdrop-blur">
              <p className="text-sm text-violet-100">Today</p>

              <h2 className="text-lg font-semibold">
                {today}
              </h2>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat) => (
            <DashboardStatCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              trend={stat.trend}
              description={stat.description}
            />
          ))}
        </div>

        {/* Attendance + Quick Actions */}
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <AttendanceOverview />
          </div>

          <QuickActions />
        </div>

        {/* Employees + Activities */}
        <div className="grid gap-6 xl:grid-cols-2">
          <RecentEmployees />

          <RecentActivities />
        </div>
      </div>
    </DashboardLayout>
  );
}