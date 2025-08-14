import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  integer,
  boolean,
  text,
  decimal,
  date,
  time,
  primaryKey,
} from "drizzle-orm/pg-core";
import { vendors } from "../core/vendors";
import { statusEnum } from "../shared/enums/users.enum";
import { InferInsertModel } from "drizzle-orm";
import { bookingTypeEnum } from "../shared/enums/service.enums";

/**
 * List of service categories such as Hall, Photography, Decoration, etc.
 * Can be system-defined or custom by the vendor.
 */
export const serviceCategories = pgTable("service_categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  type: varchar("type", { length: 100 }).notNull(),
  is_custom: boolean("is_custom").default(false),
});

/**
 * Represents the main services offered by vendors.
 * Includes metadata such as price, location, rating, and status.
 * Linked to vendors and service categories.
 */
export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  vendor_id: uuid("vendor_id")
    .references(() => vendors.id, { onDelete: "cascade" })
    .notNull(),
  category_id: uuid("category_id")
    .references(() => serviceCategories.id, { onDelete: "cascade" })
    .notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  location: varchar("location", { length: 100 }).notNull(),
  address: text("address"),
  capacity: integer("capacity").default(1),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  booking_type: bookingTypeEnum("booking_type").default("day").notNull(),
  min_booking_hours: integer("min_booking_hours").default(1),
  rating_avg: decimal("rating_avg", { precision: 3, scale: 2 }).default("0.0"),
  review_count: integer("review_count").default(0),
  status: statusEnum("status").default("pending"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at"),
});

export type servicesInsert = InferInsertModel<typeof services>;

/**
 * Stores availability slots for a specific service on a specific date.
 * Indicates whether the service is available at given times.
 */
export const serviceAvailability = pgTable("service_availability", {
  id: uuid("id").primaryKey().defaultRandom(),

  service_id: uuid("service_id")
    .references(() => services.id, { onDelete: "cascade" })
    .notNull(),

  availability_type: varchar("availability_type", { length: 10 }) // "day" | "time"
    .default("day")
    .notNull(),

  // للحجوزات اليومية (مثلاً القاعات):
  start_date: date("start_date"),
  end_date: date("end_date"),

  // للحجوزات الزمنية (مثلاً التصوير):
  date: date("date"),
  start_time: time("start_time"),
  end_time: time("end_time"),

  is_available: boolean("is_available").default(true),
});

/**
 * Master table of all possible amenities that a service can offer.
 * Each amenity can be linked to one or more services.
 */
export const serviceAmenities = pgTable("service_amenities", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 100 }).notNull(),
});

/**
 * Many-to-many relationship between services and amenities.
 * Maps each service to its associated amenities.
 */
export const serviceAmenitiesToServices = pgTable(
  "service_amenities_to_services",
  {
    service_id: uuid("service_id")
      .references(() => services.id, { onDelete: "cascade" })
      .notNull(),
    amenity_id: uuid("amenity_id")
      .references(() => serviceAmenities.id, { onDelete: "cascade" })
      .notNull(),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.service_id, table.amenity_id] }),
  })
);

/**
 * Stores image URLs for each service.
 * Can designate a primary image and define order for gallery display.
 */
export const serviceImages = pgTable("service_images", {
  id: uuid("id").primaryKey().defaultRandom(),
  service_id: uuid("service_id")
    .references(() => services.id, { onDelete: "cascade" })
    .notNull(),
  url: varchar("url", { length: 512 }).notNull(),
  is_primary: boolean("is_primary").default(false),
  order: integer("order"),
});
