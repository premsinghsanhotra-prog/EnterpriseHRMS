import {
  Users,
  UserCheck,
  UserX,
  CalendarClock,
  Clock3,
} from "lucide-react";

import AttendanceStatCard from "./attendance-stat-card";

import { getAttendanceSummary } from "@/services/attendance";

export default function AttendanceSummary() {
  const summary = getAttendanceSummary();

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
      <AttendanceStatCard
        title="Total Employees"
        value={summary.totalEmployees}
        icon={Users}
        color="bg-gradient-to-r from-violet-500 to-indigo-600"
      />

      <AttendanceStatCard
        title="Present"
        value={summary.present}
        icon={UserCheck}
        color="bg-gradient-to-r from-green-500 to-emerald-600"
      />

      <AttendanceStatCard
        title="Absent"
        value={summary.absent}
        icon={UserX}
        color="bg-gradient-to-r from-red-500 to-rose-600"
      />

      <AttendanceStatCard
        title="Leave"
        value={summary.leave}
        icon={CalendarClock}
        color="bg-gradient-to-r from-yellow-500 to-orange-500"
      />

      <AttendanceStatCard
        title="Late"
        value={summary.late}
        icon={Clock3}
        color="bg-gradient-to-r from-sky-500 to-cyan-600"
      />
    </div>
  );
}