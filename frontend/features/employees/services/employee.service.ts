import { CreateEmployeeDto, Employee } from "../types/employee.types";

export class EmployeeService {
  create(dto: CreateEmployeeDto): Employee {
    return {
      id: crypto.randomUUID(),
      status: "Active",
      ...dto,
    };
  }
}

export const employeeService = new EmployeeService();