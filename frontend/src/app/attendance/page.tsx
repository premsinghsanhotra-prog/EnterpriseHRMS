import DashboardLayout from "@/layouts/dashboard-layout";

import {
  CalendarDays,
  Download,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import AttendanceSummary from "@/components/attendance/attendance-summary";
import AttendanceTable from "@/components/attendance/attendance-table";

export default function AttendancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              Attendance
            </h1>

            <p className="mt-2 text-muted-foreground">
              Monitor daily employee attendance and working hours.
            </p>
          </div>

          <Button className="h-11 rounded-xl">
            <Download className="mr-2 h-5 w-5" />
            Export Report
          </Button>

        </div>

        {/* Summary */}

        <AttendanceSummary />

        {/* Filters */}

        <Card className="rounded-3xl border-0 shadow-md">
          <CardContent className="p-6">

            <div className="grid gap-4 lg:grid-cols-3">

              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

                <Input
                  placeholder="Search employee..."
                  className="h-12 rounded-xl pl-12"
                />
              </div>

              <Input
                type="date"
                className="h-12 rounded-xl"
              />

              <Button
                variant="outline"
                className="h-12 rounded-xl"
              >
                <CalendarDays className="mr-2 h-5 w-5" />
                Filter Attendance
              </Button>

            </div>

          </CardContent>
        </Card>

        {/* Table */}

        <AttendanceTable />

      </div>
    </DashboardLayout>
  );
}