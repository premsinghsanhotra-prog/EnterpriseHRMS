import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

import { recentEmployees } from "@/constants/dashboard";

export default function RecentEmployees() {
  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl font-bold">
            Recent Employees
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Recently joined employees
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-200">
          View All
          <ArrowRight className="h-4 w-4" />
        </button>
      </CardHeader>

      <CardContent className="space-y-4">
        {recentEmployees.map((employee) => (
          <div
            key={employee.id}
            className="flex items-center justify-between rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
          >
            {/* Left */}
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-lg font-bold text-white shadow-lg">
                {employee.initials}
              </div>

              <div>
                <h3 className="text-base font-semibold">
                  {employee.name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {employee.id}
                </p>
              </div>
            </div>

            {/* Department */}
            <div className="hidden lg:block">
              <Badge
                variant="secondary"
                className="rounded-full px-3 py-1"
              >
                {employee.department}
              </Badge>
            </div>

            {/* Designation */}
            <div className="hidden xl:block">
              <p className="font-medium">
                {employee.designation}
              </p>

              <p className="text-sm text-muted-foreground">
                {employee.phone}
              </p>
            </div>

            {/* Status */}
            <Badge
              className={
                employee.status === "Active"
                  ? "rounded-full bg-green-100 px-4 py-1 text-green-700 hover:bg-green-100"
                  : "rounded-full bg-yellow-100 px-4 py-1 text-yellow-700 hover:bg-yellow-100"
              }
            >
              {employee.status}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}