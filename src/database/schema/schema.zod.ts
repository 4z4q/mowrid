import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { vendors } from "./core/vendors";
import { z } from "zod";

/**
 * Vendor schema based on the selected fields from the `vendors` table.
 * Used to validate data returned from the database.
 */
export const VendorSchema = createSelectSchema(vendors);

/**
 * CreateVendor schema based on insertable fields from the `vendors` table.
 * Used to validate data when creating a new vendor record.
 */
export const CreateVendorSchema = createInsertSchema(vendors);

/**
 * Type for a full vendor record selected from the database.
 */
export type Vendor = z.infer<typeof VendorSchema>;

/**
 * Type for vendor data required when creating a new vendor.
 */
export type CreateVendor = z.infer<typeof CreateVendorSchema>;

/**
 * Schema used to validate the vendor profile fields for update or creation.
 *
 * Only includes the fields required in a vendor's public profile or registration:
 * - business_name
 * - description
 * - phone_number
 * - city
 * - national_id_image_url
 * - license_document_url
 */
export const vendorProfileSchema = CreateVendorSchema.pick({
  business_name: true,
  description: true,
  phone_number: true,
  city: true,
  national_id_image_url: true,
  license_document_url: true,
});
