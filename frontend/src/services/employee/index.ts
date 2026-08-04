import { employees } from "@/constants/employee";
import type { Employee } from "@/types/employee";

/* ==========================================================
   Get All Employees
========================================================== */

export function getEmployees(): Employee[] {
  return employees;
}

/* ==========================================================
   Get Employee By ID
========================================================== */

export function getEmployeeById(
  id: string
): Employee | undefined {
  return employees.find(
    (employee) => employee.id === id
  );
}

/* ==========================================================
   Search Employees
========================================================== */

export function searchEmployees(
  keyword: string
): Employee[] {
  const search = keyword.toLowerCase();

  return employees.filter((employee) =>
    `${employee.firstName} ${employee.lastName}`
      .toLowerCase()
      .includes(search)
  );
}

/* ==========================================================
   Filter By Department
========================================================== */

export function getEmployeesByDepartment(
  department: string
): Employee[] {
  return employees.filter(
    (employee) => employee.department === department
  );
}

/* ==========================================================
   Filter By Status
========================================================== */

export function getEmployeesByStatus(
  status: Employee["status"]
): Employee[] {
  return employees.filter(
    (employee) => employee.status === status
  );
}