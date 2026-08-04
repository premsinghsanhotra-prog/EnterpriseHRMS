import { departments } from "@/constants/department";
import type { Department } from "@/types/department";

/* ==========================================================
   Get All Departments
========================================================== */

export function getDepartments(): Department[] {
  return departments;
}

/* ==========================================================
   Get Department By ID
========================================================== */

export function getDepartmentById(
  id: string
): Department | undefined {
  return departments.find(
    (department) => department.id === id
  );
}

/* ==========================================================
   Search Departments
========================================================== */

export function searchDepartments(
  keyword: string
): Department[] {
  const search = keyword.toLowerCase();

  return departments.filter(
    (department) =>
      department.name.toLowerCase().includes(search) ||
      department.manager.toLowerCase().includes(search)
  );
}

/* ==========================================================
   Filter By Status
========================================================== */

export function getDepartmentsByStatus(
  status: Department["status"]
): Department[] {
  return departments.filter(
    (department) => department.status === status
  );
}