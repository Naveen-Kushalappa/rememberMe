import {
    pgTable,
    uuid,
    timestamp,
    integer,
    unique,
    index,
} from 'drizzle-orm/pg-core';
import { isNull } from 'drizzle-orm';

import {reminders} from './reminders';

export const reminderAlerts = pgTable('reminder_alerts', {
    id: uuid('id')
        .defaultRandom()
        .primaryKey(),

    reminderId: uuid('reminder_id').notNull()
        .references(() => reminders.id, {onDelete: "cascade", onUpdate: "no action"}),

    remindAt: timestamp('remind_at', {
        withTimezone: true
    }).notNull(),

    sentAt: timestamp('sent_at', {
        withTimezone: true
    }),

    attempts: integer('attempts').default(0).notNull(),

    createdAt: timestamp('created_at', {
        withTimezone: true,
    })
        .defaultNow()
        .notNull(),

    updatedAt: timestamp('updated_at', {
        withTimezone: true,
    })
        .defaultNow()
        .notNull()
        .$onUpdate(() => new Date()),

}, (table) => [
    unique('reminder_id_alert_at_unique').on(table.reminderId, table.remindAt),
    index('reminder_alerts_unsent_remind_at_idx')
        .on(table.remindAt)
        .where(isNull(table.sentAt)),
]);

export type ReminderAlert = typeof reminderAlerts.$inferSelect;
export type NewReminderAlert = typeof reminderAlerts.$inferInsert;


