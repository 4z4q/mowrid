CREATE TYPE "public"."booking_type" AS ENUM('day', 'hour');--> statement-breakpoint
ALTER TABLE "services" ADD COLUMN "booking_type" "booking_type" DEFAULT 'day' NOT NULL;--> statement-breakpoint
ALTER TABLE "service_amenities" DROP COLUMN "icon";