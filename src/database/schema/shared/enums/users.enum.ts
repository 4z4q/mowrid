import { pgEnum } from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["client", "vendor", "admin"]);

export const statusEnum = pgEnum("status", ["pending", "approved", "rejected"]); // use this in dashboard
