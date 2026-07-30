import { create } from "zustand";
import { employees as initialEmployees } from "@/data/employees";
import { Employee, CreateEmployeeDto } from "@/types/employee";

interface EmployeeStore {
  employees: Employee[];
  addEmployee: (data: CreateEmployeeDto) => void;
  deleteEmployee: (id: string) => void;
}

export const useEmployeeStore = create<EmployeeStore>((set) => ({
  employees: initialEmployees,

  addEmployee: (data) =>
    set((state) => ({
      employees: [
        {
          id: crypto.randomUUID(),
          status: "Active",
          ...data,
        },
        ...state.employees,
      ],
    })),

  deleteEmployee: (id) =>
    set((state) => ({
      employees: state.employees.filter((emp) => emp.id !== id),
    })),
}));