import { LucideIcon } from "lucide-react";

/* ==========================================================
   Department Status
========================================================== */

export type DepartmentStatus =
  | "Active"
  | "Inactive";

/* ==========================================================
   Department Model
========================================================== */

export interface Department {
  id: string;

  code: string;

  name: string;

  manager: string;

  totalEmployees: number;

  description: string;

  status: DepartmentStatus;

  createdAt: string;
}

/* ==========================================================
   Department Card
========================================================== */

export interface DepartmentStat {
  id: number;

  title: string;

  value: number;

  trend: string;

  icon: LucideIcon;
}