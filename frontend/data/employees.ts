import { Employee } from "@/types/employee";

export const employees: Employee[] = [
  {
    id: crypto.randomUUID(),
    employeeCode: "EMP001",
    firstName: "John",
    lastName: "Smith",
    mobile: "9876543210",
    department: "HR",
    designation: "HR Manager",
    branch: "Head Office",
    status: "Active",
    joiningDate: "2026-01-15",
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
    status: "Active",
    joiningDate: "2026-03-01",
  },
];