import {
  FileText,
  Clock3,
  CheckCircle2,
  XCircle,
  CalendarDays,
} from "lucide-react";

import LeaveStatCard from "./leave-stat-card";

import { getLeaveSummary } from "@/services/leave";

export default function LeaveSummary() {
  const summary = getLeaveSummary();

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
      <LeaveStatCard
        title="Total Requests"
        value={summary.totalRequests}
        icon={FileText}
        color="bg-gradient-to-r from-violet-500 to-indigo-600"
      />

      <LeaveStatCard
        title="Pending"
        value={summary.pending}
        icon={Clock3}
        color="bg-gradient-to-r from-yellow-500 to-orange-500"
      />

      <LeaveStatCard
        title="Approved"
        value={summary.approved}
        icon={CheckCircle2}
        color="bg-gradient-to-r from-green-500 to-emerald-600"
      />

      <LeaveStatCard
        title="Rejected"
        value={summary.rejected}
        icon={XCircle}
        color="bg-gradient-to-r from-red-500 to-rose-600"
      />

      <LeaveStatCard
        title="On Leave Today"
        value={summary.onLeaveToday}
        icon={CalendarDays}
        color="bg-gradient-to-r from-sky-500 to-cyan-600"
      />
    </div>
  );
}