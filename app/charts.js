// Hand-drawn SVG charts: a donut of spending by category and bars of
// income vs expense per month. No library, no network.
import { fmtRp, monthLabel } from './format.js';

function shortRp(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(2).replace('.', ',').replace(',00', '') + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return fmtRp(n);
}

export function donutChart(slices, size) {
  const total = slices.reduce((s, x) => s + x.value, 0);
  if (!total) return '<p class="note">Belum ada pengeluaran bulan ini.</p>';
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs = slices.map((s) => {
    const frac = s.value / total;
    const len = Math.max(frac * c - 2, 0.5);
    const el = '<circle cx="90" cy="90" r="' + r + '" fill="none" stroke="' + s.color +
      '" stroke-width="34" stroke-dasharray="' + len.toFixed(1) + ' ' + (c - len).toFixed(1) +
      '" stroke-dashoffset="' + (-offset).toFixed(1) + '" />' +
      '<title>' + s.name + ': ' + fmtRp(s.value) + '</title>';
    offset += frac * c;
    return el;
  }).join('');
  const legend = slices.map((s) =>
    '<span><i style="background:' + s.color + '"></i>' + s.name + ' ' +
    Math.round((s.value / total) * 100) + '%</span>').join('');
  return '<svg viewBox="0 0 180 180" width="' + (size || 180) + '" height="' + (size || 180) +
    '" role="img" aria-label="Pengeluaran per kategori">' + arcs +
    '<text x="90" y="86" text-anchor="middle" font-size="13" fill="#6b7568">Total</text>' +
    '<text x="90" y="104" text-anchor="middle" font-size="12" font-weight="bold" fill="#22301f">' +
    shortRp(total) + '</text></svg>' +
    '<p class="legend">' + legend + '</p>';
}

export function monthBars(months) {
  const max = Math.max(...months.map((m) => Math.max(m.income, m.expense)), 1);
  const w = 560;
  const h = 220;
  const base = 190;
  const bw = 26;
  const gap = 46;
  let bars = '';
  months.forEach((m, i) => {
    const x = 20 + i * (bw * 2 + gap);
    const ih = Math.round((m.income / max) * 150);
    const eh = Math.round((m.expense / max) * 150);
    bars += '<rect x="' + x + '" y="' + (base - ih) + '" width="' + bw + '" height="' + ih +
      '" fill="#1d7a4f"><title>' + monthLabel(m.key) + ' pemasukan ' + fmtRp(m.income) + '</title></rect>';
    bars += '<rect x="' + (x + bw + 4) + '" y="' + (base - eh) + '" width="' + bw + '" height="' + eh +
      '" fill="#c0392b"><title>' + monthLabel(m.key) + ' pengeluaran ' + fmtRp(m.expense) + '</title></rect>';
    bars += '<text x="' + (x + bw) + '" y="208" text-anchor="middle" font-size="11" fill="#6b7568">' +
      monthLabel(m.key).split(' ')[0].slice(0, 3) + '</text>';
  });
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Pemasukan dan pengeluaran 6 bulan terakhir">' +
    '<line x1="8" y1="' + base + '" x2="' + (w - 8) + '" y2="' + base + '" stroke="#e2ddd2" />' + bars +
    '</svg>' +
    '<p class="legend"><span><i style="background:#1d7a4f"></i>Pemasukan</span>' +
    '<span><i style="background:#c0392b"></i>Pengeluaran</span></p>';
}
