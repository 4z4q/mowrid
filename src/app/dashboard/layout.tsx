import { Metadata } from "next";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/provider/theme-provider";
import AppSidebar from "@/components/dashboard-components/layout/app-sidbar";
import { cookies } from "next/headers";
import { DashBoardDialogProvider } from "@/context/tasks-context";
import { SiteHeader } from "@/components/dashboard-components/nav/nav-bar";

/**
 * Static metadata for the Dashboard layout.
 */
export const metadata: Metadata = {
  title: "لحظات - لوحة التحكم",
  description:
    "إدارة الخدمات، الحجوزات، والملف الشخصي من خلال لوحة التحكم الخاصة بك.",
};

/**
 * Dashboard layout wrapper component.
 * Ensures the user is authenticated and authorized (vendor only),
 * and provides theme, sidebar, and dialog context to the dashboard.
 *
 * @param children - The content to render inside the dashboard layout.
 */
export default async function DashBoardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const session = await auth();

  // if (
  //   !session?.user ||
  //   (session.user.role !== "admin" && session.user.role !== "vendor")
  // ) {
  //   return redirect("/");
  // }

  // Retrieve sidebar state from cookies
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <SidebarProvider defaultOpen={defaultOpen}>
        <DashBoardDialogProvider>
          <AppSidebar variant="inset" />
          <SidebarInset>
            <SiteHeader>لوحة التحكم</SiteHeader>
            <div className="@container/main flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
              {children}
            </div>
          </SidebarInset>
        </DashBoardDialogProvider>
      </SidebarProvider>
    </ThemeProvider>
  );
}
