import {
    pgTable,
    uuid,
    timestamp,
    varchar, text,
    unique,
} from 'drizzle-orm/pg-core';

import {users} from './users';

export const accounts = pgTable('account', {
    id: uuid('id')
        .defaultRandom()
        .primaryKey(),

    userId: uuid('user_id').notNull()
        .references(() => users.id, {onDelete: "cascade", onUpdate: "no action"}),

    accountId: varchar('account_id').notNull(),

    providerId: varchar('provider_id', {length: 255}).notNull(),

    accessToken: text('access_token'),

    refreshToken: text('refresh_token'),

    accessTokenExpiresAt: timestamp('access_token_expires_at', {
        withTimezone: true,
    }),

    refreshTokenExpiresAt: timestamp('refresh_token_expires_at', {
        withTimezone: true,
    }),

    scope: text('scope'),

    idToken: text('id_token'),

    password: text('password'),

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
    unique('accounts_provider_id_account_id_unique').on(table.providerId, table.accountId),
]);

export type Account = typeof accounts.$inferSelect;
export type NewAccount = typeof accounts.$inferInsert;
