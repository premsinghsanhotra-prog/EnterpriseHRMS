import type { Department } from "@/types/department";

/* ==========================================================
   Departments
========================================================== */

export const departments: Department[] = [
  {
    id: "1",
    code: "DEP-001",
    name: "Information Technology",
    manager: "Aman Rajput",
    totalEmployees: 42,
    description: "Handles software development, infrastructure and technical support.",
    status: "Active",
    createdAt: "2026-01-05",
  },
  {
    id: "2",
    code: "DEP-002",
    name: "Human Resources",
    manager: "Neha Sharma",
    totalEmployees: 12,
    description: "Responsible for recruitment, payroll coordination and employee engagement.",
    status: "Active",
    createdAt: "2026-01-08",
  },
  {
    id: "3",
    code: "DEP-003",
    name: "Finance",
    manager: "Rohit Singh",
    totalEmployees: 18,
    description: "Handles accounting, budgeting and financial reporting.",
    status: "Active",
    createdAt: "2026-01-10",
  },
  {
    id: "4",
    code: "DEP-004",
    name: "Marketing",
    manager: "Priya Verma",
    totalEmployees: 15,
    description: "Responsible for branding, advertising and digital marketing.",
    status: "Active",
    createdAt: "2026-01-12",
  },
  {
    id: "5",
    code: "DEP-005",
    name: "Operations",
    manager: "Vikram Kumar",
    totalEmployees: 24,
    description: "Manages day-to-day business operations and process execution.",
    status: "Active",
    createdAt: "2026-01-15",
  },
];