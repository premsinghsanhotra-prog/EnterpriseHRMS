import EmployeeFilters from "@/components/employees/employee-filters/employee-filters";
import EmployeeTable from "@/components/employees/employee-table/employee-table";
import PageHeader from "@/components/ui/page-header/page-header";

export default function EmployeesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Employees"
        description="Manage employees across all branches."
      />

      <EmployeeFilters />

      <EmployeeTable />
    </div>
  );
}