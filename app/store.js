// State: loads the example household into localStorage on first run,
// then reads and writes every change there. Nothing leaves the browser.
import { CATEGORIES, MONTHLY_TOTALS, seedBills, seedGoals, seedTransactions } from './data.js';
import { monthKey } from './format.js';

const KEY = 'dompetkita-v1';

export function defaultMonth() {
  return '2026-11';
}

function freshState() {
  return {
    transactions: seedTransactions(),
    bills: seedBills(),
    goals: seedGoals(),
    limits: Object.fromEntries(CATEGORIES.map((c) => [c.name, c.limit])),
    months: MONTHLY_TOTALS,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) return parsed;
    }
  } catch (e) { /* corrupt storage: reseed below */ }
  const state = freshState();
  saveState(state);
  return state;
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function resetState() {
  const state = freshState();
  saveState(state);
  return state;
}

export function monthList(state) {
  const keys = new Set(state.months.map((m) => m.key));
  for (const tx of state.transactions) keys.add(tx.date.slice(0, 7));
  for (const bill of state.bills) keys.add(bill.month);
  return [...keys].sort().reverse();
}

export function monthTransactions(state, key) {
  return state.transactions
    .filter((tx) => tx.date.slice(0, 7) === key)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthTotals(state, key) {
  const txs = monthTransactions(state, key);
  let income = 0;
  let expense = 0;
  for (const tx of txs) {
    if (tx.type === 'in') income += tx.amount;
    else expense += tx.amount;
  }
  return { income, expense, left: income - expense };
}

export function categorySpend(state, key) {
  const out = {};
  for (const tx of state.transactions) {
    if (tx.date.slice(0, 7) !== key || tx.type !== 'out') continue;
    out[tx.category] = (out[tx.category] || 0) + tx.amount;
  }
  return out;
}

export function monthBills(state, key) {
  return state.bills
    .filter((bill) => bill.month === key)
    .sort((a, b) => a.day - b.day);
}

export function nextId(prefix) {
  return prefix + '-' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
}

export function addTransaction(state, tx) {
  state.transactions.push({ ...tx, id: nextId('tx') });
  saveState(state);
}

export function updateTransaction(state, id, patch) {
  const tx = state.transactions.find((t) => t.id === id);
  if (tx) Object.assign(tx, patch);
  saveState(state);
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setLimit(state, category, limit) {
  state.limits[category] = Math.max(0, Math.round(limit));
  saveState(state);
}

export function toggleBill(state, id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  saveState(state);
}

export function addToGoal(state, id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) goal.saved = Math.min(goal.target, goal.saved + Math.max(0, Math.round(amount)));
  saveState(state);
}

export function addGoal(state, goal) {
  state.goals.push({ ...goal, id: nextId('g') });
  saveState(state);
}

export function currentMonthKey() {
  const now = new Date();
  return monthKey(now.getFullYear(), now.getMonth() + 1);
}
