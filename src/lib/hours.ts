// Open/closed logic. Always computed in the restaurant's timezone (Asia/Kolkata), never the visitor's.
import { hours } from '../data/site';
import { clock } from './format';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export interface KolkataNow { dow: number; minutes: number; date: string; } // date: YYYY-MM-DD

export function kolkataNow(now: Date = new Date()): KolkataNow {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: hours.timezone, year: 'numeric', month: '2-digit', day: '2-digit',
      weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(now).map((x) => [x.type, x.value]),
  );
  return {
    dow: DAYS.indexOf(p.weekday),
    minutes: Number(p.hour) * 60 + Number(p.minute),
    date: `${p.year}-${p.month}-${p.day}`,
  };
}

const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

export function openStatus(now: KolkataNow = kolkataNow()): { open: boolean; label: string } {
  if (hours.closedDays.includes(now.dow)) return { open: false, label: 'Closed today' };
  const live = hours.services.find((s) => now.minutes >= toMin(s.open) && now.minutes < toMin(s.close));
  if (live) return { open: true, label: `Open now · until ${clock(live.close)}` };
  const next = hours.services.find((s) => toMin(s.open) > now.minutes);
  return next
    ? { open: false, label: `Opens at ${clock(next.open)}` }
    : { open: false, label: `Opens tomorrow at ${clock(hours.services[0].open)}` };
}

// Weekday of a YYYY-MM-DD date string, independent of the visitor's timezone.
export function weekdayOf(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
