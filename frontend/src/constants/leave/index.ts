import type {
  Leave,
  LeaveSummary,
} from "@/types/leave";

/* ==========================================================
   Leave Summary
========================================================== */

export const leaveSummary: LeaveSummary = {
  totalRequests: 18,
  pending: 4,
  approved: 12,
  rejected: 2,
  onLeaveToday: 5,
};

/* ==========================================================
   Leave Requests
========================================================== */

export const leaves: Leave[] = [
  {
    id: "1",
    employeeId: "1",
    employeeCode: "EMP-1001",
    employeeName: "Aman Rajput",
    department: "IT",
    leaveType: "Casual Leave",
    fromDate: "2026-08-05",
    toDate: "2026-08-06",
    totalDays: 2,
    reason: "Family Function",
    appliedOn: "2026-07-30",
    status: "Pending",
  },
  {
    id: "2",
    employeeId: "2",
    employeeCode: "EMP-1002",
    employeeName: "Neha Sharma",
    department: "HR",
    leaveType: "Sick Leave",
    fromDate: "2026-07-28",
    toDate: "2026-07-29",
    totalDays: 2,
    reason: "Viral Fever",
    appliedOn: "2026-07-27",
    status: "Approved",
  },
  {
    id: "3",
    employeeId: "3",
    employeeCode: "EMP-1003",
    employeeName: "Priya Verma",
    department: "Marketing",
    leaveType: "Earned Leave",
    fromDate: "2026-08-10",
    toDate: "2026-08-15",
    totalDays: 6,
    reason: "Vacation",
    appliedOn: "2026-07-25",
    status: "Approved",
  },
  {
    id: "4",
    employeeId: "4",
    employeeCode: "EMP-1004",
    employeeName: "Rohit Singh",
    department: "Finance",
    leaveType: "Leave Without Pay",
    fromDate: "2026-08-02",
    toDate: "2026-08-03",
    totalDays: 2,
    reason: "Personal Work",
    appliedOn: "2026-07-29",
    status: "Rejected",
  },
  {
    id: "5",
    employeeId: "5",
    employeeCode: "EMP-1005",
    employeeName: "Vikram Kumar",
    department: "Operations",
    leaveType: "Casual Leave",
    fromDate: "2026-08-12",
    toDate: "2026-08-13",
    totalDays: 2,
    reason: "Marriage Ceremony",
    appliedOn: "2026-07-31",
    status: "Pending",
  },
];