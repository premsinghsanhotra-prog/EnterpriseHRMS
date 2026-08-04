import DashboardLayout from "@/layouts/dashboard-layout";

import {
  Download,
  Search,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import PayrollSummary from "@/components/payroll/payroll-summary";
import PayrollTable from "@/components/payroll/payroll-table";

export default function PayrollPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              Payroll
            </h1>

            <p className="mt-2 text-muted-foreground">
              Manage employee salaries, deductions and monthly payroll.
            </p>
          </div>

          <Button className="h-11 rounded-xl">
            <Download className="mr-2 h-5 w-5" />
            Export Payroll
          </Button>

        </div>

        {/* Summary */}

        <PayrollSummary />

        {/* Search */}

        <Card className="rounded-3xl border-0 shadow-md">
          <CardContent className="p-6">

            <div className="relative">

              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

              <Input
                placeholder="Search payroll..."
                className="h-12 rounded-xl pl-12"
              />

            </div>

          </CardContent>
        </Card>

        {/* Payroll Table */}

        <PayrollTable />

        {/* Footer */}

        <Card className="rounded-3xl border-0 shadow-md">
          <CardContent className="flex items-center justify-center py-8">

            <div className="text-center">

              <Wallet className="mx-auto mb-4 h-14 w-14 text-violet-600" />

              <h2 className="text-xl font-bold">
                Payroll Processing
              </h2>

              <p className="mt-2 text-muted-foreground">
                Salary slips, PDF download and payroll processing will be available in the next phase.
              </p>

            </div>

          </CardContent>
        </Card>

      </div>
    </DashboardLayout>
  );
}