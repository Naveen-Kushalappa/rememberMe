import {and, asc, eq, isNull} from 'drizzle-orm';
import {db} from '@/db';
import {reminders} from '@/db/schema';
import {completeReminder} from "@/app/action";
import {dayLabel, formatTime} from "@/lib/dates";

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

    const now = new Date();
    const groups = new Map<string, typeof items>();

    for (const item of items) {
        const label = item.remindAt < now ? 'Overdue' : dayLabel(item.remindAt, now);
        const group = groups.get(label) ?? [];
        group.push(item);
        groups.set(label, group);
    }

    return (
        <div className="space-y-10">
            {[...groups].map(([label, group]) => (
                <section key={label}>
                    <h2 className="mb-3 text-xl font-bold">{label}</h2>
                    <ul>
                        {group.map((item) => (
                            <li key={item.id} className="flex items-center gap-3 py-1.5">
                                <form action={completeReminder.bind(null, item.id)}>
                                    <button
                                        type="submit"
                                        aria-label={`Mark "${item.description}" as done`}
                                        className="block size-7 cursor-pointer rounded-full border-2 border-string hover:bg-band"
                                    />
                                </form>
                                <p className="min-w-0 flex-1 text-lg wrap-anywhere">{item.description}</p>
                                <p className="text-soft">
                                    {label === 'Overdue' && `${dayLabel(item.remindAt, now)}, `}
                                    {formatTime(item.remindAt)}
                                </p>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </div>
    );
}