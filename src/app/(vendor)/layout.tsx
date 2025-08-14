/* eslint-disable @typescript-eslint/no-unused-vars */
import type React from "react";
import type { Metadata } from "next";
import { auth } from "../../../auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "لحظات - أكمل بيانات حسابك",
  description: "قم بتسجيل بيانات حسابك للوصول إلى لوحة التحكم الخاصة بك ",
};

export default async function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return <>{children}</>;
}
