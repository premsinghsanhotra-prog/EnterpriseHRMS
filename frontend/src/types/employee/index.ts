/* ==========================================================
   Employee Status
========================================================== */

export type EmployeeStatus =
  | "Active"
  | "Inactive"
  | "On Leave"
  | "Resigned";

/* ==========================================================
   Employee Gender
========================================================== */

export type Gender =
  | "Male"
  | "Female"
  | "Other";

/* ==========================================================
   Employee Role
========================================================== */

export type EmployeeRole =
  | "Super Admin"
  | "HR Manager"
  | "HR Executive"
  | "Manager"
  | "Employee";

/* ==========================================================
   Employee Model
========================================================== */

export interface Employee {
  id: string;
  employeeCode: string;

  firstName: string;
  lastName: string;

  gender: Gender;

  mobile: string;

  email?: string;

  department: string;

  designation: string;

  role: EmployeeRole;

  joiningDate: string;

  salary: number;

  status: EmployeeStatus;

  avatar: string;
}

/* ==========================================================
   Employee Table Filters
========================================================== */

export interface EmployeeFilters {
  search: string;
  department: string;
  status: string;
}