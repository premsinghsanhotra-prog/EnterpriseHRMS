export default function QuickActions() {
  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">
        Quick Actions
      </h2>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <button className="rounded-lg border p-3 text-left transition hover:bg-accent">
          Add Employee
        </button>

        <button className="rounded-lg border p-3 text-left transition hover:bg-accent">
          Mark Attendance
        </button>

        <button className="rounded-lg border p-3 text-left transition hover:bg-accent">
          Apply Leave
        </button>

        <button className="rounded-lg border p-3 text-left transition hover:bg-accent">
          View Reports
        </button>
      </div>
    </div>
  );
}