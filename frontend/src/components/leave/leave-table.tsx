import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
  Eye,
  Check,
  X,
} from "lucide-react";

import { getLeaves } from "@/services/leave";

export default function LeaveTable() {
  const leaves = getLeaves();

  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl font-bold">
            Leave Requests
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage employee leave requests
          </p>
        </div>

        <Badge
          variant="secondary"
          className="rounded-full px-4 py-2"
        >
          {leaves.length} Requests
        </Badge>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr className="text-left">
                <th className="px-6 py-4">Employee</th>
                <th className="px-4 py-4">Department</th>
                <th className="px-4 py-4">Leave Type</th>
                <th className="px-4 py-4">From</th>
                <th className="px-4 py-4">To</th>
                <th className="px-4 py-4">Days</th>
                <th className="px-4 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {leaves.map((leave) => (
                <tr
                  key={leave.id}
                  className="border-t transition-all duration-300 hover:bg-violet-50"
                >
                  {/* Employee */}

                  <td className="px-6 py-5">
                    <div>
                      <h3 className="font-semibold">
                        {leave.employeeName}
                      </h3>

                      <p className="text-sm text-muted-foreground">
                        {leave.employeeCode}
                      </p>
                    </div>
                  </td>

                  {/* Department */}

                  <td className="px-4 py-5">
                    {leave.department}
                  </td>

                  {/* Leave Type */}

                  <td className="px-4 py-5">
                    {leave.leaveType}
                  </td>

                  {/* From */}

                  <td className="px-4 py-5">
                    {leave.fromDate}
                  </td>

                  {/* To */}

                  <td className="px-4 py-5">
                    {leave.toDate}
                  </td>

                  {/* Days */}

                  <td className="px-4 py-5">
                    {leave.totalDays}
                  </td>

                  {/* Status */}

                  <td className="px-4 py-5 text-center">
                    <Badge
                      className={
                        leave.status === "Approved"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : leave.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                          : "bg-red-100 text-red-700 hover:bg-red-100"
                      }
                    >
                      {leave.status}
                    </Badge>
                  </td>

                  {/* Actions */}

                  <td className="px-6 py-5">
                    <div className="flex justify-center gap-2">

                      <button
                        className="rounded-lg p-2 transition hover:bg-slate-100"
                        title="View"
                      >
                        <Eye
                          size={18}
                          className="text-slate-700"
                        />
                      </button>

                      <button
                        className="rounded-lg p-2 transition hover:bg-green-100"
                        title="Approve"
                      >
                        <Check
                          size={18}
                          className="text-green-600"
                        />
                      </button>

                      <button
                        className="rounded-lg p-2 transition hover:bg-red-100"
                        title="Reject"
                      >
                        <X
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