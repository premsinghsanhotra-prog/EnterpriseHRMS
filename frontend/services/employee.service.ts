import { employees } from "@/data/employees";
import { CreateEmployeeDto, Employee } from "@/types/employee";

class EmployeeService {
  private employeeList: Employee[] = [...employees];

  getAll() {
    return this.employeeList;
  }

  create(dto: CreateEmployeeDto) {
    const employee: Employee = {
      id: crypto.randomUUID(),
      status: "Active",
      ...dto,
    };

    this.employeeList.unshift(employee);

    return employee;
  }

  delete(id: string) {
    this.employeeList = this.employeeList.filter(
      (employee) => employee.id !== id,
    );
  }
}

export const employeeService = new EmployeeService();