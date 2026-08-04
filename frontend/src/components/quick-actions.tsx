import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ArrowRight,
  CalendarCheck,
  FileBarChart2,
  UserPlus,
  Wallet,
} from "lucide-react";

import { quickActions } from "@/constants/dashboard";

export default function QuickActions() {
  return (
    <Card className="rounded-3xl border-0 shadow-md">
      <CardHeader>
        <CardTitle className="text-xl font-bold">
          Quick Actions
        </CardTitle>

        <p className="text-sm text-muted-foreground">
          Frequently used HR operations
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              className="group flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`rounded-2xl bg-gradient-to-br ${action.color} p-3 shadow-md`}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>

                <div className="text-left">
                  <h3 className="font-semibold">
                    {action.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {action.description}
                  </p>
                </div>
              </div>

              <ArrowRight className="h-5 w-5 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-violet-600" />
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}