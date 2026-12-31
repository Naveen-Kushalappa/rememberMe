import {
    pgTable,
    uuid,
    timestamp,
    text,
    index,
} from 'drizzle-orm/pg-core';

export const verifications = pgTable('verifications', {
    id: uuid('id')
        .defaultRandom()
        .primaryKey(),

    identifier: text('identifier').notNull(),

    value: text('value').notNull(),

    expiresAt: timestamp('expires_at', {
        withTimezone: true,
    }).notNull(),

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
    index('verifications_identifier_idx').on(table.identifier),
]);

export type Verification = typeof verifications.$inferSelect;
export type NewVerification = typeof verifications.$inferInsert;
