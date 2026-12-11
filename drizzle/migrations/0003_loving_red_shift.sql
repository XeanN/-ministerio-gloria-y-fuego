ALTER TABLE "members" ADD COLUMN "active" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "prayer_requests" ADD COLUMN "archived_at" timestamp with time zone;