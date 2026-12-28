import {
    pgTable,
    uuid,
    varchar,
    timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: uuid('id')
        .defaultRandom()
        .primaryKey(),

    firstName: varchar('first_name', { length: 255 })
        .notNull(),

    lastName: varchar('last_name', { length: 255 }),

    email: varchar('email', { length: 255 })
        .notNull()
        .unique(),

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

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;