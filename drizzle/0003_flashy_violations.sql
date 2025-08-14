ALTER TABLE "vendors" DROP CONSTRAINT "vendors_category_id_service_categories_id_fk";
--> statement-breakpoint
ALTER TABLE "vendors" DROP COLUMN "category_id";