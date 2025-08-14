import type React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "لحظات - تسجيل الدخول أو إنشاء حساب",
  description:
    "قم بتسجيل الدخول أو إنشاء حساب جديد للوصول إلى خدمات لحظات بسهولة وسرعة.",
};

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const session = await auth();
  // console.log(session);

  // if (session) {
  //   if (session.user?.role === "vendor" || session.user?.role === "admin") {
  //     redirect("/dashboard");
  //   } else {
  //     redirect("/");
  //   }
  // }

  return <>{children}</>;
}
