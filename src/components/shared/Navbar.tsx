import { User, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { NAV_LINKS } from "@/constants";
import type { Session } from "next-auth";
import { ModeToggle } from "./mode-toggle";
import { MobileDrawer } from "../mobile-drawer";
import { cn } from "@/lib/utils";

import { Badge } from "../ui/badge";
import SearchNavbar from "./search-nav";

interface NavLinksProps {
  isMobile?: boolean;
  className?: string;
  user: { name: string; image: string; email: string };
  cartLength: number;
}

export const NavLinks = ({
  isMobile = false,
  className,
  user,
}: NavLinksProps) => (
  <ul
    className={cn(
      "flex items-center gap-6 overflow-x-auto whitespace-nowrap",
      className
    )}
    style={{
      scrollbarWidth: "none",
    }}
  >
    <MobileDrawer user={user} />

    {NAV_LINKS.map((item) => (
      <li key={item.key}>
        <Link
          href={item.href}
          className="text-sm font-medium transition-colors hover:text-primary"
          aria-label={item.label}
        >
          {item.label}
        </Link>
      </li>
    ))}
  </ul>
);

interface NavbarProps {
  session: Session | null;
  cartLength: number;
}

const Navbar = ({ session, cartLength }: NavbarProps) => {
  return (
    <>
      <div className="hidden lg:block">
        {/* Top Section */}
        <div className="border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center">
                <Link href="/" className="flex items-center space-x-3">
                  <span className="font-bold text-xl">مورد </span>
                </Link>
              </div>

              {/* Search Bar */}
              <SearchNavbar className="space-x-2 flex-1 max-w-2xl mx-8" />

              {/* Right Icons */}
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/account">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Account</span>
                  </Link>
                </Button>

                <ModeToggle />

                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  asChild
                >
                  <Link href="/bookings">
                    <ShoppingCart className="h-5 w-5" />
                    {cartLength > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                        {cartLength}
                      </Badge>
                    )}
                    <span className="sr-only">Shopping cart</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-2">
          <NavLinks user={session?.user} cartLength={cartLength} />
        </div>
      </div>

      <div className="lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <MobileDrawer
            user={{
              name: session?.user?.name ?? "",
              image: session?.user?.image ?? "",
              email: session?.user?.email ?? "",
            }}
          />

          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-lg">مورد </span>
          </Link>

          <div className="flex items-center space-x-2">
            <ModeToggle />

            <Button variant="ghost" size="icon" asChild>
              <Link href="/account">
                <User className="h-5 w-5" />
                <span className="sr-only">الحساب</span>
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="relative" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {cartLength > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cartLength}
                  </Badge>
                )}
                <span className="sr-only">Shopping cart</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-b px-4 py-3">
          <SearchNavbar className="gap-2" />
        </div>
      </div>
    </>
  );
};

export default Navbar;
