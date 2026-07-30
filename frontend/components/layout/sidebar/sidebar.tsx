export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-card p-6">
      <h2 className="text-xl font-bold">Enterprise HRMS</h2>

      <nav className="mt-8 space-y-3">
        <button className="block w-full rounded-lg px-3 py-2 text-left hover:bg-accent">
          Dashboard
        </button>

        <button className="block w-full rounded-lg px-3 py-2 text-left hover:bg-accent">
          Employees
        </button>

        <button className="block w-full rounded-lg px-3 py-2 text-left hover:bg-accent">
          Attendance
        </button>

        <button className="block w-full rounded-lg px-3 py-2 text-left hover:bg-accent">
          Leave
        </button>
      </nav>
    </aside>
  );
}