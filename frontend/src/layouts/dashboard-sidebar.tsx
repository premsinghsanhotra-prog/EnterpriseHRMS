"use client";

import {
  Building,
  Building2,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  Settings,
  Users,
  Wallet,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Employees",
    href: "/employees",
    icon: Users,
  },
  {
    title: "Departments",
    href: "/departments",
    icon: Building,
  },
  {
    title: "Attendance",
    href: "/attendance",
    icon: CalendarDays,
  },
  {
    title: "Leave",
    href: "/leave",
    icon: ClipboardList,
  },
  {
    title: "Payroll",
    href: "/payroll",
    icon: Wallet,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function DashboardSidebar() {
  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-slate-200 bg-white"
    >
      <SidebarHeader className="border-b border-slate-200">
        <div className="flex items-center gap-3 px-4 py-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg">
            <Building2 className="h-6 w-6 text-white" />
          </div>

          <div className="grid">
            <span className="text-lg font-bold tracking-tight">
              Enterprise HRMS
            </span>

            <span className="text-xs text-slate-500">
              Human Resource Suite
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Main Menu
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={item.title}
                    className="group rounded-2xl transition-all duration-200 hover:bg-violet-50 hover:text-violet-700 data-[active=true]:bg-violet-100 data-[active=true]:text-violet-700"
                    render={
                      <a
                        href={item.href}
                        className="flex w-full items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <item.icon className="h-5 w-5" />

                          <span className="font-medium">
                            {item.title}
                          </span>
                        </div>

                        <ChevronRight className="h-4 w-4 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                      </a>
                    }
                  />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-200 p-4">
        <div className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-4 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 font-bold">
              PS
            </div>

            <div>
              <p className="font-semibold">
                Prem Singh
              </p>

              <p className="text-xs text-violet-100">
                Super Administrator
              </p>
            </div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}