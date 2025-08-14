"use server";
import { and, desc, eq, inArray, gte } from "drizzle-orm";
import { db } from "../drizzle";
import { bookings, NewBooking } from "../schema/bookings/bookings";
import { serviceImages, services } from "../schema/services/services";
import { users } from "../schema/core/users";
import { revalidatePath } from "next/cache";

export const getAllBookings = async (userId: string) => {
  try {
    const results = await db
      .select({
        id: bookings.id,
        name: services.name,
        date: bookings.start_date,
        startTime: bookings.start_time,
        endTime: bookings.end_time,
        location: services.location,
        price: bookings.total_price,
        status: bookings.status,
        image: serviceImages.url,
      })
      .from(bookings)
      .leftJoin(services, eq(bookings.service_id, services.id))
      .leftJoin(
        serviceImages,
        and(
          eq(serviceImages.service_id, services.id),
          eq(serviceImages.is_primary, true)
        )
      )
      .where(eq(bookings.customer_id, userId))
      .orderBy(desc(bookings.start_date));
    return results;
  } catch (error) {
    console.error("حدث خطأ أثناء جلب الحجوزات:", error);
    throw new Error("تعذر جلب بيانات الحجوزات");
  }
};

export const createBooking = async (
  bookingData: Partial<NewBooking> & {
    customer_phone: string;
    timeSlot?: string;
  }
): Promise<{ success: boolean; error?: string }> => {
  // Implement the logic to create a new booking
  try {
    const {
      customer_id,
      service_id,
      booking_type = "day",
      start_date,
      end_date,
      date,
      timeSlot,
      total_price,
      payment_method,
      customer_phone,
    } = bookingData;

    if (!customer_id || !service_id || !payment_method || !total_price) {
      throw new Error("البيانات الأساسية للحجز غير مكتملة");
    }

    if (!start_date) {
      throw new Error("start_date is required for booking check");
    }

    const existingBookings = await db
      .select({
        id: bookings.id,
        customer_id: bookings.customer_id,
        service_id: bookings.service_id,
        status: bookings.status,
      })
      .from(bookings)
      .where(
        and(
          eq(bookings.customer_id, customer_id),
          eq(bookings.service_id, service_id),
          eq(bookings.start_date, start_date)
        )
      )
      .limit(1);

    if (existingBookings.length > 0) {
      console.log("يوجد حجز قيد المراجعة بالفعل لهذا العميل والخدمة");
      return { success: false, error: "يوجد حجز قيد المراجعة بالفعل" };
    }

    if (customer_phone) {
      await db
        .update(users)
        .set({ phone: customer_phone })
        .where(eq(users.id, customer_id));
    }

    const values: NewBooking = {
      customer_id,
      service_id,
      booking_type,
      total_price,
      payment_method,
      ...(booking_type === "day"
        ? { start_date, end_date }
        : {
            date,
            start_time: extractTime(timeSlot)?.start,
            end_time: extractTime(timeSlot)?.end,
          }),
    };

    await db.insert(bookings).values(values);
    console.log("تم إنشاء الحجز بنجاح:", values);
    revalidatePath("/bookings");

    return { success: true };
  } catch (error) {
    console.error("حدث خطأ أثناء إنشاء الحجز:", error);
    return { success: false, error: "تعذر إنشاء الحجز" };
  }
};

export const getBookedServiceIdsByUser = async (
  customerId: string,
  serviceId: string[]
) => {
  if (!customerId || !serviceId) {
    throw new Error("customerId and serviceId are required");
  }

  try {
    const existingBooking = await db
      .select({ service_id: bookings.service_id })
      .from(bookings)
      .where(
        and(
          eq(bookings.customer_id, customerId),
          inArray(bookings.service_id, serviceId),
          eq(bookings.status, "pending")
        )
      );

    return existingBooking.map((booking) => booking.service_id);
  } catch (error) {
    console.error("Error checking existing booking:", error);
    throw new Error(`Failed to check existing booking: ${error.message}`);
  }
};

export const updateBooking = async (
  bookingId: string,
  status: "confirmed" | "cancelled" | "pending"
) => {
  // Implement the logic to update an existing booking
  try {
    if (!bookingId) {
      throw new Error("bookingId is required for updating booking");
    }

    const result = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, bookingId))
      .returning();

    if (result.length === 0) {
      throw new Error("حجز غير موجود أو تم تأكيده بالفعل");
    }

    revalidatePath("/bookings");
    revalidatePath("/dashboard");
    console.log("تم تحديث الحجز بنجاح:", result[0]);
    return { success: true };
  } catch (error) {
    console.error("حدث خطأ أثناء تحديث الحجز:", error);
    return { success: false, error: "تعذر تحديث الحجز" };
  }
};

export const deleteBooking = async (bookingId: string) => {
  try {
    await db
      .update(bookings)
      .set({
        status: "cancelled",
      })
      .where(eq(bookings.id, bookingId));
    revalidatePath("/bookings");
    // console.log("تم إلغاء الحجز بنجاح:", bookingId);
    return { success: true };
  } catch (error) {
    console.error("Failed to cancel booking:", error);
    return { success: false, error: "خطأ أثناء إلغاء الحجز" };
  }
};

function extractTime(slot?: string): { start: string; end: string } | null {
  const times: Record<string, [string, string]> = {
    "9:00 صباحاً": ["09:00", "10:00"],
    "10:00 صباحاً": ["10:00", "11:00"],
    "11:00 صباحاً": ["11:00", "12:00"],
    "12:00 ظهراً": ["12:00", "13:00"],
    "1:00 مساءً": ["13:00", "14:00"],
    "2:00 مساءً": ["14:00", "15:00"],
    "3:00 مساءً": ["15:00", "16:00"],
    "4:00 مساءً": ["16:00", "17:00"],
    "5:00 مساءً": ["17:00", "18:00"],
    "6:00 مساءً": ["18:00", "19:00"],
    "7:00 مساءً": ["19:00", "20:00"],
    "8:00 مساءً": ["20:00", "21:00"],
  };

  const match = times[slot ?? ""];
  return match ? { start: match[0], end: match[1] } : null;
}

export const bookedDates = async (serviceId: string) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to start of today
    const todayStr = today.toISOString().split("T")[0]; // "YYYY-MM-DD"

    const booked = await db
      .select({
        startDate: bookings.start_date,
      })
      .from(bookings)
      .where(
        and(
          eq(bookings.service_id, serviceId),
          eq(bookings.status, "pending"),
          gte(bookings.start_date, todayStr)
        )
      );
    // console.log("Booked dates:", booked);
    // console.log("todayStr dates:", todayStr);
    // console.log("today dates:", today);
    return booked;
  } catch (error) {
    console.error("Error fetching booked dates:", error);
    throw new Error("تعذر جلب تواريخ الحجز");
  }
};

export const getAdminBooking = async () => {
  try {
    const result = await db
      .select({
        id: bookings.id,
        firstName: users.firstName,
        lastName: users.lastName,
        customerEmail: users.email,
        customerPhon: users.phone,
        serviceName: services.name,
        start_date: bookings.start_date,
        end_date: bookings.end_date,
        date: bookings.date,
        start_time: bookings.start_time,
        end_time: bookings.end_time,
        totalPrice: bookings.total_price,
        status: bookings.status,
        payment_method: bookings.payment_method,
        booking_type: bookings.booking_type,
        createdAt: bookings.created_at,
      })
      .from(bookings)
      .leftJoin(users, eq(bookings.customer_id, users.id))
      .leftJoin(services, eq(bookings.service_id, services.id))
      .where(eq(bookings.status, "pending"))

      .orderBy(desc(bookings.created_at))
      .limit(5);

    return result;
  } catch (error) {
    console.error("Error fetching admin bookings:", error);
    throw new Error("تعذر جلب حجوزات الإدارة");
  }
};



