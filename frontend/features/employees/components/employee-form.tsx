"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  employeeSchema,
  EmployeeFormValues,
} from "../schemas/employee.schema";

import { useEmployeeStore } from "../store/employee.store";

interface EmployeeFormProps {
  onSuccess?: () => void;
}

export default function EmployeeForm({
  onSuccess,
}: EmployeeFormProps) {
  const { addEmployee } = useEmployeeStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      employeeCode: "",
      firstName: "",
      lastName: "",
      mobile: "",
      department: "",
      designation: "",
      branch: "",
      joiningDate: "",
    },
  });

  const onSubmit = (data: EmployeeFormValues) => {
    addEmployee(data);

    toast.success("Employee added successfully");

    reset();

    onSuccess?.();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-2 gap-4"
    >
      {/* Employee Code */}
      <div>
        <Input
          placeholder="Employee Code"
          {...register("employeeCode")}
        />
        {errors.employeeCode && (
          <p className="mt-1 text-xs text-red-500">
            {errors.employeeCode.message}
          </p>
        )}
      </div>

      {/* First Name */}
      <div>
        <Input
          placeholder="First Name"
          {...register("firstName")}
        />
        {errors.firstName && (
          <p className="mt-1 text-xs text-red-500">
            {errors.firstName.message}
          </p>
        )}
      </div>

      {/* Last Name */}
      <div>
        <Input
          placeholder="Last Name"
          {...register("lastName")}
        />
        {errors.lastName && (
          <p className="mt-1 text-xs text-red-500">
            {errors.lastName.message}
          </p>
        )}
      </div>

      {/* Mobile */}
      <div>
        <Input
          placeholder="Mobile Number"
          {...register("mobile")}
        />
        {errors.mobile && (
          <p className="mt-1 text-xs text-red-500">
            {errors.mobile.message}
          </p>
        )}
      </div>

      {/* Department */}
      <div>
        <select
          {...register("department")}
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Select Department</option>
          <option value="HR">HR</option>
          <option value="Accounts">Accounts</option>
          <option value="Sales">Sales</option>
          <option value="Production">Production</option>
          <option value="IT">IT</option>
        </select>

        {errors.department && (
          <p className="mt-1 text-xs text-red-500">
            {errors.department.message}
          </p>
        )}
      </div>

      {/* Designation */}
      <div>
        <select
          {...register("designation")}
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Select Designation</option>
          <option value="Manager">Manager</option>
          <option value="Supervisor">Supervisor</option>
          <option value="Executive">Executive</option>
          <option value="Operator">Operator</option>
          <option value="Cashier">Cashier</option>
        </select>

        {errors.designation && (
          <p className="mt-1 text-xs text-red-500">
            {errors.designation.message}
          </p>
        )}
      </div>

      {/* Branch */}
      <div>
        <select
          {...register("branch")}
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">Select Branch</option>
          <option value="Head Office">Head Office</option>
          <option value="Amritsar">Amritsar</option>
          <option value="Ludhiana">Ludhiana</option>
          <option value="Jalandhar">Jalandhar</option>
        </select>

        {errors.branch && (
          <p className="mt-1 text-xs text-red-500">
            {errors.branch.message}
          </p>
        )}
      </div>

      {/* Joining Date */}
      <div>
        <Input
          type="date"
          {...register("joiningDate")}
        />
        {errors.joiningDate && (
          <p className="mt-1 text-xs text-red-500">
            {errors.joiningDate.message}
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="col-span-2 flex justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onSuccess}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save Employee"}
        </Button>
      </div>
    </form>
  );
}