import "../globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { auth } from "../../../auth";
import ScrollToTop from "@/components/shared/scroll-to-top";
import { getAllBookings } from "@/database/actions/booking-action";
import { SearchProvider } from "@/context/search-context";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const cartLength = session?.user?.id
    ? (await getAllBookings(session.user.id)).filter(
        (b) => b.status === "pending"
      ).length
    : 0;
  return (
    <SearchProvider>
      <Navbar session={session} cartLength={cartLength} />
      <div className="bg-muted py-6 ">{children}</div>
      <ScrollToTop />
      <Footer />
    </SearchProvider>
  );
}
