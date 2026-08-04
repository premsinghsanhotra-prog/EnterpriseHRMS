"use client";

import { ReactNode } from "react";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

import DashboardHeader from "./dashboard-header";
import DashboardSidebar from "./dashboard-sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <DashboardSidebar />

      <SidebarInset className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-violet-50">
        <DashboardHeader />

        <main className="relative flex-1">
  {/* Background Pattern */}

  <div className="pointer-events-none absolute inset-0 opacity-40">
    <div
      className="
        absolute inset-0
        bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)]
        bg-[size:40px_40px]
        [mask-image:radial-gradient(circle_at_center,black,transparent_90%)]
      "
    />
  </div>

  {/* Content */}

  <div className="relative mx-auto w-full max-w-[1800px] p-6 lg:p-8">
    {children}
  </div>
</main>
      </SidebarInset>
    </SidebarProvider>
  );
}