"use client";
import {
  BarChartIcon,
  FolderIcon,
  HelpCircleIcon,
  LayoutDashboardIcon,
  ListIcon,
  SettingsIcon,
  UsersIcon,
  StarIcon,
  Home,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NavMain } from "../nav/nav-main";
import { NavSecondary } from "../nav/nav-secondary";
import { NavUser } from "../nav/nav-user";
import Link from "next/link";

const data = {
  user: {
    name: "محمد جميل",
    email: "m@example.com",
    avatar: "https://github.com/shadcn.png",
  },
  navMain: [
    {
      title: "لوحة التحكم",
      url: "/dashboard/",
      icon: LayoutDashboardIcon,
    },
    {
      title: "الحجوزات",
      url: "/dashboard/bookings",
      icon: ListIcon,
    },
    {
      title: "الخدمات",
      url: "/dashboard/services",
      icon: FolderIcon,
    },
    {
      title: "التقارير",
      url: "/dashboard/reports",
      icon: BarChartIcon,
    },
  ],
  navClouds: [
    {
      title: "الحساب الشخصي",
      icon: UsersIcon,
      url: "/dashboard/profile",
      items: [
        {
          title: "معلومات الحساب",
          url: "/dashboard/profile",
        },
      ],
    },
    {
      title: "التقييمات",
      icon: StarIcon, // تأكد أنك مستورد StarIcon
      url: "/dashboard/reviews",
      items: [
        {
          title: "عرض التقييمات",
          url: "/dashboard/reviews",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "الإعدادات",
      url: "/dashboard/settings",
      icon: SettingsIcon,
    },
    {
      title: "مساعدة",
      url: "/help",
      icon: HelpCircleIcon,
    },
  ],
};

const AppSidebar = ({ ...props }: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar variant="inset" side="right" collapsible="icon" {...props}>
      <SidebarHeader className="border-b h-12 ">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href={"/"} className="flex items-center justify-center">
                <Home className="mr-2 h-4 w-4 font-semibold" />
                <span className="text-lg font-bold">لحظات</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
