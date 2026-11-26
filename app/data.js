// Example household data: Keluarga Rahma & Budi, Jakarta.
// Every figure is this example household's own record, not official statistics.
// Budi (gaji Rp 8,5 jt) and Rahma (gaji Rp 4 jt) with one child, Dimas (9 th).
// November 2026 runs to 26 Nov, the day this example was compiled.

export const HOUSEHOLD = {
  name: 'Keluarga Rahma & Budi',
  city: 'Jakarta',
  members: 'Budi, Rahma & Dimas (9 th)',
  incomeNote: 'Gaji Budi Rp 8.500.000 + gaji Rahma Rp 4.000.000 per bulan.',
};

export const CATEGORIES = [
  { name: 'Belanja Harian', color: '#1d7a4f', limit: 2500000 },
  { name: 'Makan di Luar', color: '#b26a00', limit: 900000 },
  { name: 'Transportasi', color: '#1f5fa8', limit: 1200000 },
  { name: 'Tagihan & Utilitas', color: '#6a4fa3', limit: 1850000 },
  { name: 'Kesehatan', color: '#c0392b', limit: 600000 },
  { name: 'Pendidikan', color: '#0e7c7b', limit: 1500000 },
  { name: 'Hiburan', color: '#d64570', limit: 500000 },
  { name: 'Pakaian', color: '#7a5c2e', limit: 400000 },
  { name: 'Rumah Tangga', color: '#5b7a1d', limit: 700000 },
  { name: 'Lainnya', color: '#6b7568', limit: 300000 },
];

// Monthly totals the household recorded before September (Jun-Aug) plus the
// months covered by the transaction list below (Sep-Nov, computed from it).
export const MONTHLY_TOTALS = [
  { key: '2026-06', income: 12500000, expense: 9150000 },
  { key: '2026-07', income: 12500000, expense: 9620000 },
  { key: '2026-08', income: 12500000, expense: 8870000 },
  { key: '2026-09', income: 12500000, expense: 6595000 },
  { key: '2026-10', income: 12500000, expense: 6830000 },
  { key: '2026-11', income: 12500000, expense: 7535000 },
];

function t(id, date, desc, category, amount, type) {
  return { id, date, desc, category, amount, type };
}

export function seedTransactions() {
  return [
    // ---- September 2026 ----
    t('sep-01', '2026-09-01', 'Gaji Rahma', 'Pemasukan', 4000000, 'in'),
    t('sep-02', '2026-09-02', 'Belanja mingguan Pasar Minggu', 'Belanja Harian', 405000, 'out'),
    t('sep-03', '2026-09-03', 'Listrik PLN', 'Tagihan & Utilitas', 410000, 'out'),
    t('sep-04', '2026-09-04', 'Internet IndiHome', 'Tagihan & Utilitas', 350000, 'out'),
    t('sep-05', '2026-09-05', 'Gaji Budi', 'Pemasukan', 8500000, 'in'),
    t('sep-06', '2026-09-06', 'SPP sekolah Dimas', 'Pendidikan', 750000, 'out'),
    t('sep-07', '2026-09-07', 'Belanja mingguan', 'Belanja Harian', 390000, 'out'),
    t('sep-09', '2026-09-09', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('sep-11', '2026-09-11', 'Makan siang keluarga', 'Makan di Luar', 130000, 'out'),
    t('sep-13', '2026-09-13', 'Air PDAM', 'Tagihan & Utilitas', 140000, 'out'),
    t('sep-14', '2026-09-14', 'Belanja mingguan', 'Belanja Harian', 415000, 'out'),
    t('sep-16', '2026-09-16', 'Les piano Dimas', 'Pendidikan', 400000, 'out'),
    t('sep-18', '2026-09-18', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('sep-20', '2026-09-20', 'Belanja bulanan (beras, minyak)', 'Belanja Harian', 690000, 'out'),
    t('sep-21', '2026-09-21', 'Iuran RT/RW', 'Tagihan & Utilitas', 75000, 'out'),
    t('sep-22', '2026-09-22', 'Belanja mingguan', 'Belanja Harian', 380000, 'out'),
    t('sep-23', '2026-09-23', 'Buku & alat tulis Dimas', 'Pendidikan', 220000, 'out'),
    t('sep-25', '2026-09-25', 'Asuransi kesehatan', 'Tagihan & Utilitas', 450000, 'out'),
    t('sep-26', '2026-09-26', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('sep-27', '2026-09-27', 'Makan malam keluarga', 'Makan di Luar', 150000, 'out'),
    t('sep-28', '2026-09-28', 'Vitamin keluarga', 'Kesehatan', 120000, 'out'),
    t('sep-29', '2026-09-29', 'Langganan streaming', 'Hiburan', 160000, 'out'),
    t('sep-30', '2026-09-30', 'Kaos & celana Dimas', 'Pakaian', 180000, 'out'),
    t('sep-31', '2026-09-30', 'Sabun, deterjen, pel', 'Rumah Tangga', 230000, 'out'),
    t('sep-32', '2026-09-30', 'Tol & parkir', 'Transportasi', 100000, 'out'),
    // ---- Oktober 2026 ----
    t('oct-01', '2026-10-01', 'Gaji Rahma', 'Pemasukan', 4000000, 'in'),
    t('oct-02', '2026-10-02', 'Listrik PLN', 'Tagihan & Utilitas', 395000, 'out'),
    t('oct-03', '2026-10-03', 'Belanja mingguan', 'Belanja Harian', 410000, 'out'),
    t('oct-04', '2026-10-04', 'Internet IndiHome', 'Tagihan & Utilitas', 350000, 'out'),
    t('oct-05', '2026-10-05', 'Gaji Budi', 'Pemasukan', 8500000, 'in'),
    t('oct-06', '2026-10-06', 'SPP sekolah Dimas', 'Pendidikan', 750000, 'out'),
    t('oct-08', '2026-10-08', 'Belanja mingguan', 'Belanja Harian', 385000, 'out'),
    t('oct-10', '2026-10-10', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('oct-12', '2026-10-12', 'Makan siang keluarga', 'Makan di Luar', 140000, 'out'),
    t('oct-14', '2026-10-14', 'Air PDAM', 'Tagihan & Utilitas', 150000, 'out'),
    t('oct-15', '2026-10-15', 'Les piano Dimas', 'Pendidikan', 400000, 'out'),
    t('oct-17', '2026-10-17', 'Belanja mingguan', 'Belanja Harian', 430000, 'out'),
    t('oct-18', '2026-10-18', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('oct-20', '2026-10-20', 'Belanja bulanan (beras, minyak)', 'Belanja Harian', 720000, 'out'),
    t('oct-22', '2026-10-22', 'Iuran RT/RW', 'Tagihan & Utilitas', 75000, 'out'),
    t('oct-24', '2026-10-24', 'Makan malam keluarga', 'Makan di Luar', 110000, 'out'),
    t('oct-25', '2026-10-25', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('oct-26', '2026-10-26', 'Vitamin keluarga', 'Kesehatan', 180000, 'out'),
    t('oct-27', '2026-10-27', 'Hiburan akhir pekan', 'Hiburan', 220000, 'out'),
    t('oct-28', '2026-10-28', 'Tol & parkir', 'Transportasi', 90000, 'out'),
    t('oct-29', '2026-10-28', 'Sabun & deterjen', 'Rumah Tangga', 200000, 'out'),
    t('oct-30', '2026-10-29', 'Baju kerja Rahma', 'Pakaian', 250000, 'out'),
    t('oct-31', '2026-10-30', 'Asuransi kesehatan', 'Tagihan & Utilitas', 450000, 'out'),
    t('oct-32', '2026-10-31', 'Belanja mingguan', 'Belanja Harian', 375000, 'out'),
    t('oct-33', '2026-10-31', 'Kado ulang tahun tetangga', 'Lainnya', 300000, 'out'),
    // ---- November 2026 (sampai 26 Nov) ----
    t('nov-01', '2026-11-01', 'Gaji Rahma', 'Pemasukan', 4000000, 'in'),
    t('nov-02', '2026-11-01', 'Belanja mingguan Pasar Minggu', 'Belanja Harian', 425000, 'out'),
    t('nov-03', '2026-11-02', 'Listrik PLN', 'Tagihan & Utilitas', 385000, 'out'),
    t('nov-04', '2026-11-02', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('nov-05', '2026-11-03', 'SPP sekolah Dimas', 'Pendidikan', 750000, 'out'),
    t('nov-06', '2026-11-04', 'Internet IndiHome', 'Tagihan & Utilitas', 350000, 'out'),
    t('nov-07', '2026-11-05', 'Gaji Budi', 'Pemasukan', 8500000, 'in'),
    t('nov-08', '2026-11-05', 'Makan malam keluarga', 'Makan di Luar', 185000, 'out'),
    t('nov-09', '2026-11-06', 'Belanja mingguan', 'Belanja Harian', 390000, 'out'),
    t('nov-10', '2026-11-07', 'Air PDAM', 'Tagihan & Utilitas', 145000, 'out'),
    t('nov-11', '2026-11-08', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('nov-12', '2026-11-09', 'Obat batuk Dimas', 'Kesehatan', 85000, 'out'),
    t('nov-13', '2026-11-10', 'Les piano Dimas', 'Pendidikan', 400000, 'out'),
    t('nov-14', '2026-11-11', 'Belanja mingguan', 'Belanja Harian', 410000, 'out'),
    t('nov-15', '2026-11-12', 'Nasi padang kantor', 'Makan di Luar', 65000, 'out'),
    t('nov-16', '2026-11-13', 'Parkir & tol', 'Transportasi', 120000, 'out'),
    t('nov-17', '2026-11-14', 'Bioskop keluarga', 'Hiburan', 180000, 'out'),
    t('nov-18', '2026-11-15', 'Iuran RT/RW', 'Tagihan & Utilitas', 75000, 'out'),
    t('nov-19', '2026-11-16', 'Belanja bulanan (beras, minyak)', 'Belanja Harian', 685000, 'out'),
    t('nov-20', '2026-11-17', 'Servis motor', 'Transportasi', 320000, 'out'),
    t('nov-21', '2026-11-18', 'Buku & alat tulis Dimas', 'Pendidikan', 165000, 'out'),
    t('nov-22', '2026-11-19', 'Makan siang bersama', 'Makan di Luar', 120000, 'out'),
    t('nov-23', '2026-11-20', 'Sabun & deterjen', 'Rumah Tangga', 145000, 'out'),
    t('nov-24', '2026-11-21', 'Bensin Pertalite', 'Transportasi', 150000, 'out'),
    t('nov-25', '2026-11-22', 'Belanja mingguan', 'Belanja Harian', 395000, 'out'),
    t('nov-26', '2026-11-23', 'Langganan streaming', 'Hiburan', 150000, 'out'),
    t('nov-27', '2026-11-24', 'Kaos anak', 'Pakaian', 120000, 'out'),
    t('nov-28', '2026-11-25', 'Periksa gigi Rahma', 'Kesehatan', 250000, 'out'),
    t('nov-29', '2026-11-25', 'Asuransi kesehatan', 'Tagihan & Utilitas', 450000, 'out'),
    t('nov-30', '2026-11-26', 'Galon & gas', 'Rumah Tangga', 110000, 'out'),
    t('nov-31', '2026-11-26', 'Belanja harian', 'Belanja Harian', 210000, 'out'),
  ];
}

function b(id, name, amount, month, day, paid) {
  return { id, name, amount, month, day, paid };
}

export function seedBills() {
  return [
    // September 2026 — semua lunas
    b('b-sep-1', 'Listrik PLN', 410000, '2026-09', 20, true),
    b('b-sep-2', 'Internet IndiHome', 350000, '2026-09', 10, true),
    b('b-sep-3', 'Air PDAM', 140000, '2026-09', 15, true),
    b('b-sep-4', 'Iuran RT/RW', 75000, '2026-09', 15, true),
    b('b-sep-5', 'SPP sekolah Dimas', 750000, '2026-09', 5, true),
    b('b-sep-6', 'Asuransi kesehatan', 450000, '2026-09', 25, true),
    b('b-sep-7', 'Langganan streaming', 150000, '2026-09', 23, true),
    b('b-sep-8', 'Cicilan motor', 650000, '2026-09', 28, true),
    // Oktober 2026 — semua lunas
    b('b-oct-1', 'Listrik PLN', 395000, '2026-10', 20, true),
    b('b-oct-2', 'Internet IndiHome', 350000, '2026-10', 10, true),
    b('b-oct-3', 'Air PDAM', 150000, '2026-10', 15, true),
    b('b-oct-4', 'Iuran RT/RW', 75000, '2026-10', 15, true),
    b('b-oct-5', 'SPP sekolah Dimas', 750000, '2026-10', 5, true),
    b('b-oct-6', 'Asuransi kesehatan', 450000, '2026-10', 25, true),
    b('b-oct-7', 'Langganan streaming', 150000, '2026-10', 23, true),
    b('b-oct-8', 'Cicilan motor', 650000, '2026-10', 28, true),
    // November 2026 — 2 belum dibayar: asuransi terlambat, cicilan segera jatuh tempo
    b('b-nov-1', 'Listrik PLN', 385000, '2026-11', 20, true),
    b('b-nov-2', 'Internet IndiHome', 350000, '2026-11', 10, true),
    b('b-nov-3', 'Air PDAM', 145000, '2026-11', 15, true),
    b('b-nov-4', 'Iuran RT/RW', 75000, '2026-11', 15, true),
    b('b-nov-5', 'SPP sekolah Dimas', 750000, '2026-11', 5, true),
    b('b-nov-6', 'Asuransi kesehatan', 450000, '2026-11', 25, false),
    b('b-nov-7', 'Langganan streaming', 150000, '2026-11', 23, true),
    b('b-nov-8', 'Cicilan motor', 650000, '2026-11', 28, false),
    // Desember 2026 — direncanakan, belum dibayar
    b('b-dec-1', 'SPP sekolah Dimas', 750000, '2026-12', 5, false),
    b('b-dec-2', 'Internet IndiHome', 350000, '2026-12', 10, false),
    b('b-dec-3', 'Air PDAM', 150000, '2026-12', 15, false),
    b('b-dec-4', 'Listrik PLN', 390000, '2026-12', 20, false),
    b('b-dec-5', 'Langganan streaming', 150000, '2026-12', 23, false),
    b('b-dec-6', 'Asuransi kesehatan', 450000, '2026-12', 25, false),
    b('b-dec-7', 'Cicilan motor', 650000, '2026-12', 28, false),
  ];
}

export function seedGoals() {
  return [
    { id: 'g-1', name: 'Dana Darurat', target: 10000000, saved: 6400000, note: 'Untuk keadaan tak terduga; target 6x pengeluaran bulanan.' },
    { id: 'g-2', name: 'Liburan Keluarga', target: 5000000, saved: 2100000, note: 'Liburan ke Yogyakarta, Juni 2027.' },
    { id: 'g-3', name: 'DP Motor Baru', target: 8000000, saved: 3750000, note: 'Ganti motor lama yang sudah 9 tahun.' },
    { id: 'g-4', name: 'Renovasi Dapur', target: 15000000, saved: 1200000, note: 'Ganti meja dapur dan pasang exhaust fan.' },
  ];
}
