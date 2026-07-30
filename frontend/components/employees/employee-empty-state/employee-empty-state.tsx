export default function EmployeeEmptyState() {
  return (
    <div className="rounded-xl border p-10 text-center">
      <h3 className="text-xl font-semibold">
        No Employees Found
      </h3>

      <p className="mt-2 text-muted-foreground">
        Add your first employee to get started.
      </p>
    </div>
  );
}