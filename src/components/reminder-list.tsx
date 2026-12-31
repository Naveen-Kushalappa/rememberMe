import {and, asc, eq, isNull} from 'drizzle-orm';
import {db} from '@/db';
import {reminders} from '@/db/schema';
import {completeReminder} from "@/app/action";

const formatter = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
});

export async function ReminderList({userId}: { userId: string }) {
    const items = await db
        .select()
        .from(reminders)
        .where(
            and(
                eq(reminders.userId, userId),
                eq(reminders.isActive, true),
                isNull(reminders.deletedAt),
            ),
        )
        .orderBy(asc(reminders.remindAt));

    if (items.length === 0) return <p>Nothing to remember yet.</p>;

    return (
        <ul>
            {items.map((item) => (
                    <li key={item.id}>
                        {item.description}: {formatter.format(item.remindAt)}
                        <form action={completeReminder.bind(null, item.id)}>
                            <button type="submit">Done</button>
                        </form>
                    </li>
                )
            )}
        </ul>
    );
}