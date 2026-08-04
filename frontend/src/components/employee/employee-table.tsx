import Link from "next/link";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { getEmployees } from "@/services/employee";

export default function EmployeeTable() {
  const employees = getEmployees();

  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl font-bold">
            Employee Directory
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage all employees
          </p>
        </div>

        <Badge variant="secondary" className="rounded-full px-4 py-2">
          {employees.length} Employees
        </Badge>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr className="text-left">
                <th className="px-6 py-4">Employee</th>
                <th className="px-4 py-4">Mobile</th>
                <th className="px-4 py-4">Department</th>
                <th className="px-4 py-4">Designation</th>
                <th className="px-4 py-4 text-right">Salary</th>
                <th className="px-4 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-t transition-all duration-300 hover:bg-violet-50"
                >
                  {/* Employee */}

                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 font-semibold text-white shadow-md">
                        {employee.avatar}
                      </div>

                      <div>
                        <h3 className="font-semibold">
                          {employee.firstName} {employee.lastName}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                          {employee.employeeCode}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Mobile */}

                  <td className="px-4 py-5">
                    {employee.mobile}
                  </td>

                  {/* Department */}

                  <td className="px-4 py-5">
                    {employee.department}
                  </td>

                  {/* Designation */}

                  <td className="px-4 py-5">
                    {employee.designation}
                  </td>

                  {/* Salary */}

                  <td className="px-4 py-5 text-right font-semibold">
                    ₹ {employee.salary.toLocaleString("en-IN")}
                  </td>

                  {/* Status */}

                  <td className="px-4 py-5 text-center">
                    <Badge
                      className={
                        employee.status === "Active"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : employee.status === "On Leave"
                          ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                          : "bg-red-100 text-red-700 hover:bg-red-100"
                      }
                    >
                      {employee.status}
                    </Badge>
                  </td>

                  {/* Actions */}

                  <td className="px-6 py-5">
                    <div className="flex justify-center gap-2">
                      <Link href={`/employees/${employee.id}`}>
                        <button
                          className="rounded-lg p-2 transition hover:bg-slate-100"
                          title="View Employee"
                        >
                          <Eye
                            size={18}
                            className="text-slate-700"
                          />
                        </button>
                      </Link>

                      <button
                        className="rounded-lg p-2 transition hover:bg-blue-100"
                        title="Edit Employee"
                      >
                        <Pencil
                          size={18}
                          className="text-blue-600"
                        />
                      </button>

                      <button
                        className="rounded-lg p-2 transition hover:bg-red-100"
                        title="Delete Employee"
                      >
                        <Trash2
                          size={18}
                          className="text-red-600"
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