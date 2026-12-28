import {
    pgTable,
    uuid,
    varchar,
    timestamp,
    boolean,
} from 'drizzle-orm/pg-core';

import {users} from './users';

export const reminders = pgTable('reminders', {
    id: uuid('id')
        .defaultRandom()
        .primaryKey(),

    description: varchar('description', {length: 255}).notNull(),

    isActive: boolean('is_active').default(true).notNull(),

    userId: uuid('user_id').notNull()
        .references(() => users.id, {onDelete: "cascade", onUpdate: "no action"}),

    remindAt: timestamp('remind_at', {
        withTimezone: true,
    })
        .notNull(),

    deletedAt: timestamp('deleted_at', {
        withTimezone: true,
    }),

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
});

export type Reminder = typeof reminders.$inferSelect;
export type NewReminder = typeof reminders.$inferInsert;