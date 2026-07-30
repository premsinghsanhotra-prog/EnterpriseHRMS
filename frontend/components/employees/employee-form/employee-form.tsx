"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEmployeeStore } from "@/stores/employee.store";

interface Props {
  onSuccess?: () => void;
}

export default function EmployeeForm({
  onSuccess,
}: Props) {
  const { addEmployee } = useEmployeeStore();

  const [form, setForm] = useState({
    employeeCode: "",
    firstName: "",
    lastName: "",
    mobile: "",
    department: "",
    designation: "",
    branch: "",
    joiningDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (
    e: React.FormEvent,
  ) => {
    e.preventDefault();

    addEmployee(form);

    setForm({
      employeeCode: "",
      firstName: "",
      lastName: "",
      mobile: "",
      department: "",
      designation: "",
      branch: "",
      joiningDate: "",
    });

    onSuccess?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-4"
    >
      <Input
        placeholder="Employee Code"
        name="employeeCode"
        value={form.employeeCode}
        onChange={handleChange}
      />

      <Input
        placeholder="First Name"
        name="firstName"
        value={form.firstName}
        onChange={handleChange}
      />

      <Input
        placeholder="Last Name"
        name="lastName"
        value={form.lastName}
        onChange={handleChange}
      />

      <Input
        placeholder="Mobile"
        name="mobile"
        value={form.mobile}
        onChange={handleChange}
      />

      <Input
        placeholder="Department"
        name="department"
        value={form.department}
        onChange={handleChange}
      />

      <Input
        placeholder="Designation"
        name="designation"
        value={form.designation}
        onChange={handleChange}
      />

      <Input
        placeholder="Branch"
        name="branch"
        value={form.branch}
        onChange={handleChange}
      />

      <Input
        type="date"
        name="joiningDate"
        value={form.joiningDate}
        onChange={handleChange}
      />

      <div className="col-span-2 flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onSuccess}
        >
          Cancel
        </Button>

        <Button type="submit">
          Save Employee
        </Button>
      </div>
    </form>
  );
}