import { create } from "zustand";
import { initialEmployees } from "../constants/employee.data";
import { employeeService } from "../services/employee.service";
import {
  CreateEmployeeDto,
  Employee,
} from "../types/employee.types";

interface EmployeeStore {
  employees: Employee[];

  addEmployee: (employee: CreateEmployeeDto) => void;

  deleteEmployee: (id: string) => void;
}

export const useEmployeeStore = create<EmployeeStore>((set) => ({
  employees: initialEmployees,

  addEmployee: (employee) =>
    set((state) => ({
      employees: [
        employeeService.create(employee),
        ...state.employees,
      ],
    })),

  deleteEmployee: (id) =>
    set((state) => ({
      employees: state.employees.filter(
        (employee) => employee.id !== id,
      ),
    })),
}));