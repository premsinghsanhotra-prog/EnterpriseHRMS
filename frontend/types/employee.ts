export type EmployeeStatus = "Active" | "Inactive";

export interface Employee {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  mobile: string;
  department: string;
  designation: string;
  branch: string;
  status: EmployeeStatus;
  joiningDate: string;
}

export interface CreateEmployeeDto {
  employeeCode: string;
  firstName: string;
  lastName: string;
  mobile: string;
  department: string;
  designation: string;
  branch: string;
  joiningDate: string;
}