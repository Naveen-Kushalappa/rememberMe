CREATE TABLE "reminder_alerts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reminder_id" uuid NOT NULL,
	"remind_at" timestamp with time zone NOT NULL,
	"sent_at" timestamp with time zone,
	"attempts" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "reminder_id_alert_at_unique" UNIQUE("reminder_id","remind_at")
);
--> statement-breakpoint
ALTER TABLE "reminder_alerts" ADD CONSTRAINT "reminder_alerts_reminder_id_reminders_id_fk" FOREIGN KEY ("reminder_id") REFERENCES "public"."reminders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "reminder_alerts_unsent_remind_at_idx" ON "reminder_alerts" USING btree ("remind_at") WHERE "reminder_alerts"."sent_at" is null;