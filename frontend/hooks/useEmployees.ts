"use client";

import { useState } from "react";
import { employeeService } from "@/services/employee.service";
import { CreateEmployeeDto } from "@/types/employee";

export function useEmployees() {
  const [employees, setEmployees] = useState(
    employeeService.getAll(),
  );

  const addEmployee = (data: CreateEmployeeDto) => {
    employeeService.create(data);

    setEmployees(employeeService.getAll());
  };

  return {
    employees,
    addEmployee,
  };
}