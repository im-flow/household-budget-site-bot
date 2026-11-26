// Formatting helpers: rupiah, dates and month labels in Indonesian.
export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const rp = new Intl.NumberFormat('id-ID');

export function fmtRp(n) {
  const v = Math.round(Number(n) || 0);
  return 'Rp ' + rp.format(v);
}

export function fmtSigned(n) {
  return (Number(n) < 0 ? '−' : '+') + fmtRp(Math.abs(n));
}

export function monthKey(year, month) {
  return year + '-' + String(month).padStart(2, '0');
}

export function monthLabel(key) {
  const [y, m] = key.split('-').map(Number);
  return MONTHS[m - 1] + ' ' + y;
}

export function dateLabel(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' ' + MONTHS[m - 1] + ' ' + y;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
