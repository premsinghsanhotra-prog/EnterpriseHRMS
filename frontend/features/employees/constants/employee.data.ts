import { Employee } from "../types/employee.types";

export const initialEmployees: Employee[] = [
  {
    id: crypto.randomUUID(),
    employeeCode: "EMP001",
    firstName: "John",
    lastName: "Smith",
    mobile: "9876543210",
    department: "HR",
    designation: "HR Manager",
    branch: "Head Office",
    joiningDate: "2026-01-15",
    status: "Active",
  },
  {
    id: crypto.randomUUID(),
    employeeCode: "EMP002",
    firstName: "David",
    lastName: "Miller",
    mobile: "9123456789",
    department: "Sales",
    designation: "Sales Executive",
    branch: "Amritsar",
    joiningDate: "2026-03-01",
    status: "Active",
  },
];