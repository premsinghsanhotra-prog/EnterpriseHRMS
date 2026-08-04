import type {
  Attendance,
  AttendanceSummary,
} from "@/types/attendance";

/* ==========================================================
   Attendance Summary
========================================================== */

export const attendanceSummary: AttendanceSummary = {
  totalEmployees: 248,
  present: 231,
  absent: 9,
  leave: 5,
  halfDay: 1,
  late: 3,
};

/* ==========================================================
   Attendance Records
========================================================== */

export const attendances: Attendance[] = [
  {
    id: "1",
    employeeId: "1",
    employeeCode: "EMP-1001",
    employeeName: "Aman Rajput",
    department: "IT",
    date: "2026-07-31",
    checkIn: "09:02 AM",
    checkOut: "06:10 PM",
    workingHours: "9h 08m",
    overtime: "10m",
    status: "Present",
  },
  {
    id: "2",
    employeeId: "2",
    employeeCode: "EMP-1002",
    employeeName: "Neha Sharma",
    department: "HR",
    date: "2026-07-31",
    checkIn: "09:28 AM",
    checkOut: "06:00 PM",
    workingHours: "8h 32m",
    overtime: "-",
    status: "Late",
  },
  {
    id: "3",
    employeeId: "3",
    employeeCode: "EMP-1003",
    employeeName: "Priya Verma",
    department: "Marketing",
    date: "2026-07-31",
    checkIn: "-",
    checkOut: "-",
    workingHours: "-",
    overtime: "-",
    status: "Leave",
  },
  {
    id: "4",
    employeeId: "4",
    employeeCode: "EMP-1004",
    employeeName: "Rohit Singh",
    department: "Finance",
    date: "2026-07-31",
    checkIn: "-",
    checkOut: "-",
    workingHours: "-",
    overtime: "-",
    status: "Absent",
  },
  {
    id: "5",
    employeeId: "5",
    employeeCode: "EMP-1005",
    employeeName: "Vikram Kumar",
    department: "Operations",
    date: "2026-07-31",
    checkIn: "09:00 AM",
    checkOut: "01:00 PM",
    workingHours: "4h",
    overtime: "-",
    status: "Half Day",
  },
];