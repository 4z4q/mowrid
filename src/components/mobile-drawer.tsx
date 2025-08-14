"use client";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Menu, ChevronLeft, CircleUser } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";

const megaMenuCategories = [
  {
    title: "الخدمات",
    items: [
      { href: "/services/halls", label: "القاعات" },
      { href: "/services/decor", label: "الديكور" },
      { href: "/services/artists", label: "الفرق الفنية" },
      { href: "/services/clothing", label: "الملابس" },
      { href: "/services/photography", label: "التصوير" },
    ],
  },
  {
    title: "العروض",
    items: [
      { href: "/offers", label: "كل العروض" },
      { href: "/offers?type=seasonal", label: "عروض موسمية" },
      { href: "/offers?type=packages", label: "الباقات المجمعة" },
      { href: "/offers?type=exclusive", label: "عروض حصرية" },
    ],
  },
  {
    title: "الدعم والموارد",
    items: [
      { href: "/faq", label: "الأسئلة الشائعة" },
      { href: "/contact", label: "تواصل معنا" },
      { href: "/about", label: "عن لحظات" },
      { href: "/vendor-register", label: "الانضمام كمزود" },
      { href: "/reviews", label: "آراء العملاء" },
    ],
  },
];

interface UserData {
  name: string;
  email: string;
  image: string;
}

export function MobileDrawer({ user }: { user: UserData  }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Drawer direction="right" open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <Link
          href={"#"}
          className="flex gap-1 items-center text-sm font-bold   transition-colors hover:text-primary"
        >
          <Menu size={24} />
          <span className="hidden lg:block">الكل</span>
        </Link>
      </DrawerTrigger>

      <DrawerContent className="rounded-l-2xl">
        <div className="flex flex-col justify-between w-full h-full relative">
          <DrawerHeader className="border-b border-border bg-muted flex items-center gap-4 flex-row  rounded-tl-2xl">
            {user ? (
              <>
                <div className="w-16 h-16 rounded-full overflow-hidden relative">
                  <Image
                    src="/Untitled-1.jpg"
                    alt="Image"
                    fill
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <DrawerTitle>{user.name}</DrawerTitle>
                  <DrawerDescription>{user.email}</DrawerDescription>
                  <span className="text-xs bg-primary text-primary-foreground  font-semibold px-2 py-1 rounded mt-1 inline-block">
                    حساب مفعل
                  </span>
                </div>
              </>
            ) : (
              <DrawerTitle className="flex justify-center w-full items-center gap-1 font-bold text-center">
                <Link href="/sign-in" className="flex items-center gap-2">
                  <CircleUser size={24} />
                  تسجيل الدخول
                </Link>
              </DrawerTitle>
            )}
          </DrawerHeader>

          <ScrollArea className="flex-1 h-[calc(100vh-120px)]">
            <div className="px-6 py-4 space-y-6">
              {megaMenuCategories.map((category, categoryIndex) => (
                <div key={categoryIndex} className="space-y-3">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    {category.title}
                  </h3>
                  <div className="space-y-1">
                    {category.items.map((item, itemIndex) => (
                      <a
                        key={itemIndex}
                        href={item.href}
                        // onClick={() => setOpen(false)}
                        className="block px-3 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground rounded-md transition-colors duration-200"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                  {categoryIndex < megaMenuCategories.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function DrawerLink({
  text,
  href,
  onClick,
}: {
  text: string;
  href: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="w-full px-4 pb-4 border-b border-border text-foreground flex items-center justify-between text-sm gap-2 transition-all"
    >
      <span>{text}</span>
      <ChevronLeft size={16} />
    </Link>
  );
}
