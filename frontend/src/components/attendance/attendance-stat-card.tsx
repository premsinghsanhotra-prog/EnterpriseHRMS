import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { LucideIcon } from "lucide-react";

interface AttendanceStatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
}

export default function AttendanceStatCard({
  title,
  value,
  icon: Icon,
  color,
}: AttendanceStatCardProps) {
  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <h2 className="mt-2 text-4xl font-bold">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}
        >
          <Icon className="h-7 w-7 text-white" />
        </div>
      </CardContent>
    </Card>
  );
}