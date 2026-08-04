import DashboardLayout from "@/layouts/dashboard-layout";

import {
  FileSpreadsheet,
  Download,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import ReportSummary from "@/components/report/report-summary";
import ReportFilter from "@/components/report/report-filter";
import ReportTable from "@/components/report/report-table";

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              Reports
            </h1>

            <p className="mt-2 text-muted-foreground">
              Generate, manage and export HR reports.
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
              <FileSpreadsheet className="mr-2 h-5 w-5" />
              Generate Report
            </Button>

          </div>

        </div>

        {/* Summary */}

        <ReportSummary />

        {/* Filter */}

        <ReportFilter />

        {/* Table */}

        <ReportTable />

      </div>
    </DashboardLayout>
  );
}