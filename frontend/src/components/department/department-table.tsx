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
  Building2,
} from "lucide-react";

import { getDepartments } from "@/services/department";

export default function DepartmentTable() {
  const departments = getDepartments();

  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl font-bold">
            Department Directory
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage all departments
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="py-4">Department</th>
                <th>Code</th>
                <th>Manager</th>
                <th>Employees</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {departments.map((department) => (
                <tr
                  key={department.id}
                  className="border-b transition hover:bg-muted/40"
                >
                  {/* Department */}

                  <td className="py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600">
                        <Building2 className="h-6 w-6 text-white" />
                      </div>

                      <div>
                        <h3 className="font-semibold">
                          {department.name}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                          {department.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Code */}

                  <td>{department.code}</td>

                  {/* Manager */}

                  <td>{department.manager}</td>

                  {/* Employees */}

                  <td>{department.totalEmployees}</td>

                  {/* Status */}

                  <td>
                    <Badge
                      className={
                        department.status === "Active"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : "bg-red-100 text-red-700 hover:bg-red-100"
                      }
                    >
                      {department.status}
                    </Badge>
                  </td>

                  {/* Actions */}

                  <td>
                    <div className="flex justify-center gap-2">
                      <button className="rounded-lg p-2 transition hover:bg-slate-100">
                        <Eye
                          size={18}
                          className="text-slate-600"
                        />
                      </button>

                      <button className="rounded-lg p-2 transition hover:bg-blue-100">
                        <Pencil
                          size={18}
                          className="text-blue-600"
                        />
                      </button>

                      <button className="rounded-lg p-2 transition hover:bg-red-100">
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