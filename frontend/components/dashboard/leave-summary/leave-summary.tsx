export default function LeaveSummary() {
  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">
        Leave Summary
      </h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">
            Pending
          </p>
          <p className="mt-2 text-2xl font-bold">
            0
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">
            Approved
          </p>
          <p className="mt-2 text-2xl font-bold">
            0
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">
            Rejected
          </p>
          <p className="mt-2 text-2xl font-bold">
            0
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <p className="text-sm text-muted-foreground">
            Total
          </p>
          <p className="mt-2 text-2xl font-bold">
            0
          </p>
        </div>
      </div>
    </div>
  );
}