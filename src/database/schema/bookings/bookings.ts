import {
  pgTable,
  uuid,
  timestamp,
  decimal,
  date,
  time,
  varchar,
} from "drizzle-orm/pg-core";
import { users } from "../core/users";
import { services } from "../services/services";
import { bookingStatusEnum } from "../shared/enums/booking.enums";
import { paymentMethodEnum } from "../shared/enums/service.enums";
import { InferInsertModel } from "drizzle-orm";

export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().defaultRandom(),
  customer_id: uuid("customer_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  service_id: uuid("service_id")
    .references(() => services.id, { onDelete: "cascade" })
    .notNull(),
  total_price: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  payment_method: paymentMethodEnum("payment_method").notNull(),

  booking_type: varchar("booking_type", { length: 50 })
    .notNull()
    .default("day"), // Default to "day" booking type
  status: bookingStatusEnum("status").default("pending"), // Default to "pending" status

  start_date: date("start_date"),
  end_date: date("end_date"),

  date: date("date"),
  start_time: time("start_time"),
  end_time: time("end_time"),

  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at"),
});

export type NewBooking = InferInsertModel<typeof bookings>;
