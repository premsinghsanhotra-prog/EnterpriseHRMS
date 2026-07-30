export default function AttendanceOverview() {
  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">
        Attendance Overview
      </h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Present</p>
          <p className="mt-2 text-2xl font-bold">0</p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Absent</p>
          <p className="mt-2 text-2xl font-bold">0</p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">Late</p>
          <p className="mt-2 text-2xl font-bold">0</p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">On Leave</p>
          <p className="mt-2 text-2xl font-bold">0</p>
        </div>
      </div>
    </div>
        );
}