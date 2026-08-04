import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface DashboardStatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend: string;
  description: string;
}

export default function DashboardStatCard({
  title,
  value,
  icon: Icon,
  trend,
  description,
}: DashboardStatCardProps) {
  const isPositive = trend.startsWith("+");

  return (
    <Card className="group overflow-hidden rounded-3xl border-0 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:bg-zinc-900">
      <CardContent className="relative p-6">
        {/* Top Row */}

        <div className="mb-6 flex items-center justify-between">
          <div className="rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 p-4 shadow-lg">
            <Icon className="h-7 w-7 text-white" />
          </div>

          <Badge
            className={`rounded-full px-3 py-1 font-medium ${
              isPositive
                ? "bg-green-100 text-green-700 hover:bg-green-100"
                : "bg-red-100 text-red-700 hover:bg-red-100"
            }`}
          >
            {trend}
          </Badge>
        </div>

        {/* Value */}

        <h2 className="text-4xl font-bold tracking-tight">{value}</h2>

        {/* Title */}

        <p className="mt-2 text-base font-semibold text-zinc-700 dark:text-zinc-300">
          {title}
        </p>

        {/* Description */}

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {description}
        </p>

        {/* Decorative Circle */}

        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-100 opacity-40 transition-all duration-300 group-hover:scale-125 dark:bg-violet-900/30" />
      </CardContent>
    </Card>
  );
}