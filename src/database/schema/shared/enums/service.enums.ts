import { pgEnum } from "drizzle-orm/pg-core";

export const paymentMethodEnum = pgEnum("payment_method", ["card", "cash"]);

export const bookingTypeEnum = pgEnum("booking_type", ["day", "hour"]);
