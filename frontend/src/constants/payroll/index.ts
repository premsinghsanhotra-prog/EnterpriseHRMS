import type {
  Payroll,
  PayrollSummary,
} from "@/types/payroll";

export const payrolls: Payroll[] = [
  {
    id: "PAY-1001",
    employeeId: "1",
    employeeCode: "EMP-1001",
    employeeName: "Aman Rajput",
    department: "IT",
    designation: "Software Engineer",
    month: "July 2026",

    basicSalary: 35000,
    hra: 5000,
    da: 2000,
    allowance: 1500,
    bonus: 1000,
    overtime: 500,

    pf: 1800,
    esi: 350,
    tax: 1200,
    leaveDeduction: 0,

    grossSalary: 45000,
    totalDeduction: 3350,
    netSalary: 41650,

    status: "Paid",
  },

  {
    id: "PAY-1002",
    employeeId: "2",
    employeeCode: "EMP-1002",
    employeeName: "Neha Sharma",
    department: "HR",
    designation: "HR Executive",
    month: "July 2026",

    basicSalary: 30000,
    hra: 4000,
    da: 1500,
    allowance: 1000,
    bonus: 500,
    overtime: 0,

    pf: 1500,
    esi: 300,
    tax: 900,
    leaveDeduction: 0,

    grossSalary: 37000,
    totalDeduction: 2700,
    netSalary: 34300,

    status: "Paid",
  },

  {
    id: "PAY-1003",
    employeeId: "3",
    employeeCode: "EMP-1003",
    employeeName: "Priya Verma",
    department: "Marketing",
    designation: "Marketing Executive",
    month: "July 2026",

    basicSalary: 28000,
    hra: 3500,
    da: 1500,
    allowance: 1000,
    bonus: 0,
    overtime: 0,

    pf: 1400,
    esi: 280,
    tax: 600,
    leaveDeduction: 800,

    grossSalary: 34000,
    totalDeduction: 3080,
    netSalary: 30920,

    status: "Processed",
  },

  {
    id: "PAY-1004",
    employeeId: "4",
    employeeCode: "EMP-1004",
    employeeName: "Rohit Singh",
    department: "Finance",
    designation: "Accountant",
    month: "July 2026",

    basicSalary: 32000,
    hra: 4500,
    da: 1800,
    allowance: 1200,
    bonus: 500,
    overtime: 400,

    pf: 1700,
    esi: 320,
    tax: 1000,
    leaveDeduction: 0,

    grossSalary: 40400,
    totalDeduction: 3020,
    netSalary: 37380,

    status: "Pending",
  },
];

export const payrollSummary: PayrollSummary = {
  totalPayroll: payrolls.length,

  totalEmployees: payrolls.length,

  totalGross: payrolls.reduce(
    (sum, payroll) => sum + payroll.grossSalary,
    0
  ),

  totalDeduction: payrolls.reduce(
    (sum, payroll) => sum + payroll.totalDeduction,
    0
  ),

  totalNetPay: payrolls.reduce(
    (sum, payroll) => sum + payroll.netSalary,
    0
  ),
};