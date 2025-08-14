import { db } from "@/database/drizzle";
import { count } from "drizzle-orm";
import { services } from "@/database/schema/services/services";
import { vendors } from "@/database/schema/core/vendors";

export async function getServicesCount() {
  const result = await db.select({ count: count() }).from(services);
  return result[0]?.count ?? 0;
}

export async function getVendorsCount() {
  const result = await db.select({ count: count() }).from(vendors);
  return result[0]?.count ?? 0;
}
