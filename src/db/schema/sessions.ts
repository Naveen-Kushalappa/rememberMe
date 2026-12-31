import {
    pgTable,
    uuid,
    timestamp,
    text,
    index,
} from 'drizzle-orm/pg-core';

import {users} from './users';

export const sessions = pgTable('sessions', {
    id: uuid('id')
        .defaultRandom()
        .primaryKey(),

    userId: uuid('user_id').notNull()
        .references(() => users.id, {onDelete: "cascade", onUpdate: "no action"}),

    token: text('token')
        .notNull()
        .unique(),

    expiresAt: timestamp('expires_at', {
        withTimezone: true,
    }).notNull(),

    ipAddress: text('ip_address'),

    userAgent: text('user_agent'),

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
    index('sessions_user_id_idx').on(table.userId),
]);

export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;
