"use client";
import { ModeToggle } from "@/components/shared/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  ref?: React.Ref<HTMLElement>;
}

export function SiteHeader({ children, className, ...props }: HeaderProps) {
  return (
    <header
      className={cn(
        `group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-12 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear`,
        // `bg-sidebar text-sidebar-foreground my-2 w-full flex   px-4 lg:gap-2 lg:px-6 gap-4 items-center   h-12 sticky top-2 z-50 rounded-md shadow-sm`,
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between w-full  gap-1 px-4 lg:gap-2 lg:px-6">
        <div className="flex items-center gap-2">
          <SidebarTrigger
            variant="outline"
            className="scale-125 sm:scale-100"
          />
          <Separator orientation="vertical" className="h-6" />
          {children}
        </div>
        <ModeToggle />
      </div>
    </header>
  );
}
