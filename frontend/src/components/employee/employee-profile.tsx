import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Mail,
  Phone,
  Building2,
  Briefcase,
  Calendar,
  IndianRupee,
  Pencil,
  Trash2,
} from "lucide-react";

import type { Employee } from "@/types/employee";

interface EmployeeProfileProps {
  employee: Employee;
}

export default function EmployeeProfile({
  employee,
}: EmployeeProfileProps) {
  return (
    <div className="space-y-6">
      {/* Profile Header */}

      <Card className="rounded-3xl border-0 shadow-md">
        <CardContent className="flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-indigo-600 text-3xl font-bold text-white shadow-lg">
              {employee.avatar}
            </div>

            <div>
              <h1 className="text-3xl font-bold">
                {employee.firstName} {employee.lastName}
              </h1>

              <p className="mt-1 text-muted-foreground">
                {employee.employeeCode}
              </p>

              <div className="mt-3">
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
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="rounded-xl">
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>

            <Button
              variant="destructive"
              className="rounded-xl"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Information */}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="rounded-3xl border-0 shadow-md">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            <InfoRow
              icon={<Phone size={18} />}
              label="Mobile"
              value={employee.mobile}
            />

            <InfoRow
              icon={<Mail size={18} />}
              label="Email"
              value={employee.email ?? "-"}
            />

            <InfoRow
              icon={<Calendar size={18} />}
              label="Joining Date"
              value={employee.joiningDate}
            />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-0 shadow-md">
          <CardHeader>
            <CardTitle>Employment Details</CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            <InfoRow
              icon={<Building2 size={18} />}
              label="Department"
              value={employee.department}
            />

            <InfoRow
              icon={<Briefcase size={18} />}
              label="Designation"
              value={employee.designation}
            />

            <InfoRow
              icon={<IndianRupee size={18} />}
              label="Salary"
              value={`₹${employee.salary.toLocaleString("en-IN")}`}
            />

            <InfoRow
              icon={<Briefcase size={18} />}
              label="Role"
              value={employee.role}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoRow({
  icon,
  label,
  value,
}: InfoRowProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border p-4">
      <div className="rounded-lg bg-violet-100 p-3 text-violet-600">
        {icon}
      </div>

      <div>
        <p className="text-sm text-muted-foreground">
          {label}
        </p>

        <p className="font-semibold">
          {value}
        </p>
      </div>
    </div>
  );
}