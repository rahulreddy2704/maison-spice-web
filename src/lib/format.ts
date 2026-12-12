// Display helpers. Indian rupee grouping and 12-hour clock labels ("7 PM", "3:30 PM").

export const inr = (n: number): string => `₹${new Intl.NumberFormat('en-IN').format(n)}`;

// "19:00" -> "7 PM", "15:30" -> "3:30 PM"
export function clock(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const suffix = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}
