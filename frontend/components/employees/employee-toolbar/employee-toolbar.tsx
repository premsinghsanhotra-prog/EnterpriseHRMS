"use client";

import EmployeeDialog from "../employee-dialog/employee-dialog";
import EmployeeSearch from "../employee-search/employee-search";

export default function EmployeeToolbar() {
  return (
    <div className="mb-6 flex items-center justify-between">
      <EmployeeSearch />

      <EmployeeDialog />
    </div>
  );
}