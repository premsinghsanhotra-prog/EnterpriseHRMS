import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
  Eye,
  Clock3,
} from "lucide-react";

import { getAttendance } from "@/services/attendance";

export default function AttendanceTable() {
  const attendances = getAttendance();

  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl font-bold">
            Today's Attendance
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Employee attendance records
          </p>
        </div>

        <Badge
          variant="secondary"
          className="rounded-full px-4 py-2"
        >
          {attendances.length} Records
        </Badge>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr className="text-left">
                <th className="px-6 py-4">Employee</th>
                <th className="px-4 py-4">Department</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Check In</th>
                <th className="px-4 py-4">Check Out</th>
                <th className="px-4 py-4">Working Hours</th>
                <th className="px-4 py-4">Overtime</th>
                <th className="px-4 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {attendances.map((attendance) => (
                <tr
                  key={attendance.id}
                  className="border-t transition-all duration-300 hover:bg-violet-50"
                >
                  {/* Employee */}

                  <td className="px-6 py-5">
                    <div>
                      <h3 className="font-semibold">
                        {attendance.employeeName}
                      </h3>

                      <p className="text-sm text-muted-foreground">
                        {attendance.employeeCode}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-5">
                    {attendance.department}
                  </td>

                  <td className="px-4 py-5">
                    {attendance.date}
                  </td>

                  <td className="px-4 py-5">
                    {attendance.checkIn}
                  </td>

                  <td className="px-4 py-5">
                    {attendance.checkOut}
                  </td>

                  <td className="px-4 py-5">
                    {attendance.workingHours}
                  </td>

                  <td className="px-4 py-5">
                    {attendance.overtime}
                  </td>

                  <td className="px-4 py-5 text-center">
                    <Badge
                      className={
                        attendance.status === "Present"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : attendance.status === "Absent"
                          ? "bg-red-100 text-red-700 hover:bg-red-100"
                          : attendance.status === "Leave"
                          ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                          : attendance.status === "Half Day"
                          ? "bg-orange-100 text-orange-700 hover:bg-orange-100"
                          : "bg-blue-100 text-blue-700 hover:bg-blue-100"
                      }
                    >
                      {attendance.status}
                    </Badge>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-center">
                      <button
                        className="rounded-lg p-2 transition hover:bg-slate-100"
                        title="View Attendance"
                      >
                        <Eye
                          size={18}
                          className="text-slate-700"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center justify-end text-sm text-muted-foreground">
          <Clock3 className="mr-2 h-4 w-4" />
          Last updated just now
        </div>
      </CardContent>
    </Card>
  );
}