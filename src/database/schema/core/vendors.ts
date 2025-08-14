import { pgTable, uuid, varchar, timestamp, text } from "drizzle-orm/pg-core";
import { users } from "./users";
import { statusEnum } from "../shared/enums/users.enum";

export const vendors = pgTable("vendors", {
  id: uuid("id").primaryKey().defaultRandom().unique().notNull(),

  user_id: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),

  business_name: varchar("business_name", { length: 255 }).notNull(),
  description: text("description").notNull(),

  city: varchar("city", { length: 100 }).notNull(),
  district: varchar("district", { length: 100 }).notNull(),
  street_name: varchar("street_name", { length: 100 }).notNull(),

  national_id_image_url: varchar("national_id_image_url", {
    length: 255,
  }).notNull(),
  license_document_url: varchar("license_document_url", {
    length: 255,
  }),

  status: statusEnum("status").default("pending"),

  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow(),
});
