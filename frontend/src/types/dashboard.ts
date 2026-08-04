import { LucideIcon } from "lucide-react";

/* ==========================================================
   Dashboard Statistics
========================================================== */

export interface DashboardStat {
  id: number;
  title: string;
  value: string | number;
  trend: string;
  description: string;
  icon: LucideIcon;
}

/* ==========================================================
   Quick Actions
========================================================== */

export interface QuickAction {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

/* ==========================================================
   Recent Employees
========================================================== */

export interface RecentEmployee {
  id: string;
  name: string;
  initials: string;
  department: string;
  designation: string;
  phone: string;
  status: "Active" | "Inactive" | "On Leave";
}

/* ==========================================================
   Recent Activities
========================================================== */

export interface RecentActivity {
  id: number;
  title: string;
  description: string;
  user: string;
  time: string;
  badge: string;
  color: string;
  icon: LucideIcon;
}

/* ==========================================================
   Birthdays
========================================================== */

export interface Birthday {
  id: number;
  name: string;
  department: string;
  date: string;
  avatar: string;
}

/* ==========================================================
   Holidays
========================================================== */

export interface Holiday {
  id: number;
  title: string;
  date: string;
  day: string;
}

/* ==========================================================
   Leave Requests
========================================================== */

export interface LeaveRequest {
  id: number;
  employee: string;
  leaveType: string;
  days: number;
  status: "Pending" | "Approved" | "Rejected";
}

/* ==========================================================
   Announcements
========================================================== */

export interface Announcement {
  id: number;
  title: string;
  description: string;
  date: string;
}