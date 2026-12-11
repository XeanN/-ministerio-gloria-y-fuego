CREATE TABLE "members" (
	"id" text PRIMARY KEY NOT NULL,
	"full_name" text NOT NULL,
	"phone" text,
	"email" text,
	"district" text,
	"birth_date" date,
	"spiritual_stage" text DEFAULT 'primera_visita' NOT NULL,
	"baptized" boolean DEFAULT false NOT NULL,
	"ministry_group" text DEFAULT 'General' NOT NULL,
	"family_notes" text,
	"pastoral_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "members_stage_idx" ON "members" USING btree ("spiritual_stage");--> statement-breakpoint
CREATE INDEX "members_phone_idx" ON "members" USING btree ("phone");