import {
  attendances,
  attendanceSummary,
} from "@/constants/attendance";

import type {
  Attendance,
  AttendanceSummary,
} from "@/types/attendance";

/* ==========================================================
   Get Attendance Summary
========================================================== */

export function getAttendanceSummary(): AttendanceSummary {
  return attendanceSummary;
}

/* ==========================================================
   Get All Attendance
========================================================== */

export function getAttendance(): Attendance[] {
  return attendances;
}

/* ==========================================================
   Get Attendance By Employee
========================================================== */

export function getAttendanceByEmployee(
  employeeId: string
): Attendance[] {
  return attendances.filter(
    (attendance) => attendance.employeeId === employeeId
  );
}

/* ==========================================================
   Get Attendance By Status
========================================================== */

export function getAttendanceByStatus(
  status: Attendance["status"]
): Attendance[] {
  return attendances.filter(
    (attendance) => attendance.status === status
  );
}

/* ==========================================================
   Search Attendance
========================================================== */

export function searchAttendance(
  keyword: string
): Attendance[] {
  const search = keyword.toLowerCase();

  return attendances.filter(
    (attendance) =>
      attendance.employeeName
        .toLowerCase()
        .includes(search) ||
      attendance.employeeCode
        .toLowerCase()
        .includes(search) ||
      attendance.department
        .toLowerCase()
        .includes(search)
  );
}