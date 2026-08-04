import DashboardLayout from "@/layouts/dashboard-layout";

import {
  Building2,
  Plus,
  Search,
  Users,
  UserCheck,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import EmployeeTable from "@/components/employee/employee-table";

import { getEmployees } from "@/services/employee";

export default function EmployeesPage() {
  const employees = getEmployees();

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              Employees
            </h1>

            <p className="mt-2 text-muted-foreground">
              Manage all employees from one place.
            </p>
          </div>

          <Button className="h-11 rounded-xl">
            <Plus className="mr-2 h-5 w-5" />
            Add Employee
          </Button>

        </div>

        {/* Summary */}

        <div className="grid gap-6 md:grid-cols-3">

          <Card className="rounded-3xl border-0 shadow-md">
            <CardContent className="flex items-center justify-between p-6">

              <div>
                <p className="text-sm text-muted-foreground">
                  Total Employees
                </p>

                <h2 className="mt-2 text-4xl font-bold">
                  {employees.length}
                </h2>
              </div>

              <Users className="h-12 w-12 text-violet-600" />

            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-md">
            <CardContent className="flex items-center justify-between p-6">

              <div>
                <p className="text-sm text-muted-foreground">
                  Active Employees
                </p>

                <h2 className="mt-2 text-4xl font-bold">
                  {
                    employees.filter(
                      (employee) => employee.status === "Active"
                    ).length
                  }
                </h2>
              </div>

              <UserCheck className="h-12 w-12 text-green-600" />

            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-md">
            <CardContent className="flex items-center justify-between p-6">

              <div>
                <p className="text-sm text-muted-foreground">
                  Departments
                </p>

                <h2 className="mt-2 text-4xl font-bold">
                  {
                    new Set(
                      employees.map(
                        (employee) => employee.department
                      )
                    ).size
                  }
                </h2>
              </div>

              <Building2 className="h-12 w-12 text-blue-600" />

            </CardContent>
          </Card>

        </div>

        {/* Search */}

        <Card className="rounded-3xl border-0 shadow-md">

          <CardContent className="p-6">

            <div className="relative">

              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

              <Input
                placeholder="Search employees..."
                className="h-12 rounded-xl pl-12"
              />

            </div>

          </CardContent>

        </Card>

        {/* Employee Table */}

        <EmployeeTable />

      </div>
    </DashboardLayout>
  );
}