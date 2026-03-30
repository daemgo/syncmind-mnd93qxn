"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  FileText,
  MessageSquare,
  Filter,
  BarChart3,
} from "lucide-react";

const menuItems = [
  {
    id: "dashboard",
    name: "仪表盘",
    icon: LayoutDashboard,
    route: "/",
  },
  {
    id: "customer",
    name: "客户管理",
    icon: Users,
    route: "/customers",
  },
  {
    id: "opportunity",
    name: "商机管理",
    icon: TrendingUp,
    route: "/opportunities",
  },
  {
    id: "contract",
    name: "合同管理",
    icon: FileText,
    route: "/contracts",
  },
  {
    id: "followup",
    name: "跟进记录",
    icon: MessageSquare,
    route: "/followups",
  },
  {
    id: "funnel",
    name: "销售漏斗",
    icon: Filter,
    route: "/funnel",
  },
  {
    id: "statistics",
    name: "数据统计",
    icon: BarChart3,
    route: "/statistics",
  },
];

const systemName = "CRM 系统";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-20 h-screen w-60 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
      {/* Logo/Brand */}
      <div className="px-4 py-5 border-b border-sidebar-border">
        <h2 className="text-lg font-semibold text-sidebar-foreground">
          {systemName}
        </h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {menuItems.map((item) => {
          const isActive =
            pathname === item.route ||
            (item.route !== "/" && pathname.startsWith(item.route + "/"));
          return (
            <Link
              key={item.id}
              href={item.route}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
