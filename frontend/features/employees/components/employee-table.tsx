"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

import { useEmployeeStore } from "../store/employee.store";

import EmployeeActions from "./employee-actions";
import EmployeeAvatar from "./employee-avatar";
import EmployeePagination from "./employee-pagination";
import EmployeeStatusBadge from "./employee-status-badge";

export default function EmployeeTable() {
  const { employees } = useEmployeeStore();

  const [search, setSearch] = useState("");

  const filteredEmployees = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return employees;

    return employees.filter((employee) => {
      const fullName =
        `${employee.firstName} ${employee.lastName}`.toLowerCase();

      return (
        employee.employeeCode.toLowerCase().includes(value) ||
        fullName.includes(value) ||
        employee.mobile.includes(value) ||
        employee.department.toLowerCase().includes(value) ||
        employee.designation.toLowerCase().includes(value) ||
        employee.branch.toLowerCase().includes(value)
      );
    });
  }, [employees, search]);

  return (
    <>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="text-sm text-muted-foreground whitespace-nowrap">
          Total Employees :
          <span className="ml-1 font-semibold">
            {filteredEmployees.length}
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        <table className="w-full">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="p-4 text-left font-semibold">
                Employee Code
              </th>

              <th className="p-4 text-left font-semibold">
                Employee
              </th>

              <th className="p-4 text-left font-semibold">
                Department
              </th>

              <th className="p-4 text-left font-semibold">
                Designation
              </th>

              <th className="p-4 text-left font-semibold">
                Branch
              </th>

              <th className="p-4 text-left font-semibold">
                Mobile
              </th>

              <th className="p-4 text-left font-semibold">
                Status
              </th>

              <th className="p-4 text-right font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="py-10 text-center text-muted-foreground"
                >
                  No employees found.
                </td>
              </tr>
            ) : (
              filteredEmployees.map((employee) => (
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

                  <td className="p-4">
                    {employee.department}
                  </td>

                  <td className="p-4">
                    {employee.designation}
                  </td>

                  <td className="p-4">
                    {employee.branch}
                  </td>

                  <td className="p-4">
                    +91 {employee.mobile}
                  </td>

                  <td className="p-4">
                    <EmployeeStatusBadge
                      status={employee.status}
                    />
                  </td>

                  <td className="p-4 text-right">
                    <EmployeeActions employee={employee} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <EmployeePagination
        totalItems={filteredEmployees.length}
      />
    </>
  );
}