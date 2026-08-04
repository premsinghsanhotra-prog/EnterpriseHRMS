import {
  payrolls,
  payrollSummary,
} from "@/constants/payroll";

import type {
  Payroll,
  PayrollStatus,
} from "@/types/payroll";

/* ==========================================================
   Get All Payrolls
========================================================== */

export function getPayrolls(): Payroll[] {
  return payrolls;
}

/* ==========================================================
   Payroll Summary
========================================================== */

export function getPayrollSummary() {
  return payrollSummary;
}

/* ==========================================================
   Get Payroll By ID
========================================================== */

export function getPayrollById(
  id: string
): Payroll | undefined {
  return payrolls.find(
    (payroll) => payroll.id === id
  );
}

/* ==========================================================
   Search Payroll
========================================================== */

export function searchPayroll(
  keyword: string
): Payroll[] {
  const search = keyword.toLowerCase();

  return payrolls.filter((payroll) =>
    `${payroll.employeeName} ${payroll.employeeCode}`
      .toLowerCase()
      .includes(search)
  );
}

/* ==========================================================
   Filter By Status
========================================================== */

export function getPayrollByStatus(
  status: PayrollStatus
): Payroll[] {
  return payrolls.filter(
    (payroll) => payroll.status === status
  );
}

/* ==========================================================
   Filter By Department
========================================================== */

export function getPayrollByDepartment(
  department: string
): Payroll[] {
  return payrolls.filter(
    (payroll) => payroll.department === department
  );
}