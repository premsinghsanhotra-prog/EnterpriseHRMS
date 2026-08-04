export type PayrollStatus =
  | "Pending"
  | "Processed"
  | "Paid";

export interface Payroll {
  id: string;

  employeeId: string;

  employeeCode: string;

  employeeName: string;

  department: string;

  designation: string;

  month: string;

  basicSalary: number;

  hra: number;

  da: number;

  allowance: number;

  bonus: number;

  overtime: number;

  pf: number;

  esi: number;

  tax: number;

  leaveDeduction: number;

  grossSalary: number;

  totalDeduction: number;

  netSalary: number;

  status: PayrollStatus;
}

export interface PayrollSummary {
  totalPayroll: number;

  totalEmployees: number;

  totalGross: number;

  totalDeduction: number;

  totalNetPay: number;
}