import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
  Eye,
  FileText,
} from "lucide-react";

import { getPayrolls } from "@/services/payroll";

export default function PayrollTable() {
  const payrolls = getPayrolls();

  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl font-bold">
            Payroll Records
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Monthly employee payroll
          </p>
        </div>

        <Badge
          variant="secondary"
          className="rounded-full px-4 py-2"
        >
          {payrolls.length} Records
        </Badge>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr className="text-left">
                <th className="px-6 py-4">Employee</th>
                <th className="px-4 py-4">Department</th>
                <th className="px-4 py-4">Month</th>
                <th className="px-4 py-4">Gross Salary</th>
                <th className="px-4 py-4">Deduction</th>
                <th className="px-4 py-4">Net Salary</th>
                <th className="px-4 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {payrolls.map((payroll) => (
                <tr
                  key={payroll.id}
                  className="border-t transition-all duration-300 hover:bg-violet-50"
                >
                  <td className="px-6 py-5">
                    <div>
                      <h3 className="font-semibold">
                        {payroll.employeeName}
                      </h3>

                      <p className="text-sm text-muted-foreground">
                        {payroll.employeeCode}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-5">
                    {payroll.department}
                  </td>

                  <td className="px-4 py-5">
                    {payroll.month}
                  </td>

                  <td className="px-4 py-5 font-medium">
                    ₹
                    {payroll.grossSalary.toLocaleString("en-IN")}
                  </td>

                  <td className="px-4 py-5 text-red-600 font-medium">
                    ₹
                    {payroll.totalDeduction.toLocaleString("en-IN")}
                  </td>

                  <td className="px-4 py-5 text-green-600 font-semibold">
                    ₹
                    {payroll.netSalary.toLocaleString("en-IN")}
                  </td>

                  <td className="px-4 py-5 text-center">
                    <Badge
                      className={
                        payroll.status === "Paid"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : payroll.status === "Processed"
                          ? "bg-blue-100 text-blue-700 hover:bg-blue-100"
                          : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                      }
                    >
                      {payroll.status}
                    </Badge>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-center gap-2">
                      <button
                        className="rounded-lg p-2 transition hover:bg-slate-100"
                        title="View Payroll"
                      >
                        <Eye
                          size={18}
                          className="text-slate-700"
                        />
                      </button>

                      <button
                        className="rounded-lg p-2 transition hover:bg-violet-100"
                        title="Salary Slip"
                      >
                        <FileText
                          size={18}
                          className="text-violet-700"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}