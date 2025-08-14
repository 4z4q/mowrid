import {
  pgTable,
  uuid,
  varchar,
  text,
  decimal,
  date,
  boolean,
} from "drizzle-orm/pg-core";
import { services } from "../services/services";
import { InferSelectModel } from "drizzle-orm";

/**
 * Represents promotional offers tied to specific services.
 * Can be featured, primary, with optional promo codes.
 */
export const offers = pgTable("offers", {
  id: uuid("id").primaryKey().defaultRandom(),

  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),

  originalPrice: decimal("original_price", { precision: 10, scale: 2 }).notNull(),
  discountedPrice: decimal("discounted_price", { precision: 10, scale: 2 }).notNull(),

  image: varchar("image", { length: 500 }).notNull(),
  expirationDate: date("expiration_date").notNull(),

  serviceId: uuid("service_id")
    .references(() => services.id, { onDelete: "cascade" })
    .notNull(),

  category: varchar("category", { length: 100 }).notNull(),

  featured: boolean("featured").default(false).notNull(),
  code: varchar("code", { length: 50 }),
  isPrimary: boolean("is_primary").default(false).notNull(),
});

export type offerSelectType = InferSelectModel<typeof offers>;