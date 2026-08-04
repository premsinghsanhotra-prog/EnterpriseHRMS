import {
  Activity,
  CalendarClock,
  CheckCircle2,
  Clock3,
  LayoutDashboard,
  UserPlus,
  Users,
  Wallet,
  Building2,
} from "lucide-react";

import type {
  Announcement,
  Birthday,
  DashboardStat,
  Holiday,
  LeaveRequest,
  QuickAction,
  RecentActivity,
  RecentEmployee,
} from "@/types/dashboard";

/* ==========================================================
   Dashboard Stats
========================================================== */

export const dashboardStats: DashboardStat[] = [
  {
    id: 1,
    title: "Total Employees",
    value: 248,
    trend: "+12%",
    description: "Compared to last month",
    icon: Users,
  },
  {
    id: 2,
    title: "Present Today",
    value: 231,
    trend: "+4%",
    description: "Attendance rate improved",
    icon: CheckCircle2,
  },
  {
    id: 3,
    title: "On Leave",
    value: 5,
    trend: "-2%",
    description: "Approved leave requests",
    icon: CalendarClock,
  },
  {
    id: 4,
    title: "Pending Tasks",
    value: 18,
    trend: "+6%",
    description: "Requires attention",
    icon: Clock3,
  },
];

/* ==========================================================
   Quick Actions
========================================================== */

export const quickActions: QuickAction[] = [
  {
    id: 1,
    title: "Add Employee",
    description: "Create a new employee profile",
    icon: UserPlus,
    color: "from-violet-500 to-indigo-600",
  },
  {
    id: 2,
    title: "Attendance",
    description: "Mark today's attendance",
    icon: CheckCircle2,
    color: "from-green-500 to-emerald-600",
  },
  {
    id: 3,
    title: "Payroll",
    description: "Generate monthly payroll",
    icon: Wallet,
    color: "from-orange-500 to-amber-600",
  },
  {
    id: 4,
    title: "Reports",
    description: "Open reports dashboard",
    icon: Activity,
    color: "from-sky-500 to-cyan-600",
  },
];

/* ==========================================================
   Recent Employees
========================================================== */

export const recentEmployees: RecentEmployee[] = [
  {
    id: "EMP-1001",
    name: "Aman Rajput",
    initials: "AR",
    department: "IT",
    designation: "Software Engineer",
    phone: "+91 98765 43210",
    status: "Active",
  },
  {
    id: "EMP-1002",
    name: "Neha Sharma",
    initials: "NS",
    department: "HR",
    designation: "HR Executive",
    phone: "+91 98765 43211",
    status: "Active",
  },
  {
    id: "EMP-1003",
    name: "Priya Verma",
    initials: "PV",
    department: "Marketing",
    designation: "Marketing Executive",
    phone: "+91 98765 43212",
    status: "On Leave",
  },
  {
    id: "EMP-1004",
    name: "Rohit Singh",
    initials: "RS",
    department: "Finance",
    designation: "Accountant",
    phone: "+91 98765 43213",
    status: "Active",
  },
];

/* ==========================================================
   Recent Activities
========================================================== */

export const recentActivities: RecentActivity[] = [
  {
    id: 1,
    title: "Attendance Marked",
    description: "231 employees marked present today",
    user: "System",
    time: "2 min ago",
    badge: "Attendance",
    color: "from-green-500 to-emerald-600",
    icon: CheckCircle2,
  },
  {
    id: 2,
    title: "New Employee Added",
    description: "Aman Rajput joined IT Department",
    user: "HR Team",
    time: "15 min ago",
    badge: "Employee",
    color: "from-blue-500 to-cyan-600",
    icon: UserPlus,
  },
  {
    id: 3,
    title: "Payroll Generated",
    description: "Salary generated for July 2026",
    user: "Payroll",
    time: "1 hour ago",
    badge: "Payroll",
    color: "from-violet-500 to-purple-600",
    icon: Wallet,
  },
];

/* ==========================================================
   Upcoming Birthdays
========================================================== */

export const birthdays: Birthday[] = [
  {
    id: 1,
    name: "Aman Rajput",
    department: "IT",
    date: "Tomorrow",
    avatar: "AR",
  },
  {
    id: 2,
    name: "Neha Sharma",
    department: "HR",
    date: "5 Aug",
    avatar: "NS",
  },
];

/* ==========================================================
   Upcoming Holidays
========================================================== */

export const holidays: Holiday[] = [
  {
    id: 1,
    title: "Independence Day",
    date: "15 Aug 2026",
    day: "Saturday",
  },
  {
    id: 2,
    title: "Raksha Bandhan",
    date: "28 Aug 2026",
    day: "Friday",
  },
];

/* ==========================================================
   Leave Requests
========================================================== */

export const leaveRequests: LeaveRequest[] = [
  {
    id: 1,
    employee: "Priya Verma",
    leaveType: "Casual Leave",
    days: 2,
    status: "Pending",
  },
];

/* ==========================================================
   Announcements
========================================================== */

export const announcements: Announcement[] = [
  {
    id: 1,
    title: "Monthly HR Meeting",
    description: "Friday at 2:00 PM in Conference Hall",
    date: "01 Aug 2026",
  },
];