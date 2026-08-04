import {
  leaves,
  leaveSummary,
} from "@/constants/leave";

import type {
  Leave,
  LeaveSummary,
} from "@/types/leave";

/* ==========================================================
   Get Leave Summary
========================================================== */

export function getLeaveSummary(): LeaveSummary {
  return leaveSummary;
}

/* ==========================================================
   Get All Leave Requests
========================================================== */

export function getLeaves(): Leave[] {
  return leaves;
}

/* ==========================================================
   Get Leave By Employee
========================================================== */

export function getLeavesByEmployee(
  employeeId: string
): Leave[] {
  return leaves.filter(
    (leave) => leave.employeeId === employeeId
  );
}

/* ==========================================================
   Get Leave By Status
========================================================== */

export function getLeavesByStatus(
  status: Leave["status"]
): Leave[] {
  return leaves.filter(
    (leave) => leave.status === status
  );
}

/* ==========================================================
   Search Leave Requests
========================================================== */

export function searchLeaves(
  keyword: string
): Leave[] {
  const search = keyword.toLowerCase();

  return leaves.filter(
    (leave) =>
      leave.employeeName
        .toLowerCase()
        .includes(search) ||
      leave.employeeCode
        .toLowerCase()
        .includes(search) ||
      leave.department
        .toLowerCase()
        .includes(search) ||
      leave.leaveType
        .toLowerCase()
        .includes(search)
  );
}