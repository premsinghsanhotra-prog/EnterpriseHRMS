import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2,
  UserX,
  CalendarClock,
  TrendingUp,
} from "lucide-react";

export default function AttendanceOverview() {
  const present = 231;
  const absent = 12;
  const leave = 5;

  const total = present + absent + leave;
  const attendance = Math.round((present / total) * 100);

  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold">
            Attendance Overview
          </CardTitle>

          <div className="flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            <TrendingUp className="h-4 w-4" />
            +3.2%
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          Today's employee attendance summary
        </p>
      </CardHeader>

      <CardContent className="space-y-8">
        {/* Top Cards */}

        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-2xl bg-green-50 p-5">
            <CheckCircle2 className="mb-3 h-10 w-10 text-green-600" />

            <h2 className="text-3xl font-bold">
              {present}
            </h2>

            <p className="mt-1 text-sm text-green-700">
              Present
            </p>
          </div>

          <div className="rounded-2xl bg-red-50 p-5">
            <UserX className="mb-3 h-10 w-10 text-red-500" />

            <h2 className="text-3xl font-bold">
              {absent}
            </h2>

            <p className="mt-1 text-sm text-red-600">
              Absent
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50 p-5">
            <CalendarClock className="mb-3 h-10 w-10 text-amber-500" />

            <h2 className="text-3xl font-bold">
              {leave}
            </h2>

            <p className="mt-1 text-sm text-amber-700">
              On Leave
            </p>
          </div>
        </div>

        {/* Progress */}

        <div className="rounded-2xl bg-slate-50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold">
              Overall Attendance
            </h3>

            <span className="text-xl font-bold text-violet-600">
              {attendance}%
            </span>
          </div>

          <Progress
            value={attendance}
            className="h-4 rounded-full"
          />

          <div className="mt-4 flex justify-between text-sm text-muted-foreground">
            <span>{present} Present</span>

            <span>{absent} Absent</span>

            <span>{leave} Leave</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}