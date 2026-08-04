import { Card, CardContent } from "@/components/ui/card";

import { LucideIcon } from "lucide-react";

interface ReportStatCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  iconColor?: string;
}

export default function ReportStatCard({
  title,
  value,
  icon: Icon,
  iconColor = "text-violet-600",
}: ReportStatCardProps) {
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

        <Icon className={`h-12 w-12 ${iconColor}`} />
      </CardContent>
    </Card>
  );
}