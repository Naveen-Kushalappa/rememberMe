import {
    pgTable,
    uuid,
    varchar,
    timestamp, boolean, text
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: uuid('id')
        .defaultRandom()
        .primaryKey(),

    name: varchar('name', { length: 255 })
        .notNull(),

    emailVerified: boolean('email_verified').default(false)
        .notNull(),

    image: text('image'),
    
    email: varchar('email', { length: 255 })
        .notNull()
        .unique(),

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