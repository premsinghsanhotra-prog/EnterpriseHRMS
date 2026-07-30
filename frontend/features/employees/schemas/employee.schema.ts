import { z } from "zod";

export const employeeSchema = z.object({
  employeeCode: z.string().min(1, "Employee Code is required"),

  firstName: z.string().min(2),

  lastName: z.string().min(2),

  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid mobile number"),

  department: z.string().min(1),

  designation: z.string().min(1),

  branch: z.string().min(1),

  joiningDate: z.string().min(1),
});

export type EmployeeFormValues = z.infer<
  typeof employeeSchema
>;