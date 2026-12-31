'use server';

import {auth} from "@/lib/auth";
import {headers} from "next/headers";
import {db} from "@/db";
import {and, eq} from 'drizzle-orm';
import {reminders, reminderAlerts} from "@/db/schema";
import {revalidatePath} from "next/cache";

export async function completeReminder(id: string) {

    const session = await auth.api.getSession({headers: await headers()});
    if (!session) {
        throw new Error("Session not found");
    }

    await db.update(reminders)
        .set({isActive: false})
        .where(
            and(
                eq(reminders.userId, session.user.id),
                eq(reminders.id, id),
            )
        );

    return revalidatePath('/')

}

export async function addReminder(formData: FormData) {
    const session = await auth.api.getSession({headers: await headers()});
    if (!session) {
        throw new Error("Not signed in");
    }
    // 2. Read description and remindAt. Reject them if empty or invalid.
    const description = String(formData.get('description') ?? '').trim();

    if (!description || description.length > 255) {
        throw new Error("Description is too long");
    }

    const remindAtText = String(formData.get('remindAt') ?? '');
    const remindAt = new Date(remindAtText);

    if (!remindAtText.endsWith('Z') || Number.isNaN(remindAt.getTime())) {
        throw new Error('Invalid reminder time');
    }
    if (remindAt.getTime() <= Date.now()) {
        throw new Error('Reminder time must be in the future');
    }

    // 3. Insert the reminder AND its alert, so both are saved or neither is.
    // 4. Tell Next.js to show the page again with the new reminder.
    await db.transaction(async (tx) => {
        const [reminder] = await tx
            .insert(reminders)
            .values({description: description, remindAt: remindAt, userId: session.user.id})
            .returning({id: reminders.id});

        const [reminderAlert] = await tx
            .insert(reminderAlerts)
            .values({reminderId: reminder.id, remindAt: remindAt})
            .returning({id: reminderAlerts.id});
        console.log('reminderAlert', reminderAlert);
    });

    return revalidatePath('/')

}

