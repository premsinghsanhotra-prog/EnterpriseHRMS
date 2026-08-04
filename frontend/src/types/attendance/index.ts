export type AttendanceStatus =
  | "Present"
  | "Absent"
  | "Leave"
  | "Half Day"
  | "Late";

export interface Attendance {
  id: string;

  employeeId: string;

  employeeCode: string;

  employeeName: string;

  department: string;

  date: string;

  checkIn: string;

  checkOut: string;

  workingHours: string;

  overtime: string;

  status: AttendanceStatus;
}

export interface AttendanceSummary {
  totalEmployees: number;

  present: number;

  absent: number;

  leave: number;

  halfDay: number;

  late: number;
}