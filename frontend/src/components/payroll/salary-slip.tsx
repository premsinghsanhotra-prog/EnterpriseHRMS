import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Separator } from "@/components/ui/separator";

import type { Payroll } from "@/types/payroll";

interface SalarySlipProps {
  payroll: Payroll;
}

export default function SalarySlip({
  payroll,
}: SalarySlipProps) {
  return (
    <Card className="mx-auto max-w-5xl rounded-3xl border-0 shadow-md">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          Salary Slip
        </CardTitle>

        <p className="text-sm text-muted-foreground">
          {payroll.month}
        </p>
      </CardHeader>

      <CardContent className="space-y-8">

        {/* Employee Details */}

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <p className="text-sm text-muted-foreground">
              Employee
            </p>

            <h3 className="font-semibold">
              {payroll.employeeName}
            </h3>

            <p>{payroll.employeeCode}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Department
            </p>

            <h3 className="font-semibold">
              {payroll.department}
            </h3>

            <p>{payroll.designation}</p>
          </div>

        </div>

        <Separator />

        {/* Earnings & Deductions */}

        <div className="grid gap-10 md:grid-cols-2">

          <div>

            <h3 className="mb-4 text-lg font-semibold">
              Earnings
            </h3>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Basic Salary</span>
                <span>₹{payroll.basicSalary.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>HRA</span>
                <span>₹{payroll.hra.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>DA</span>
                <span>₹{payroll.da.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>Allowance</span>
                <span>₹{payroll.allowance.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>Bonus</span>
                <span>₹{payroll.bonus.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>Overtime</span>
                <span>₹{payroll.overtime.toLocaleString("en-IN")}</span>
              </div>

            </div>

          </div>

          <div>

            <h3 className="mb-4 text-lg font-semibold">
              Deductions
            </h3>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>PF</span>
                <span>₹{payroll.pf.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>ESI</span>
                <span>₹{payroll.esi.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>
                <span>₹{payroll.tax.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between">
                <span>Leave Deduction</span>
                <span>₹{payroll.leaveDeduction.toLocaleString("en-IN")}</span>
              </div>

            </div>

          </div>

        </div>

        <Separator />

        {/* Summary */}

        <div className="space-y-3 rounded-2xl bg-slate-50 p-6">

          <div className="flex justify-between">
            <span>Gross Salary</span>

            <span className="font-semibold">
              ₹{payroll.grossSalary.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Total Deduction</span>

            <span className="font-semibold text-red-600">
              ₹{payroll.totalDeduction.toLocaleString("en-IN")}
            </span>
          </div>

          <Separator />

          <div className="flex justify-between text-xl font-bold">

            <span>Net Salary</span>

            <span className="text-green-600">
              ₹{payroll.netSalary.toLocaleString("en-IN")}
            </span>

          </div>

        </div>

      </CardContent>
    </Card>
  );
}