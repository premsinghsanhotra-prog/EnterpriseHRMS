"use client";

import {
  Bell,
  CalendarDays,
  PanelLeft,
  Search,
  Settings,
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";

export default function DashboardHeader() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-6 backdrop-blur-xl">
      {/* Left */}

      <div className="flex items-center gap-4">
        <SidebarTrigger className="rounded-xl border border-slate-200 p-2 transition hover:bg-slate-100">
          <PanelLeft className="h-5 w-5" />
        </SidebarTrigger>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>

          <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays className="h-4 w-4" />
            {today}
          </div>
        </div>
      </div>

      {/* Right */}

      <div className="flex items-center gap-4">
        {/* Search */}

        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <Input
            placeholder="Search employees..."
            className="h-11 w-72 rounded-xl border-slate-200 pl-10 shadow-sm focus-visible:ring-violet-500"
          />
        </div>

        {/* Notifications */}

        <button className="relative rounded-xl border border-slate-200 bg-white p-3 transition-all hover:border-violet-300 hover:bg-violet-50">
          <Bell className="h-5 w-5 text-slate-600" />

          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
        </button>

        {/* Settings */}

        <button className="rounded-xl border border-slate-200 bg-white p-3 transition-all hover:border-violet-300 hover:bg-violet-50">
          <Settings className="h-5 w-5 text-slate-600" />
        </button>

        {/* User */}

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:shadow-md">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white shadow-lg">
            PS
          </div>

          <div className="hidden xl:block">
            <p className="font-semibold text-slate-900">
              Prem Singh
            </p>

            <p className="text-sm text-slate-500">
              Super Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}