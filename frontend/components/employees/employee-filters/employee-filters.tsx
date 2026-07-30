import { Input } from "@/components/ui/input";
import EmployeeToolbar from "../employee-toolbar/employee-toolbar";

export default function EmployeeFilters() {
  return (
    <>
      <EmployeeToolbar />

      <div className="mb-6 flex flex-wrap gap-3">
        <Input
          placeholder="Department"
          className="w-56"
        />

        <Input
          placeholder="Designation"
          className="w-56"
        />

        <Input
          placeholder="Status"
          className="w-40"
        />
      </div>
    </>
  );
}