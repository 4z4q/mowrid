import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { userRoleEnum } from "../shared/enums/users.enum";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom().unique().notNull(),
  firstName: varchar("first_name", { length: 20 }).notNull(),
  lastName: varchar("last_name", { length: 20 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  phone: varchar("phone", { length: 15 }).unique(),
  password: varchar("password", { length: 255 }).notNull(),
  role: userRoleEnum("role").default("client"),
  created_at: timestamp("created_at").defaultNow(),
});
