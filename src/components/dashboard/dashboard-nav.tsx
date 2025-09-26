"use client";

import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { BarChart2, FileText, Settings, ShieldCheck } from "lucide-react";
import Link from "next/link";

const navItems = [
  { href: "/dashboard", icon: <BarChart2 />, label: "Dashboard" },
  { href: "/dashboard/complaints", icon: <FileText />, label: "Complaints" },
  { href: "/dashboard/analysis", icon: <BarChart2 />, label: "Analysis" },
  {
    href: "/dashboard/cert-review",
    icon: <ShieldCheck />,
    label: "CERT Review",
  },
  { href: "/dashboard/settings", icon: <Settings />, label: "Settings" },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <Link href={item.href}>
              {item.icon}
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
