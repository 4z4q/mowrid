"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  User,
  ShoppingCart,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { useTheme } from "next-themes";

const serviceTypes = [
  { value: "all", label: "All Services" },
  { value: "weddings", label: "Weddings" },
  { value: "corporate", label: "Corporate Events" },
  { value: "parties", label: "Parties" },
  { value: "conferences", label: "Conferences" },
  { value: "venues", label: "Venues" },
  { value: "catering", label: "Catering" },
];

const navigationLinks = [
  { href: "/offers", label: "Offers" },
  { href: "/services", label: "Services" },
  { href: "/venues", label: "Venues" },
  { href: "/about", label: "About" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

const megaMenuCategories = [
  {
    title: "Event Types",
    items: [
      { href: "/weddings", label: "Weddings" },
      { href: "/corporate", label: "Corporate Events" },
      { href: "/birthdays", label: "Birthday Parties" },
      { href: "/conferences", label: "Conferences" },
      { href: "/exhibitions", label: "Exhibitions" },
    ],
  },
  {
    title: "Services",
    items: [
      { href: "/planning", label: "Event Planning" },
      { href: "/catering", label: "Catering" },
      { href: "/photography", label: "Photography" },
      { href: "/decoration", label: "Decoration" },
      { href: "/entertainment", label: "Entertainment" },
    ],
  },
  {
    title: "Venues",
    items: [
      { href: "/hotels", label: "Hotels" },
      { href: "/halls", label: "Event Halls" },
      { href: "/outdoor", label: "Outdoor Venues" },
      { href: "/restaurants", label: "Restaurants" },
      { href: "/conference-centers", label: "Conference Centers" },
    ],
  },
  {
    title: "Resources",
    items: [
      { href: "/blog", label: "Blog" },
      { href: "/guides", label: "Event Guides" },
      { href: "/inspiration", label: "Inspiration" },
      { href: "/vendors", label: "Vendor Directory" },
      { href: "/reviews", label: "Reviews" },
    ],
  },
];

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState("all");
  const [cartCount] = useState(3);
  const { theme, setTheme } = useTheme();

  const handleSearch = () => {
    console.log("Searching for:", searchQuery, "in category:", selectedService);
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Mobile Header */}
      <div className="lg:hidden">
        {/* Mobile Search Bar */}
        <div className="border-b px-4 py-3">
          <div className="flex gap-2">
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {serviceTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex flex-1">
              <Input
                placeholder="Search events, venues, services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-r-none"
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <Button onClick={handleSearch} className="rounded-l-none px-3">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center justify-between px-4 py-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between py-4">
                  <Link href="/" className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-primary-foreground font-bold text-sm">
                        L
                      </span>
                    </div>
                    <span className="font-bold text-lg">Lahathat</span>
                  </Link>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-4 w-4" />
                    </Button>
                  </SheetClose>
                </div>

                <Separator />

                <nav className="flex flex-col space-y-4 py-4">
                  <Link
                    href="/all"
                    className="text-lg font-medium hover:text-primary transition-colors"
                  >
                    All Categories
                  </Link>
                  {navigationLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <Separator />

                <div className="flex flex-col space-y-4 py-4">
                  <Button
                    variant="ghost"
                    onClick={toggleTheme}
                    className="justify-start text-lg font-medium"
                  >
                    {theme === "dark" ? (
                      <Sun className="h-5 w-5 mr-2" />
                    ) : (
                      <Moon className="h-5 w-5 mr-2" />
                    )}
                    {theme === "dark" ? "Light Mode" : "Dark Mode"}
                  </Button>
                  <Link
                    href="/login"
                    className="text-lg font-medium hover:text-primary transition-colors"
                  >
                    Login / Sign Up
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                L
              </span>
            </div>
            <span className="font-bold text-lg">Lahathat</span>
          </Link>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/account">
                <User className="h-5 w-5" />
                <span className="sr-only">Account</span>
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="relative" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cartCount}
                  </Badge>
                )}
                <span className="sr-only">Shopping cart</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:block">
        {/* Top Section */}
        <div className="border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">
                    L
                  </span>
                </div>
                <span className="font-bold text-xl">Lahathat</span>
              </Link>

              {/* Search Bar */}
              <div className="flex items-center space-x-2 flex-1 max-w-2xl mx-8">
                <Select
                  value={selectedService}
                  onValueChange={setSelectedService}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex flex-1">
                  <Input
                    placeholder="Search events, venues, services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="rounded-r-none"
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                  <Button
                    onClick={handleSearch}
                    className="rounded-l-none px-4"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>

              {/* Right Icons */}
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/account">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Account</span>
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={toggleTheme}>
                  {theme === "dark" ? (
                    <Sun className="h-5 w-5" />
                  ) : (
                    <Moon className="h-5 w-5" />
                  )}
                  <span className="sr-only">Toggle theme</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  asChild
                >
                  <Link href="/cart">
                    <ShoppingCart className="h-5 w-5" />
                    {cartCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                        {cartCount}
                      </Badge>
                    )}
                    <span className="sr-only">Shopping cart</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="container mx-auto px-4">
          <NavigationMenu className="max-w-none">
            <NavigationMenuList className="space-x-6">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-base font-medium">
                  All
                  <ChevronDown className="ml-1 h-4 w-4" />
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[800px] grid-cols-4 gap-6 p-6">
                    {megaMenuCategories.map((category) => (
                      <div key={category.title} className="space-y-3">
                        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                          {category.title}
                        </h4>
                        <ul className="space-y-2">
                          {category.items.map((item) => (
                            <li key={item.href}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={item.href}
                                  className="block text-sm hover:text-primary transition-colors"
                                >
                                  {item.label}
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {navigationLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={link.href}
                      className="text-base font-medium hover:text-primary transition-colors px-3 py-2"
                    >
                      {link.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </header>
  );
}
