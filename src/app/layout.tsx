import type { Metadata } from "next";
import "./globals.css";
import { Cairo } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "next-auth/react";
import { auth } from "../../auth";
import { NuqsAdapter } from "nuqs/adapters/react";
import { ThemeProvider } from "@/provider/theme-provider";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: {
    default: "مورد | احجز خدمات السباكة والكهرباء والصيانة في السعودية",
    template: "%s | مورد - منصة الخدمات والصيانة في السعودية",
  },
  description:
    "مورد هي منصتك لحجز خدمات السباكة، الكهرباء، الدهان، الكلادينج، والصيانة العامة بسهولة وأمان. اختر مزود الخدمة المناسب وابدأ الآن!",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // const ser = await getAllOffers()
  // console.log(ser)

  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <SessionProvider session={session}>
        <body className={`${cairo.className} !leading-relaxed !tracking-wide `}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <NuqsAdapter>{children}</NuqsAdapter>
            <Toaster richColors position="top-center" />
          </ThemeProvider>
        </body>
      </SessionProvider>
      {/* <GoogleAnalytics gaId="G-KNZMHX1XDL" /> */}
    </html>
  );
}
