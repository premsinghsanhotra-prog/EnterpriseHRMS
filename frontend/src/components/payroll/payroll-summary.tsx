import {
  Wallet,
  Users,
  CircleDollarSign,
  BadgeIndianRupee,
} from "lucide-react";

import PayrollStatCard from "./payroll-stat-card";

import { getPayrollSummary } from "@/services/payroll";

export default function PayrollSummary() {
  const summary = getPayrollSummary();

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

      <PayrollStatCard
        title="Total Payroll"
        value={summary.totalPayroll}
        icon={Wallet}
        color="bg-gradient-to-r from-violet-500 to-indigo-600"
      />

      <PayrollStatCard
        title="Employees"
        value={summary.totalEmployees}
        icon={Users}
        color="bg-gradient-to-r from-sky-500 to-cyan-600"
      />

      <PayrollStatCard
        title="Gross Salary"
        value={`₹${summary.totalGross.toLocaleString("en-IN")}`}
        icon={CircleDollarSign}
        color="bg-gradient-to-r from-green-500 to-emerald-600"
      />

      <PayrollStatCard
        title="Net Pay"
        value={`₹${summary.totalNetPay.toLocaleString("en-IN")}`}
        icon={BadgeIndianRupee}
        color="bg-gradient-to-r from-orange-500 to-amber-600"
      />

    </div>
  );
}