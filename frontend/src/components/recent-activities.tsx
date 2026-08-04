import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import { ArrowRight } from "lucide-react";

import { recentActivities } from "@/constants/dashboard";

export default function RecentActivities() {
  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl font-bold">
            Recent Activities
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Latest HRMS activities
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-200">
          View All
          <ArrowRight className="h-4 w-4" />
        </button>
      </CardHeader>

      <CardContent>
        <div className="space-y-5">
          {recentActivities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.id}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${activity.color} shadow-lg`}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-900">
                      {activity.title}
                    </h3>

                    <Badge
                      variant="secondary"
                      className="rounded-full"
                    >
                      {activity.badge}
                    </Badge>
                  </div>

                  <p className="text-sm text-slate-500">
                    {activity.description}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    By {activity.user}
                  </p>
                </div>

                <span className="whitespace-nowrap text-xs font-medium text-slate-400">
                  {activity.time}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}