import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookingCard } from "@/components/website/booking-component/booking-card";
import { formatCurrency } from "@/utils/utils";
import { auth } from "../../../../auth";
import { bookings } from "@/constants/services-data";

export const metadata: Metadata = {
  title: "حجوزاتي - لحظات",
  description: "عرض وإدارة جميع حجوزاتك في مكان واحد",
};

export default async function MyBookingsPage() {
  // Protect the page to ensure only authenticated users can access it
  const session = await auth();

  if (!session) {
    return null;
  }
  // const bookings = await getAllBookings(session?.user?.id || "");
  // Map bookings to match the Booking interface
  const bookingsData: Booking[] = bookings.map((b) => ({
    id: b.id,
    name: b.name ?? b.provider ?? "غير معروف",
    date: b.date ?? null,
    time: b.time ?? null,
    location: b.location ?? null,
    price: b.price ?? null,
    status: b.status ?? null,
    image: b.image ?? null,
  }));

  const renderBookings = (filterFn?: (b: Booking) => boolean) => {
    const filtered = filterFn ? bookingsData.filter(filterFn) : bookingsData;
    return (
      <>
        {filtered.length > 0 ? (
          filtered.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={{
                ...booking,
                price: formatCurrency(Number(booking.price ?? 0)),
                date: booking.date,
                // ? format(booking.date, "PPP", { locale: ar })
                // : "",
              }}
            />
          ))
        ) : (
          <div className="col-span-3 text-center text-muted-foreground">
            لا توجد حجوزات لعرضها
          </div>
        )}
      </>
    );
  };

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">حجوزاتي</h1>
        <p className="text-muted-foreground">
          عرض وإدارة جميع حجوزاتك في مكان واحد
        </p>
      </div>

      <Tabs defaultValue="all" className="mb-8" dir="rtl">
        <TabsList>
          <TabsTrigger value="all">جميع الحجوزات</TabsTrigger>
          <TabsTrigger value="upcoming">قيد المراجعة</TabsTrigger>
          <TabsTrigger value="past">المكتملة</TabsTrigger>
          <TabsTrigger value="rejected">تم رفضها</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
            {renderBookings((b) => b.status !== "cancelled")}
          </div>
        </TabsContent>
        <TabsContent value="upcoming" className="mt-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {renderBookings((b) => b.status === "pending")}
          </div>
        </TabsContent>
        <TabsContent value="past" className="mt-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {renderBookings((b) => b.status === "completed")}
          </div>
        </TabsContent>
        <TabsContent value="rejected" className="mt-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {renderBookings((b) => b.status === "cancelled")}
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex items-center justify-between border-t pt-6">
        <p className="text-sm text-muted-foreground">
          عرض {bookings.length} حجز
        </p>
        <Button variant="outline">تحميل السجل</Button>
      </div>
    </div>
  );
}
