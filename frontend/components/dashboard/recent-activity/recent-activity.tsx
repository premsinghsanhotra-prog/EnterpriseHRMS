export default function RecentActivity() {
  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">
        Recent Activity
      </h2>

      <div className="space-y-4">
        <div className="rounded-lg border p-3">
          <p className="font-medium">
            No recent activities found.
          </p>

          <p className="text-sm text-muted-foreground">
            Activity logs will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}