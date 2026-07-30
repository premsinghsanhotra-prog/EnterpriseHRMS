export default function UpcomingBirthdays() {
  return (
    <div className="rounded-xl border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">Upcoming Birthdays</h2>

      <div className="space-y-3">
        <div className="rounded-lg border p-3">
          <p>No upcoming birthdays.</p>
        </div>
      </div>
    </div>
  );
}