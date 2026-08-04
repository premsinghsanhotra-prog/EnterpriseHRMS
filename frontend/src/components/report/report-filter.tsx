import {
  Download,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

export default function ReportFilter() {
  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardContent className="p-6">
        <div className="grid gap-4 lg:grid-cols-4">

          {/* Search */}

          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

            <Input
              placeholder="Search reports..."
              className="h-12 rounded-xl pl-12"
            />
          </div>

          {/* Month */}

          <Input
            type="month"
            className="h-12 rounded-xl"
          />

          {/* Report Type */}

          <select className="h-12 rounded-xl border border-input bg-background px-4 text-sm">
            <option>All Reports</option>
            <option>Attendance</option>
            <option>Payroll</option>
            <option>Leave</option>
            <option>Employee</option>
            <option>Department</option>
          </select>

          {/* Export */}

          <Button className="h-12 rounded-xl">
            <Download className="mr-2 h-5 w-5" />
            Export Reports
          </Button>

        </div>
      </CardContent>
    </Card>
  );
}