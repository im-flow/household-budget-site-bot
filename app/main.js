// Router and wiring: hash routes, month picker, forms and buttons.
// All state lives in store.js (localStorage); this file only connects it to the page.
import { defaultMonth, loadState, resetState, monthList, addTransaction, updateTransaction, deleteTransaction, setLimit, toggleBill, addToGoal, addGoal } from './store.js';
import { dashboardPage, transactionsPage, budgetsPage, goalsPage, billsPage, plannerPage } from './views.js';
import { monthLabel } from './format.js';

let state = loadState();
let month = defaultMonth();
const ui = { fCat: '', fType: '', fSearch: '', fSort: 'date-desc', billFilter: 'all', editId: null };

const app = document.getElementById('app');
const monthSelect = document.getElementById('monthSelect');

function fillMonthSelect() {
  monthSelect.innerHTML = monthList(state)
    .map((k) => '<option value="' + k + '"' + (k === month ? ' selected' : '') + '>' + monthLabel(k) + '</option>')
    .join('');
}

function route() {
  const hash = location.hash || '#/';
  const page = hash.replace(/^#\/?/, '').split('/')[0] || 'dashboard';
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === page);
  });
  if (page === 'transaksi') app.innerHTML = transactionsPage(state, month, ui);
  else if (page === 'anggaran') app.innerHTML = budgetsPage(state, month);
  else if (page === 'tujuan') app.innerHTML = goalsPage(state);
  else if (page === 'tagihan') app.innerHTML = billsPage(state, month, ui);
  else if (page === 'rencana') app.innerHTML = plannerPage(state, month);
  else app.innerHTML = dashboardPage(state, month);
  window.scrollTo(0, 0);
}

function rerender() {
  fillMonthSelect();
  route();
}

monthSelect.addEventListener('change', () => {
  month = monthSelect.value;
  ui.editId = null;
  route();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  if (window.confirm('Kembalikan semua data ke contoh semula? Perubahan Anda akan hilang.')) {
    state = resetState();
    ui.editId = null;
    rerender();
  }
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.id === 'txForm') {
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')));
    const type = data.get('type');
    let category = data.get('category');
    const err = document.getElementById('txErr');
    if (!amount || amount < 1000) { err.textContent = 'Jumlah minimal Rp 1.000.'; return; }
    if (type === 'in') category = 'Pemasukan';
    else if (category === 'Pemasukan') { err.textContent = 'Pilih kategori pengeluaran untuk jenis Pengeluaran.'; return; }
    const tx = { date: data.get('date'), desc: data.get('desc').trim(), category, amount, type };
    if (ui.editId) { updateTransaction(state, ui.editId, tx); ui.editId = null; }
    else addTransaction(state, tx);
    month = tx.date.slice(0, 7);
    rerender();
  } else if (form.id === 'goalForm') {
    const data = new FormData(form);
    addGoal(state, {
      name: data.get('name').trim(),
      target: Math.round(Number(data.get('target'))),
      saved: Math.round(Number(data.get('saved')) || 0),
      note: 'Tujuan baru keluarga ini.',
    });
    rerender();
  }
});

app.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'delete-tx') {
    if (window.confirm('Hapus transaksi ini?')) { deleteTransaction(state, btn.dataset.id); rerender(); }
  } else if (action === 'edit-tx') {
    ui.editId = btn.dataset.id;
    route();
    document.getElementById('txForm').scrollIntoView();
  } else if (action === 'cancel-edit') {
    ui.editId = null;
    route();
  } else if (action === 'save-limit') {
    const input = document.querySelector('[data-limit-for="' + btn.dataset.cat + '"]');
    const v = Math.round(Number(input.value));
    if (Number.isFinite(v) && v >= 0) { setLimit(state, btn.dataset.cat, v); rerender(); }
  } else if (action === 'toggle-bill') {
    toggleBill(state, btn.dataset.id);
    rerender();
  } else if (action === 'bill-filter') {
    ui.billFilter = btn.dataset.f;
    route();
  } else if (action === 'add-funds') {
    const input = document.querySelector('[data-fund-for="' + btn.dataset.id + '"]');
    const v = Math.round(Number(input.value));
    if (v > 0) { addToGoal(state, btn.dataset.id, v); rerender(); }
    else input.focus();
  }
});

app.addEventListener('change', (e) => {
  if (e.target.id === 'fCat') { ui.fCat = e.target.value; route(); }
  if (e.target.id === 'fType') { ui.fType = e.target.value; route(); }
  if (e.target.id === 'fSort') { ui.fSort = e.target.value; route(); }
});

app.addEventListener('input', (e) => {
  if (e.target.id === 'fSearch') { ui.fSearch = e.target.value; route(); }
});

window.addEventListener('hashchange', () => { ui.editId = null; route(); });

fillMonthSelect();
route();
