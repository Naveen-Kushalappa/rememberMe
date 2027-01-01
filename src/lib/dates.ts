const timeZone = 'Asia/Kolkata';
const DAY_MS = 24 * 60 * 60 * 1000;

const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone });
const time = new Intl.DateTimeFormat('en-IN', { timeStyle: 'short', timeZone });
const day = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone });

export function formatTime(date: Date) {
    return time.format(date);
}

export function dayLabel(date: Date, now: Date) {
    const key = dayKey.format(date);
    if (key === dayKey.format(now)) return 'Today';
    if (key === dayKey.format(new Date(now.getTime() + DAY_MS))) return 'Tomorrow';
    return day.format(date);
}