import DashboardLayout from "@/layouts/dashboard-layout";

import {
  CalendarPlus,
  Download,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import LeaveSummary from "@/components/leave/leave-summary";
import LeaveTable from "@/components/leave/leave-table";

export default function LeavePage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              Leave Management
            </h1>

            <p className="mt-2 text-muted-foreground">
              Manage employee leave requests and approvals.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="h-11 rounded-xl"
            >
              <Download className="mr-2 h-5 w-5" />
              Export
            </Button>

            <Button className="h-11 rounded-xl">
              <CalendarPlus className="mr-2 h-5 w-5" />
              Apply Leave
            </Button>
          </div>

        </div>

        {/* Summary */}

        <LeaveSummary />

        {/* Search */}

        <Card className="rounded-3xl border-0 shadow-md">
          <CardContent className="p-6">

            <div className="relative">

              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

              <Input
                placeholder="Search leave requests..."
                className="h-12 rounded-xl pl-12"
              />

            </div>

          </CardContent>
        </Card>

        {/* Table */}

        <LeaveTable />

      </div>
    </DashboardLayout>
  );
}