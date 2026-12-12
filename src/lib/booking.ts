// Reservation rules, validation and the WhatsApp message. Pure functions so the tests can call them.
import { contact, reservation, tasting } from '../data/site';
import { clock } from './format';
import { weekdayOf } from './hours';

export interface Booking {
  date: string; service: 'Lunch' | 'Dinner'; time: string; guests: number;
  occasion: string; name: string; phone: string; dietary: string; tasting: boolean;
}
export type BookingErrors = Partial<Record<keyof Booking, string>>;

export function validateBooking(b: Booking, today: string): BookingErrors {
  const e: BookingErrors = {};
  if (!b.date) e.date = 'Choose a date.';
  else if (b.date < today) e.date = 'Choose today or a later date.';

  if (!(b.service in reservation.times)) e.service = 'Choose lunch or dinner.';
  else if (!reservation.times[b.service].includes(b.time)) e.time = 'Choose a time.';

  if (!Number.isInteger(b.guests) || b.guests < 1 || b.guests > reservation.maxGuests)
    e.guests = `Choose 1 to ${reservation.maxGuests} guests.`;

  if (b.tasting) {
    if (b.service !== 'Dinner') e.tasting = 'The tasting menu is served at dinner.';
    else if (!b.date || !tasting.days.includes(weekdayOf(b.date))) e.tasting = `The tasting menu is ${tasting.daysLabel}.`;
  }

  if (!b.name.trim()) e.name = 'Enter your name.';
  else if (b.name.length > 80) e.name = 'Keep the name under 80 characters.';

  const phone = b.phone.replace(/[\s()-]/g, '');
  if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) e.phone = 'Enter a 10-digit Indian mobile number.';

  if (b.dietary.length > 300) e.dietary = 'Keep dietary notes under 300 characters.';
  return e;
}

// "2026-12-14" -> "Mon, 14 Dec 2026" (date-only, no timezone shift)
// Fixed arrays, not Intl, so the label is identical in every browser and locale.
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function dateLabel(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${DAY[weekdayOf(iso)]} ${d} ${MONTH[m - 1]} ${y}`;
}

export function bookingMessage(b: Booking): string {
  return [
    'Table request via the Maison Spice website',
    `Date: ${dateLabel(b.date)}`,
    `Time: ${clock(b.time)} (${b.service})`,
    `Guests: ${b.guests}`,
    `Occasion: ${b.occasion}`,
    `Tasting menu: ${b.tasting ? 'yes' : 'no'}`,
    `Name: ${b.name.trim()}`,
    `Phone: ${b.phone.trim()}`,
    b.dietary.trim() ? `Dietary notes: ${b.dietary.trim()}` : '',
  ].filter(Boolean).join('\n');
}

export const whatsappLink = (text: string): string =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
