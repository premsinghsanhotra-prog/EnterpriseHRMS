import { Badge } from "@/components/ui/badge";

interface EmployeeStatusBadgeProps {
  status: string;
}

export default function EmployeeStatusBadge({
  status,
}: EmployeeStatusBadgeProps) {
  return <Badge>{status}</Badge>;
}