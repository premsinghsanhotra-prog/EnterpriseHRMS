import DashboardLayout from "@/layouts/dashboard-layout";
import EmployeeProfile from "@/components/employee/employee-profile";

import { getEmployeeById } from "@/services/employee";

interface EmployeePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EmployeePage({
  params,
}: EmployeePageProps) {
  const { id } = await params;

  const employee = getEmployeeById(id);

  if (!employee) {
    return (
      <DashboardLayout>
        <div className="flex h-[60vh] items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold">
              Employee Not Found
            </h1>

            <p className="mt-2 text-muted-foreground">
              The employee you are looking for does not exist.
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <EmployeeProfile employee={employee} />
    </DashboardLayout>
  );
}