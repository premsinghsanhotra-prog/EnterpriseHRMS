"use client";

import { useEmployeeStore } from "@/stores/employee.store";
import EmployeeActions from "../employee-actions/employee-actions";
import EmployeeAvatar from "../employee-avatar/employee-avatar";
import EmployeePagination from "../employee-pagination/employee-pagination";
import EmployeeStatusBadge from "../employee-status-badge/employee-status-badge";

export default function EmployeeTable() {
  const { employees } = useEmployeeStore();

  return (
    <>
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <table className="w-full">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="p-4 text-left font-semibold">Employee Code</th>
              <th className="p-4 text-left font-semibold">Employee</th>
              <th className="p-4 text-left font-semibold">Department</th>
              <th className="p-4 text-left font-semibold">Designation</th>
              <th className="p-4 text-left font-semibold">Branch</th>
              <th className="p-4 text-left font-semibold">Mobile</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="py-10 text-center text-muted-foreground"
                >
                  No employees found.
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-t transition-colors hover:bg-muted/30"
                >
                  <td className="p-4 font-medium">
                    {employee.employeeCode}
                  </td>

                  <td className="p-4">
                    <EmployeeAvatar
                      name={`${employee.firstName} ${employee.lastName}`}
                    />
                  </td>

                  <td className="p-4">{employee.department}</td>

                  <td className="p-4">{employee.designation}</td>

                  <td className="p-4">{employee.branch}</td>

                  <td className="p-4">+91 {employee.mobile}</td>

                  <td className="p-4">
                    <EmployeeStatusBadge
                      status={employee.status}
                    />
                  </td>

                  <td className="p-4">
                    <EmployeeActions />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <EmployeePagination />
    </>
  );
}