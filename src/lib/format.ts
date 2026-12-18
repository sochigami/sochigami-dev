/** All dates and times on the site are shown in India time. */
export const TIME_ZONE = 'Asia/Kolkata';

const dateFmt = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: TIME_ZONE,
});
const timeFmt = new Intl.DateTimeFormat('en-IN', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: TIME_ZONE,
});
const weekdayFmt = new Intl.DateTimeFormat('en-IN', { weekday: 'short', timeZone: TIME_ZONE });

/** 24 Jan 2027 (house style: DD MMM YYYY) */
export function formatDate(d: Date): string {
  const parts = Object.fromEntries(dateFmt.formatToParts(d).map((p) => [p.type, p.value]));
  return `${parts.day} ${parts.month} ${parts.year}`;
}

/** 10:30 am */
export function formatTime(d: Date): string {
  return timeFmt.format(d).toLowerCase();
}

/** Sat, 24 Jan 2027 · 10:30 am – 11:30 am */
export function formatEventWhen(start: Date, end: Date): string {
  const sameDay = formatDate(start) === formatDate(end);
  const startText = `${weekdayFmt.format(start)}, ${formatDate(start)} · ${formatTime(start)}`;
  return sameDay
    ? `${startText} – ${formatTime(end)}`
    : `${startText} – ${weekdayFmt.format(end)}, ${formatDate(end)} · ${formatTime(end)}`;
}

/** ₹1,500 · Free */
export function formatINR(rupees: number): string {
  return rupees === 0 ? 'Free' : `₹${rupees.toLocaleString('en-IN')}`;
}
