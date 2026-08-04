export type LeaveStatus =
  | "Pending"
  | "Approved"
  | "Rejected";

export type LeaveType =
  | "Casual Leave"
  | "Sick Leave"
  | "Earned Leave"
  | "Maternity Leave"
  | "Paternity Leave"
  | "Leave Without Pay";

export interface Leave {
  id: string;

  employeeId: string;

  employeeCode: string;

  employeeName: string;

  department: string;

  leaveType: LeaveType;

  fromDate: string;

  toDate: string;

  totalDays: number;

  reason: string;

  appliedOn: string;

  status: LeaveStatus;
}

export interface LeaveSummary {
  totalRequests: number;

  pending: number;

  approved: number;

  rejected: number;

  onLeaveToday: number;
}