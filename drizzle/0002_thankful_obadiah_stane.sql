ALTER TABLE "vendors" ALTER COLUMN "license_document_url" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "vendors" ALTER COLUMN "status" SET DEFAULT 'pending'::"public"."status";--> statement-breakpoint
ALTER TABLE "vendors" ALTER COLUMN "status" SET DATA TYPE "public"."status" USING "status"::"public"."status";--> statement-breakpoint
ALTER TABLE "vendors" ALTER COLUMN "status" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "vendors" ADD COLUMN "district" varchar(100) NOT NULL;--> statement-breakpoint
ALTER TABLE "vendors" ADD COLUMN "street_name" varchar(100) NOT NULL;--> statement-breakpoint
ALTER TABLE "vendors" ADD COLUMN "category_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "vendors" ADD COLUMN "updated_at" timestamp DEFAULT now();--> statement-breakpoint
ALTER TABLE "vendors" ADD CONSTRAINT "vendors_category_id_service_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."service_categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vendors" DROP COLUMN "is_approved";--> statement-breakpoint
ALTER TABLE "vendors" DROP COLUMN "phone_number";--> statement-breakpoint
ALTER TABLE "vendors" DROP COLUMN "service_type";