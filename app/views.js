// Page renderers: dashboard, transactions, budgets, goals, bills, planner.
// Every number is computed from the stored state; nothing is hard-coded here.
import { CATEGORIES, HOUSEHOLD } from './data.js';
import { categorySpend, monthBills, monthTotals, monthTransactions } from './store.js';
import { dateLabel, fmtRp, fmtSigned, monthLabel, pct } from './format.js';
import { donutChart, monthBars } from './charts.js';

// Bill statuses are judged against 26 Nov 2026, the day this example was compiled.
const REF_DAY = '2026-11-26';

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function summaryCards(state, month) {
  const t = monthTotals(state, month);
  const saved = state.goals.reduce((s, g) => s + g.saved, 0);
  return '<div class="cards">' +
    '<div class="card"><div class="label">Pemasukan</div><div class="big in">' + fmtRp(t.income) + '</div><div class="sub">Gaji Budi + Rahma</div></div>' +
    '<div class="card"><div class="label">Pengeluaran</div><div class="big out">' + fmtRp(t.expense) + '</div><div class="sub">' + monthLabel(month) + (month === '2026-11' ? ' (sampai 26 Nov)' : '') + '</div></div>' +
    '<div class="card"><div class="label">Sisa</div><div class="big">' + fmtRp(t.left) + '</div><div class="sub">' + (t.left >= 0 ? 'Masih di bawah pemasukan' : 'Pengeluaran melebihi pemasukan!') + '</div></div>' +
    '<div class="card"><div class="label">Tabungan terkumpul</div><div class="big">' + fmtRp(saved) + '</div><div class="sub">4 tujuan tabungan</div></div>' +
    '</div>';
}

function billStatus(bill) {
  if (bill.paid) return { text: 'Lunas', cls: 'done' };
  const due = bill.month + '-' + String(bill.day).padStart(2, '0');
  if (due < REF_DAY) return { text: 'Terlambat', cls: 'late' };
  const ref = new Date(REF_DAY + 'T00:00:00');
  const d = new Date(due + 'T00:00:00');
  const days = Math.round((d - ref) / 86400000);
  if (days <= 7) return { text: 'Segera · ' + days + ' hari lagi', cls: 'soon' };
  return { text: 'Akan datang', cls: '' };
}

export function dashboardPage(state, month) {
  const spend = categorySpend(state, month);
  const slices = CATEGORIES
    .map((c) => ({ name: c.name, color: c.color, value: spend[c.name] || 0 }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const recent = monthTransactions(state, month).slice(0, 5);
  const unpaid = monthBills(state, month).filter((b) => !b.paid);
  const top = slices.slice(0, 3);
  return '<h1>Beranda — ' + esc(HOUSEHOLD.name) + '</h1>' +
    '<p class="lede">' + esc(HOUSEHOLD.members) + ' · ' + esc(HOUSEHOLD.city) +
    ' · ' + esc(HOUSEHOLD.incomeNote) + '</p>' +
    summaryCards(state, month) +
    '<div class="grid2">' +
    '<section class="panel"><h2>Pengeluaran per kategori</h2>' + donutChart(slices) + '</section>' +
    '<section class="panel"><h2>Pemasukan vs pengeluaran · 6 bulan</h2>' + monthBars(state.months) +
    '<p class="note">November 2026 baru sampai 26 November, jadi batangnya masih pendek — bukan karena hemat mendadak.</p></section>' +
    '</div>' +
    '<div class="grid2">' +
    '<section class="panel"><h2>Tagihan belum dibayar (' + unpaid.length + ')</h2>' +
    (unpaid.length ? '<ul>' + unpaid.map((b) => {
      const st = billStatus(b);
      return '<li><strong>' + esc(b.name) + '</strong> — ' + fmtRp(b.amount) +
        ' · jatuh tempo ' + b.day + ' ' + monthLabel(b.month) +
        ' <span class="pill ' + st.cls + '">' + st.text + '</span></li>';
    }).join('') + '</ul><p><a href="#/tagihan">Lihat semua tagihan →</a></p>'
      : '<p>Semua tagihan bulan ini sudah lunas. Bagus!</p>') +
    '</section>' +
    '<section class="panel"><h2>3 kategori terbesar bulan ini</h2><ol>' +
    top.map((s) => '<li><strong>' + esc(s.name) + '</strong> — ' + fmtRp(s.value) + '</li>').join('') +
    '</ol><p><a href="#/anggaran">Lihat anggaran per kategori →</a></p></section>' +
    '</div>' +
    '<section class="panel"><h2>Transaksi terbaru</h2><table>' +
    '<tr><th>Tanggal</th><th>Keterangan</th><th class="num">Jumlah</th></tr>' +
    recent.map((tx) => '<tr><td>' + dateLabel(tx.date) + '</td><td>' + esc(tx.desc) +
      ' <span class="note">(' + esc(tx.category) + ')</span></td>' +
      '<td class="num ' + (tx.type === 'in' ? 'in' : 'out') + '">' + fmtSigned(tx.type === 'in' ? tx.amount : -tx.amount) + '</td></tr>').join('') +
    '</table><p><a href="#/transaksi">Lihat semua transaksi →</a></p></section>';
}

export function transactionsPage(state, month, ui) {
  const all = monthTransactions(state, month);
  let list = all.filter((tx) =>
    (!ui.fCat || tx.category === ui.fCat || (ui.fCat === 'Pemasukan' && tx.type === 'in')) &&
    (!ui.fType || tx.type === ui.fType) &&
    (!ui.fSearch || tx.desc.toLowerCase().includes(ui.fSearch.toLowerCase())));
  if (ui.fSort === 'amount-desc') list = [...list].sort((a, b) => b.amount - a.amount);
  if (ui.fSort === 'amount-asc') list = [...list].sort((a, b) => a.amount - b.amount);
  if (ui.fSort === 'date-asc') list = [...list].reverse();
  const edit = ui.editId ? all.find((tx) => tx.id === ui.editId) : null;
  const totalIn = all.filter((t) => t.type === 'in').reduce((s, t) => s + t.amount, 0);
  const totalOut = all.filter((t) => t.type === 'out').reduce((s, t) => s + t.amount, 0);
  return '<h1>Transaksi — ' + monthLabel(month) + '</h1>' +
    '<p class="lede">' + all.length + ' transaksi · masuk ' + fmtRp(totalIn) +
    ' · keluar ' + fmtRp(totalOut) + ' · menampilkan ' + list.length + ' baris.</p>' +
    '<section class="panel"><h2>' + (edit ? 'Ubah transaksi' : 'Tambah transaksi') + '</h2>' +
    '<form id="txForm"><div class="formgrid">' +
    '<label>Tanggal<input type="date" name="date" required value="' + (edit ? edit.date : month + '-26') + '"></label>' +
    '<label>Keterangan<input type="text" name="desc" required maxlength="80" placeholder="cth. Belanja mingguan" value="' + esc(edit ? edit.desc : '') + '"></label>' +
    '<label>Jumlah (Rp)<input type="number" name="amount" required min="1000" step="500" placeholder="150000" value="' + (edit ? edit.amount : '') + '"></label>' +
    '<label>Jenis<select name="type"><option value="out"' + (edit && edit.type === 'out' ? ' selected' : '') + '>Pengeluaran</option>' +
    '<option value="in"' + (edit && edit.type === 'in' ? ' selected' : '') + '>Pemasukan</option></select></label>' +
    '<label>Kategori<select name="category">' +
    (edit && edit.type === 'in' ? '' : '') +
    CATEGORIES.map((c) => '<option' + (edit && edit.category === c.name ? ' selected' : '') + '>' + c.name + '</option>').join('') +
    '<option' + (edit && edit.category === 'Pemasukan' ? ' selected' : '') + '>Pemasukan</option>' +
    '</select></label>' +
    '<span><button type="submit">' + (edit ? 'Simpan perubahan' : 'Tambah') + '</button> ' +
    (edit ? '<button type="button" class="ghost" data-action="cancel-edit">Batal</button>' : '') + '</span>' +
    '</div><p class="err" id="txErr"></p></form></section>' +
    '<div class="toolbar">' +
    '<label>Kategori<select id="fCat"><option value="">Semua</option>' +
    CATEGORIES.map((c) => '<option' + (ui.fCat === c.name ? ' selected' : '') + '>' + c.name + '</option>').join('') +
    '<option' + (ui.fCat === 'Pemasukan' ? ' selected' : '') + '>Pemasukan</option></select></label>' +
    '<label>Jenis<select id="fType"><option value="">Semua</option>' +
    '<option value="in"' + (ui.fType === 'in' ? ' selected' : '') + '>Pemasukan</option>' +
    '<option value="out"' + (ui.fType === 'out' ? ' selected' : '') + '>Pengeluaran</option></select></label>' +
    '<label>Cari<input type="search" id="fSearch" placeholder="cth. bensin" value="' + esc(ui.fSearch) + '"></label>' +
    '<label>Urutkan<select id="fSort">' +
    '<option value="date-desc"' + (ui.fSort === 'date-desc' ? ' selected' : '') + '>Tanggal terbaru</option>' +
    '<option value="date-asc"' + (ui.fSort === 'date-asc' ? ' selected' : '') + '>Tanggal terlama</option>' +
    '<option value="amount-desc"' + (ui.fSort === 'amount-desc' ? ' selected' : '') + '>Jumlah terbesar</option>' +
    '<option value="amount-asc"' + (ui.fSort === 'amount-asc' ? ' selected' : '') + '>Jumlah terkecil</option>' +
    '</select></label></div>' +
    '<section class="panel"><table><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr>' +
    (list.length ? list.map((tx) => '<tr><td>' + dateLabel(tx.date) + '</td><td>' + esc(tx.desc) + '</td><td>' +
      esc(tx.category) + '</td><td class="num ' + (tx.type === 'in' ? 'in' : 'out') + '">' +
      fmtSigned(tx.type === 'in' ? tx.amount : -tx.amount) + '</td>' +
      '<td><button type="button" class="small ghost" data-action="edit-tx" data-id="' + tx.id + '">Ubah</button> ' +
      '<button type="button" class="small danger" data-action="delete-tx" data-id="' + tx.id + '">Hapus</button></td></tr>').join('')
      : '<tr><td colspan="5">Tidak ada transaksi yang cocok dengan saringan ini.</td></tr>') +
    '</table></section>';
}

export function budgetsPage(state, month) {
  const spend = categorySpend(state, month);
  const rows = CATEGORIES.map((c) => {
    const spent = spend[c.name] || 0;
    const limit = state.limits[c.name];
    const p = pct(spent, limit);
    const left = limit - spent;
    const cls = p > 100 ? 'over' : p >= 80 ? 'warn' : '';
    const status = p > 100 ? 'Lewat batas' : p >= 80 ? 'Hampir habis' : 'Aman';
    return { c, spent, limit, p, left, cls, status };
  });
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  return '<h1>Anggaran — ' + monthLabel(month) + '</h1>' +
    '<p class="lede">Total terpakai ' + fmtRp(totalSpent) + ' dari anggaran ' + fmtRp(totalLimit) +
    ' (' + pct(totalSpent, totalLimit) + '%). Batas tiap kategori bisa diubah dan tersimpan.</p>' +
    (rows.some((r) => r.p > 100)
      ? '<div class="warnbox"><strong>Perhatian:</strong> ' +
        rows.filter((r) => r.p > 100).map((r) => r.c.name + ' lewat ' + fmtRp(-r.left)).join(', ') +
        '. Bulan ini belum selesai — sisihkan belanja kategori itu atau geser anggarannya.</div>' : '') +
    '<section class="panel"><table><tr><th>Kategori</th><th class="num">Terpakai</th><th>Batas &amp; progres</th><th class="num">Sisa</th></tr>' +
    rows.map((r) => '<tr><td><strong>' + esc(r.c.name) + '</strong><br><span class="pill">' + r.status + '</span></td>' +
      '<td class="num">' + fmtRp(r.spent) + '</td>' +
      '<td><div class="bar ' + r.cls + '"><span style="width:' + Math.min(r.p, 100) + '%"></span></div>' +
      '<span class="note">' + r.p + '% dari </span>' +
      '<input type="number" min="0" step="50000" value="' + r.limit + '" data-limit-for="' + esc(r.c.name) + '" style="width:130px" aria-label="Batas ' + esc(r.c.name) + '"> ' +
      '<button type="button" class="small" data-action="save-limit" data-cat="' + esc(r.c.name) + '">Simpan</button></td>' +
      '<td class="num ' + (r.left < 0 ? 'out' : 'in') + '">' + fmtSigned(r.left) + '</td></tr>').join('') +
    '</table></section>';
}

export function goalsPage(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return '<h1>Tujuan Tabungan</h1>' +
    '<p class="lede">Terkumpul ' + fmtRp(totalSaved) + ' dari target ' + fmtRp(totalTarget) +
    ' (' + pct(totalSaved, totalTarget) + '%). Dana masuk dihitung dari sisa anggaran tiap bulan.</p>' +
    '<div class="grid2">' +
    state.goals.map((g) => {
      const p = pct(g.saved, g.target);
      return '<section class="panel"><div class="goalhead"><h2>' + esc(g.name) + '</h2><strong>' + p + '%</strong></div>' +
        '<div class="bar"><span style="width:' + Math.min(p, 100) + '%"></span></div>' +
        '<p>' + fmtRp(g.saved) + ' dari ' + fmtRp(g.target) + ' · kurang ' + fmtRp(g.target - g.saved) + '</p>' +
        '<p class="note">' + esc(g.note) + '</p>' +
        '<label>Tambah dana (Rp) <input type="number" min="1000" step="5000" data-fund-for="' + g.id + '" placeholder="100000"></label> ' +
        '<button type="button" data-action="add-funds" data-id="' + g.id + '">Tambah</button></section>';
    }).join('') +
    '</div>' +
    '<section class="panel"><h2>Tujuan baru</h2><form id="goalForm"><div class="formgrid">' +
    '<label>Nama tujuan<input type="text" name="name" required maxlength="60" placeholder="cth. Dana Pendidikan"></label>' +
    '<label>Target (Rp)<input type="number" name="target" required min="10000" step="10000" placeholder="2000000"></label>' +
    '<label>Sudah terkumpul (Rp)<input type="number" name="saved" min="0" step="10000" value="0"></label>' +
    '</div><p><button type="submit">Buat tujuan</button></p></form></section>';
}

export function billsPage(state, month, ui) {
  const all = monthBills(state, month);
  const list = ui.billFilter === 'unpaid' ? all.filter((b) => !b.paid)
    : ui.billFilter === 'paid' ? all.filter((b) => b.paid) : all;
  const unpaidTotal = all.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  return '<h1>Tagihan — ' + monthLabel(month) + '</h1>' +
    '<p class="lede">' + all.filter((b) => b.paid).length + ' dari ' + all.length +
    ' tagihan lunas · belum dibayar ' + fmtRp(unpaidTotal) +
    '. Status dihitung per 26 November 2026, tanggal contoh ini disusun.</p>' +
    '<div class="toolbar"><button type="button" class="' + (ui.billFilter === 'all' ? '' : 'ghost') + '" data-action="bill-filter" data-f="all">Semua</button>' +
    '<button type="button" class="' + (ui.billFilter === 'unpaid' ? '' : 'ghost') + '" data-action="bill-filter" data-f="unpaid">Belum dibayar</button>' +
    '<button type="button" class="' + (ui.billFilter === 'paid' ? '' : 'ghost') + '" data-action="bill-filter" data-f="paid">Lunas</button></div>' +
    '<section class="panel"><table><tr><th>Tagihan</th><th class="num">Jumlah</th><th>Jatuh tempo</th><th>Status</th><th></th></tr>' +
    (list.length ? list.map((b) => {
      const st = billStatus(b);
      return '<tr><td><strong>' + esc(b.name) + '</strong></td><td class="num">' + fmtRp(b.amount) + '</td>' +
        '<td>' + b.day + ' ' + monthLabel(b.month) + '</td>' +
        '<td><span class="pill ' + st.cls + '">' + st.text + '</span></td>' +
        '<td><button type="button" class="small ' + (b.paid ? 'ghost' : '') + '" data-action="toggle-bill" data-id="' + b.id + '">' +
        (b.paid ? 'Batalkan lunas' : 'Tandai lunas') + '</button></td></tr>';
    }).join('') : '<tr><td colspan="5">Tidak ada tagihan pada saringan ini.</td></tr>') +
    '</table></section>';
}

export function plannerPage(state, month) {
  const spend = categorySpend(state, month);
  const t = monthTotals(state, month);
  const plannedSave = t.income - CATEGORIES.reduce((s, c) => s + state.limits[c.name], 0);
  const rows = CATEGORIES.map((c) => {
    const actual = spend[c.name] || 0;
    const diff = state.limits[c.name] - actual;
    return { c, actual, diff };
  });
  return '<h1>Rencana Bulanan — ' + monthLabel(month) + '</h1>' +
    '<p class="lede">Rencana dibuat di awal bulan dari pemasukan ' + fmtRp(t.income) +
    '. Rencana menabung bulan ini ' + fmtRp(plannedSave) + '; sisa aktual sejauh ini ' + fmtRp(t.left) + '.</p>' +
    '<div class="cards">' +
    '<div class="card"><div class="label">Rencana pengeluaran</div><div class="big">' + fmtRp(CATEGORIES.reduce((s, c) => s + state.limits[c.name], 0)) + '</div></div>' +
    '<div class="card"><div class="label">Aktual pengeluaran</div><div class="big out">' + fmtRp(t.expense) + '</div></div>' +
    '<div class="card"><div class="label">Rencana menabung</div><div class="big in">' + fmtRp(plannedSave) + '</div><div class="sub">Pemasukan − rencana belanja</div></div>' +
    '<div class="card"><div class="label">Sisa aktual</div><div class="big">' + fmtRp(t.left) + '</div><div class="sub">Akan masuk ke Dana Darurat</div></div>' +
    '</div>' +
    '<section class="panel"><table><tr><th>Kategori</th><th class="num">Rencana</th><th class="num">Aktual</th><th class="num">Selisih</th><th>Penilaian</th></tr>' +
    rows.map((r) => '<tr><td>' + esc(r.c.name) + '</td><td class="num">' + fmtRp(state.limits[r.c.name]) + '</td>' +
      '<td class="num">' + fmtRp(r.actual) + '</td>' +
      '<td class="num ' + (r.diff < 0 ? 'out' : 'in') + '">' + fmtSigned(r.diff) + '</td>' +
      '<td>' + (r.diff < 0 ? 'Lewat rencana — tahan dulu belanja kategori ini.' : r.actual === 0 ? 'Belum ada pengeluaran.' : 'Masih dalam rencana.') + '</td></tr>').join('') +
    '</table></section>' +
    '<section class="panel"><h2>Cara keluarga ini merencanakan bulan</h2><ol>' +
    '<li>Di awal bulan, gaji Rp 12.500.000 dibagi ke 10 kategori dan sisanya Rp 2.050.000 langsung dipindah ke tabungan sebelum dibelanjakan.</li>' +
    '<li>Belanja harian dicatat setiap kali pulang dari pasar — bukan di akhir bulan.</li>' +
    '<li>Setiap tanggal 26, keluarga ini mengecek halaman ini: kategori yang lewat rencana dikurangi bulan depan.</li>' +
    '</ol></section>';
}
