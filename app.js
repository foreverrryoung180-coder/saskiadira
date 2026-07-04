const STORAGE_KEY = "sistem-pajak-daerah-demo";
const AUTH_KEY = "sistem-pajak-daerah-auth";
const LARGE_DEBT_THRESHOLD = 1000000;
const FAKE_WP_NAMES = {
  1002: "Karaoke Cempaka Indah",
  1004: "Biliar Mutiara Raya",
  1011: "Arena Musik Mahkota",
  1035: "Kafe Rasa Harmoni"
};
const FAKE_WP_TAX_TYPES = {
  1002: "Hiburan / PBJT Jasa Hiburan",
  1004: "Hiburan / PBJT Jasa Hiburan",
  1011: "Hiburan / PBJT Jasa Hiburan",
  1035: "Restoran / PBJT Makanan dan/atau Minuman"
};
const RESTAURANT_FAKE_NAMES = [
  "Rumah Makan Sari Laut",
  "Warung Nusantara Jaya",
  "Kafe Rasa Harmoni",
  "Restoran Selera Kota",
  "Dapur Bunda Sejahtera",
  "Kedai Kopi Mentari",
  "Rumah Makan Cita Rasa",
  "Kafe Lembah Asri",
  "Restoran Bumbu Rakyat",
  "Warung Makan Melati",
  "Kedai Santap Bahagia",
  "Restoran Pagi Ceria"
];

const seed = {
  wp: [
    { npwpd: 1001, nama: "Karaoke Barokah", jenis: "Hiburan / PBJT Jasa Hiburan", alamat: "Jl. Ahmad Yani No.79, Kec. Tengah", risiko: "Sedang", status: "Nominatif", hutang: 4257373, omzetLapor: 94208072, pajakLapor: 6388954, pendapatan: 102400000, histori: "Telat 3 bulan", bulan: "Januari", tahun: 2020, pemanggilan: "Menunggu" },
    { npwpd: 1002, nama: "Karaoke Cempaka Indah", jenis: "Hiburan / PBJT Jasa Hiburan", alamat: "Jl. Sudirman No.86, Kec. Selatan", risiko: "Rendah", status: "Patuh", hutang: 0, omzetLapor: 63597540, pajakLapor: 5733848, pendapatan: 64800000, histori: "Tepat waktu", bulan: "Februari", tahun: 2020, pemanggilan: "-" },
    { npwpd: 1004, nama: "Biliar Mutiara Raya", jenis: "Hiburan / PBJT Jasa Hiburan", alamat: "Jl. Pahlawan No.34, Kec. Pusat", risiko: "Tinggi", status: "Nominatif", hutang: 8079971, omzetLapor: 119527604, pajakLapor: 9484398, pendapatan: 131000000, histori: "Telat 8 bulan", bulan: "April", tahun: 2020, pemanggilan: "Dijadwalkan" },
    { npwpd: 1011, nama: "Arena Musik Mahkota", jenis: "Hiburan / PBJT Jasa Hiburan", alamat: "Jl. Merdeka No.96, Kec. Selatan", risiko: "Sedang", status: "Nominatif", hutang: 3318000, omzetLapor: 72699620, pajakLapor: 7269962, pendapatan: 88000000, histori: "Telat 4 bulan", bulan: "Juli", tahun: 2025, pemanggilan: "Menunggu" },
    { npwpd: 1035, nama: "Kafe Live Harmoni", jenis: "Hiburan / PBJT Jasa Hiburan", alamat: "Jl. Pahlawan No.12, Kec. Timur", risiko: "Sedang", status: "Nominatif", hutang: 7143391, omzetLapor: 71433910, pajakLapor: 7143391, pendapatan: 774545728, histori: "Telat 6 bulan", bulan: "September", tahun: 2025, pemanggilan: "Menunggu" },
    { npwpd: 2002, nama: "Guest House Berkah", jenis: "Hotel / PBJT Jasa Perhotelan", alamat: "Jl. Melati No.14, Kec. Tengah", risiko: "Rendah", status: "Patuh", hutang: 0, omzetLapor: 80509820, pajakLapor: 8050982, pendapatan: 75675600, histori: "Tepat waktu", bulan: "Mei", tahun: 2025, pemanggilan: "-" },
    { npwpd: 2043, nama: "Hotel Makmur", jenis: "Hotel / PBJT Jasa Perhotelan", alamat: "Jl. Veteran No.17, Kec. Utara", risiko: "Sedang", status: "Nominatif", hutang: 1778304, omzetLapor: 79798700, pajakLapor: 7979870, pendapatan: 97581744, histori: "Telat 2 bulan", bulan: "Februari", tahun: 2025, pemanggilan: "Menunggu" },
    { npwpd: 3024, nama: "Parkir Prima", jenis: "Parkir / PBJT Jasa Parkir", alamat: "Jl. Diponegoro No.92, Kec. Timur", risiko: "Rendah", status: "Patuh", hutang: 0, omzetLapor: 46200000, pajakLapor: 4620000, pendapatan: 48900000, histori: "Tepat waktu", bulan: "Oktober", tahun: 2025, pemanggilan: "-" },
    { npwpd: 4015, nama: "Bioskop Barokah", jenis: "Hiburan / PBJT Jasa Hiburan", alamat: "Jl. Kenanga No.35, Kec. Barat", risiko: "Tinggi", status: "Pemeriksaan", hutang: 9200000, omzetLapor: 67207190, pajakLapor: 6720719, pendapatan: 549159515, histori: "Telat 9 bulan", bulan: "Maret", tahun: 2026, pemanggilan: "Selesai Klarifikasi" },
    { npwpd: 2050, nama: "Hotel Lestari", jenis: "Hotel / PBJT Jasa Perhotelan", alamat: "Jl. Anggrek No.21, Kec. Selatan", risiko: "Tinggi", status: "Pemeriksaan", hutang: 10450000, omzetLapor: 73659170, pajakLapor: 7365917, pendapatan: 218369466, histori: "Telat 10 bulan", bulan: "April", tahun: 2026, pemanggilan: "Proses" }
  ],
  nominatif: [
    { npwpd: 1035, alasan: "Risiko Sedang, Hutang Besar, Telat Bayar, Potensi Tinggi", status: "Menunggu", hasil: "-" },
    { npwpd: 2043, alasan: "Risiko Sedang, Hutang Besar, Telat Bayar, Potensi Tinggi", status: "Menunggu", hasil: "-" },
    { npwpd: 1004, alasan: "Risiko Tinggi dan tunggakan aktif", status: "Dijadwalkan", hasil: "Surat panggilan siap" }
  ],
  audit: [
    { npwpd: 4015, alasan: "Tidak bayar setelah klarifikasi", status: "Proses" },
    { npwpd: 2050, alasan: "Tidak bayar setelah klarifikasi", status: "Proses" }
  ],
  dataRaw: [],
  importBuffer: [],
  potentialTests: [],
  calls: [],
  riskWorksheets: [],
  log: [
    { time: "2026-01-02 08:00", user: "System", activity: "INIT", detail: "Sistem diinisialisasi" },
    { time: "2026-03-01 09:30", user: "Budi H.", activity: "UJI_POTENSI", detail: "50 WP diuji potensi" },
    { time: "2026-05-01 07:00", user: "System", activity: "MONTHLY_REPORT", detail: "Laporan April 2026 dibuat" }
  ]
};

let state = loadState();
let activeDetailNpwpd = null;
let activeDetailMode = "data";
let activeDetailReturnView = "data";

const rupiah = value =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value || 0);

const byId = id => document.getElementById(id);

function initAuth() {
  const isLoggedIn = localStorage.getItem(AUTH_KEY) === "true";
  document.body.classList.toggle("login-mode", !isLoggedIn);
  if (isLoggedIn) byId("loginMessage").textContent = "";
}

function handleLogin(event) {
  event.preventDefault();
  const username = byId("loginUsername").value.trim();
  const password = byId("loginPassword").value;
  if (username === "admin" && password === "admin123") {
    localStorage.setItem(AUTH_KEY, "true");
    byId("loginPassword").value = "";
    byId("loginMessage").textContent = "";
    document.body.classList.remove("login-mode");
    toast("Login berhasil");
    return;
  }
  byId("loginMessage").textContent = "Email atau password salah";
}

function logout() {
  localStorage.removeItem(AUTH_KEY);
  document.body.classList.add("login-mode");
  byId("loginUsername").focus();
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const parsed = saved ? JSON.parse(saved) : {};
  return normalizeState({
    ...structuredClone(seed),
    ...parsed,
    dataRaw: parsed.dataRaw || [],
    importBuffer: parsed.importBuffer || [],
    potentialTests: parsed.potentialTests || [],
    calls: parsed.calls || [],
    riskWorksheets: parsed.riskWorksheets || []
  });
}

function normalizeState(data) {
  const taxNameMap = {
    Restoran: "Restoran / PBJT Makanan dan/atau Minuman",
    Hotel: "Hotel / PBJT Jasa Perhotelan",
    Hiburan: "Hiburan / PBJT Jasa Hiburan",
    Parkir: "Parkir / PBJT Jasa Parkir"
  };
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  data.wp = data.wp.map((wp, index) => {
    const pajakLapor = wp.pajakLapor || Math.round((wp.hutang || 0) * 0.8) || 4500000;
    const omzetLapor = wp.omzetLapor || pajakLapor * 10;
    const lunas = Boolean(wp.lunas);
    const forcedJenis = FAKE_WP_TAX_TYPES[wp.npwpd] || taxNameMap[wp.jenis] || wp.jenis;
    const restaurantFakeName = getRestaurantFakeName({ ...wp, jenis: forcedJenis });
    const namaUsaha = restaurantFakeName || FAKE_WP_NAMES[wp.npwpd] || wp.namaUsaha || wp.nama_usaha || wp.namaUsahaAsli || wp.nama_usaha_asli || wp.namaObjekPajak || wp.nama_objek_pajak || wp.nama;
    return {
      ...wp,
      nama: namaUsaha || wp.nama,
      namaUsaha,
      jenis: forcedJenis,
      omzetLapor,
      pajakLapor,
      pendapatan: wp.pendapatan || Math.round(omzetLapor * 1.12),
      histori: wp.histori || (wp.hutang > 0 ? "Telat bayar" : "Tepat waktu"),
      bulanTidakLapor: Number(wp.bulanTidakLapor || wp.bulan_tidak_lapor || 0),
      bulanTelatBayar: Number(wp.bulanTelatBayar || wp.bulan_telat_bayar || extractMonthCount(wp.histori) || 0),
      bulan: wp.bulan || months[index % months.length],
      status: lunas ? "Patuh" : wp.status,
      pemanggilan: lunas ? "Lunas" : wp.pemanggilan || (wp.status === "Nominatif" ? "Menunggu" : "-"),
      lunas,
      tanggalPelunasan: wp.tanggalPelunasan || wp.tanggal_pelunasan || "",
      petugasKonfirmasi: wp.petugasKonfirmasi || wp.petugas_konfirmasi || ""
    };
  });
  return data;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function log(activity, detail, user = "Admin") {
  state.log.unshift({
    time: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
    user,
    activity,
    detail
  });
  saveState();
}

function getBusinessName(wpOrNpwpd) {
  const wp = typeof wpOrNpwpd === "object" ? wpOrNpwpd : state.wp.find(item => item.npwpd === Number(wpOrNpwpd));
  if (!wp) return "-";
  const restaurantName = getRestaurantFakeName(wp);
  if (restaurantName) return restaurantName;
  if (FAKE_WP_NAMES[wp.npwpd]) return FAKE_WP_NAMES[wp.npwpd];
  const imported = [...state.importBuffer, ...state.dataRaw].find(item => item.npwpd === wp.npwpd);
  return imported?.namaUsaha || imported?.namaUsahaAsli || imported?.namaObjekPajak || imported?.nama ||
    wp.namaUsaha || wp.namaUsahaAsli || wp.namaObjekPajak || wp.nama || `WP ${wp.npwpd}`;
}

function getRestaurantFakeName(wp) {
  const npwpd = Number(wp?.npwpd);
  const jenis = FAKE_WP_TAX_TYPES[npwpd] || wp?.jenis || "";
  if (npwpd < 1003 || npwpd > 1050 || !String(jenis).includes("Restoran")) return "";
  return RESTAURANT_FAKE_NAMES[(npwpd - 1003) % RESTAURANT_FAKE_NAMES.length];
}

function getFilteredWp() {
  const q = byId("searchInput").value.trim().toLowerCase();
  const jenis = byId("taxFilter").value;
  const risiko = byId("riskFilter").value;
  const tahun = byId("yearFilter").value;
  const bulan = byId("monthFilter")?.value || "all";
  return state.wp.filter(wp => {
    const matchSearch = !q || `${wp.npwpd} ${getBusinessName(wp)}`.toLowerCase().includes(q);
    const matchJenis = jenis === "all" || wp.jenis === jenis;
    const matchRisk = risiko === "all" || wp.risiko === risiko;
    const matchPeriod = hasWpRecordForPeriod(wp, tahun, bulan);
    return matchSearch && matchJenis && matchRisk && matchPeriod;
  });
}

function hasWpRecordForPeriod(wp, tahun, bulan) {
  if (tahun === "all" && bulan === "all") return true;
  const importedRows = [...state.importBuffer, ...state.dataRaw].filter(row => row.npwpd === wp.npwpd);
  const rows = importedRows.length ? importedRows : [wp];
  return rows.some(row => {
    const matchYear = tahun === "all" || String(row.tahun) === tahun;
    const matchMonth = bulan === "all" || row.bulan === bulan;
    return matchYear && matchMonth;
  });
}

function getSelectedYearFilter() {
  const value = byId("yearFilter")?.value;
  return value && value !== "all" ? Number(value) : null;
}

function isPaymentRowSettled(row) {
  const status = String(row?.statusBayar || row?.histori || row?.status || "").toLowerCase();
  const negativeStatus = ["belum lunas", "kurang bayar", "telat", "tunggak", "hutang", "menunggak"];
  if (negativeStatus.some(keyword => status.includes(keyword))) return false;
  const settledStatus = ["lunas", "tepat waktu", "sudah bayar", "bayar lunas", "paid"];
  return Boolean(row?.lunas || row?.statusLunas || settledStatus.some(keyword => status.includes(keyword)));
}

function getPaymentRowDebt(row) {
  if (isPaymentRowSettled(row)) return 0;
  const expectedTax = Number(row?.pajak || 0) || Number(row?.omzetLapor || row?.omzet || 0) * 0.1;
  const reportedTax = Number(row?.pajakLapor || 0);
  const calculatedDebt = Math.max(0, expectedTax - reportedTax);
  return calculatedDebt || Number(row?.hutang || 0);
}

function getAnnualDebt(wpOrNpwpd, year = getSelectedYearFilter()) {
  const npwpd = typeof wpOrNpwpd === "object" ? wpOrNpwpd.npwpd : Number(wpOrNpwpd);
  if (!npwpd) return 0;
  const wp = typeof wpOrNpwpd === "object" ? wpOrNpwpd : state.wp.find(item => item.npwpd === npwpd);
  if (wp?.lunas) return 0;
  const sourceRows = getPaymentRows(npwpd).filter(row => !year || Number(row.tahun) === Number(year));
  const monthlyDebt = new Map();
  sourceRows.forEach((row, index) => {
    const rowYear = Number(row.tahun) || year || "tanpa-tahun";
    const rowMonth = row.bulan || row.bulanPajak || `baris-${index}`;
    const key = `${rowYear}-${rowMonth}`;
    if (!monthlyDebt.has(key)) monthlyDebt.set(key, getPaymentRowDebt(row));
  });
  return [...monthlyDebt.values()].reduce((sum, value) => sum + value, 0);
}

function getUnderpaidMonths(wpOrNpwpd, year = getSelectedYearFilter()) {
  const npwpd = typeof wpOrNpwpd === "object" ? wpOrNpwpd.npwpd : Number(wpOrNpwpd);
  if (!npwpd) return 0;
  const wp = typeof wpOrNpwpd === "object" ? wpOrNpwpd : state.wp.find(item => item.npwpd === npwpd);
  if (wp?.lunas) return 0;
  const rows = getPaymentRows(npwpd).filter(row => !year || Number(row.tahun) === Number(year));
  const underpaidMonths = new Set();
  rows.forEach((row, index) => {
    const monthKey = row.bulan || row.bulanPajak || `baris-${index}`;
    if (getPaymentRowDebt(row) > 0) underpaidMonths.add(`${Number(row.tahun) || year || "tahun"}-${monthKey}`);
  });
  return underpaidMonths.size;
}

function hasNominatifDebtCriteria(wpOrNpwpd, year = getSelectedYearFilter()) {
  const months = getUnderpaidMonths(wpOrNpwpd, year);
  return months >= 4 && months <= 12;
}

function syncAnnualDebts() {
  state.wp.forEach(wp => {
    if (wp.lunas) {
      wp.hutang = 0;
      wp.status = "Patuh";
      wp.pemanggilan = "Lunas";
      return;
    }
    const annualDebt = getAnnualDebt(wp, Number(wp.tahun) || null);
    wp.hutang = annualDebt;
    if (annualDebt > 0 && wp.status === "Patuh") wp.status = "Nominatif";
    if (annualDebt > 0 && (!wp.pemanggilan || wp.pemanggilan === "-")) wp.pemanggilan = "Menunggu";
  });
}

function clearAnnualDebt(npwpd, year = null) {
  [state.wp, state.dataRaw, state.importBuffer].forEach(collection => {
    collection.forEach(row => {
      if (row.npwpd !== npwpd) return;
      if (year && Number(row.tahun) !== Number(year)) return;
      row.hutang = 0;
    });
  });
}

function normalizeKeyPart(value) {
  return String(value ?? "").trim().toLowerCase();
}

function normalizeBusinessName(value) {
  return normalizeKeyPart(value)
    .replace(/\s+/g, " ")
    .replace(/[.,]/g, "");
}

function getRawBusinessName(row) {
  return row?.namaUsaha || row?.namaUsahaAsli || row?.namaObjekPajak || row?.nama || "";
}

function getTaxDataKey(row) {
  return [
    Number(row?.npwpd || 0),
    normalizeKeyPart(row?.jenis),
    normalizeKeyPart(row?.bulan),
    Number(row?.tahun || 0),
    Number(row?.omzetLapor || 0),
    Number(row?.pajakLapor || 0),
    Number(row?.hutang || 0),
    normalizeKeyPart(row?.tanggalBayar),
    normalizeKeyPart(row?.statusBayar || row?.histori)
  ].join("|");
}

function uniqueTaxRows(rows) {
  const seen = new Set();
  return rows.filter(row => {
    if (!row?.npwpd) return false;
    const key = getTaxDataKey(row);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function mergeUniqueTaxRows(incomingRows, existingRows = []) {
  const existingKeys = new Set(existingRows.map(getTaxDataKey));
  const seenIncoming = new Set();
  const addedRows = [];
  let skipped = 0;
  incomingRows.forEach(row => {
    if (!row?.npwpd) return;
    const key = getTaxDataKey(row);
    if (existingKeys.has(key) || seenIncoming.has(key)) {
      skipped += 1;
      return;
    }
    seenIncoming.add(key);
    addedRows.push(row);
  });
  return {
    rows: [...addedRows, ...uniqueTaxRows(existingRows)],
    addedRows,
    skipped
  };
}

function getRegisteredNpwpds(rows, existingRows = [...state.wp, ...state.dataRaw, ...state.importBuffer]) {
  const existingNpwpds = new Set(existingRows.map(row => Number(row?.npwpd || 0)).filter(Boolean));
  return [...new Set(rows.map(row => Number(row?.npwpd || 0)).filter(npwpd => existingNpwpds.has(npwpd)))];
}

function filterRowsWithUniqueBusinessName(rows, existingRows = [...state.wp, ...state.dataRaw, ...state.importBuffer]) {
  const nameToNpwpd = new Map();
  existingRows.forEach(row => {
    const name = normalizeBusinessName(getRawBusinessName(row) || getBusinessName(row));
    const npwpd = Number(row?.npwpd || 0);
    if (name && npwpd && !nameToNpwpd.has(name)) nameToNpwpd.set(name, npwpd);
  });
  const accepted = [];
  const conflicts = [];
  rows.forEach(row => {
    const name = normalizeBusinessName(getRawBusinessName(row));
    const npwpd = Number(row?.npwpd || 0);
    const registeredNpwpd = nameToNpwpd.get(name);
    if (name && registeredNpwpd && registeredNpwpd !== npwpd) {
      conflicts.push({ npwpd, nama: getRawBusinessName(row), existingNpwpd: registeredNpwpd });
      return;
    }
    if (name && npwpd && !nameToNpwpd.has(name)) nameToNpwpd.set(name, npwpd);
    accepted.push(row);
  });
  return { rows: accepted, conflicts };
}

function showImportDuplicateWarning(npwpds = [], skipped = 0, nameConflicts = []) {
  const warning = byId("dataImportWarning");
  if (!warning) return;
  if (!npwpds.length && !skipped && !nameConflicts.length) {
    warning.classList.remove("show");
    warning.innerHTML = "";
    return;
  }
  const listed = npwpds.slice(0, 8).join(", ");
  const extra = npwpds.length > 8 ? ` dan ${npwpds.length - 8} NPWPD lainnya` : "";
  const registeredText = npwpds.length
    ? `<p><strong>Peringatan:</strong> NPWPD ${listed}${extra} sudah terdaftar. Sistem tidak membuat data WP baru untuk NPWPD yang sama.</p>`
    : "";
  const skippedText = skipped
    ? `<p>${skipped} baris data pajak yang sama dilewati agar tidak terjadi duplikasi.</p>`
    : "";
  const conflictText = nameConflicts.length
    ? `<p><strong>Peringatan:</strong> ${nameConflicts.length} baris dilewati karena nama objek pajak sudah dipakai oleh NPWPD lain.</p>
      <ul>${nameConflicts.slice(0, 6).map(item => `<li>${htmlEscape(item.nama)}: NPWPD ${item.npwpd} bentrok dengan NPWPD ${item.existingNpwpd}</li>`).join("")}</ul>`
    : "";
  warning.innerHTML = `${conflictText}${registeredText}${skippedText}<small>Jika datanya periode pajak baru, gunakan NPWPD yang sama dengan nama objek pajak yang sudah terdaftar.</small>`;
  warning.classList.add("show");
}

function getMonthOrder(value) {
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const index = months.findIndex(month => month.toLowerCase() === String(value || "").toLowerCase());
  return index < 0 ? 0 : index + 1;
}

function aggregateRowsByNpwpd(rows) {
  const groups = new Map();
  rows.filter(row => row?.npwpd).forEach(row => {
    const key = Number(row.npwpd);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  });
  return [...groups.values()].map(group => {
    const latest = group.reduce((selected, row) => {
      const selectedOrder = (Number(selected.tahun) || 0) * 100 + getMonthOrder(selected.bulan);
      const rowOrder = (Number(row.tahun) || 0) * 100 + getMonthOrder(row.bulan);
      return rowOrder >= selectedOrder ? row : selected;
    }, group[0]);
    const latestYear = Number(latest.tahun) || new Date().getFullYear();
    const yearRows = group.filter(row => Number(row.tahun) === latestYear);
    const sourceRows = yearRows.length ? yearRows : group;
    const totalOmzet = sourceRows.reduce((sum, row) => sum + Number(row.omzetLapor || 0), 0);
    const totalPajakLapor = sourceRows.reduce((sum, row) => sum + Number(row.pajakLapor || 0), 0);
    const totalPendapatan = sourceRows.reduce((sum, row) => sum + Number(row.pendapatan || row.omzetLapor || 0), 0);
    const totalHutang = sourceRows.reduce((sum, row) => sum + Number(row.hutang || 0), 0);
    const lateRows = sourceRows.filter(row => Number(row.hutang || 0) > 0 || String(row.statusBayar || row.histori || "").toLowerCase().includes("telat"));
    const lateMonths = Math.max(...sourceRows.map(row => Number(row.bulanTelatBayar || 0)), lateRows.length, 0);
    const notReportedMonths = Math.max(...sourceRows.map(row => Number(row.bulanTidakLapor || 0)), 0);
    return {
      ...latest,
      tahun: latestYear,
      omzetLapor: totalOmzet || latest.omzetLapor || 0,
      pajakLapor: totalPajakLapor || latest.pajakLapor || 0,
      pendapatan: totalPendapatan || latest.pendapatan || 0,
      hutang: totalHutang,
      histori: lateMonths > 0 ? `Telat ${lateMonths} bulan` : "Tepat waktu",
      statusBayar: lateMonths > 0 ? "Telat" : "Tepat Waktu",
      bulanTidakLapor: notReportedMonths,
      bulanTelatBayar: lateMonths,
      risiko: totalHutang > 0 ? latest.risiko || "Sedang" : "Rendah",
      status: totalHutang > 0 ? latest.status || "Nominatif" : "Patuh",
      pemanggilan: totalHutang > 0 ? latest.pemanggilan || "Menunggu" : latest.pemanggilan || "-"
    };
  });
}

function syncRowsToDataCenter(rows) {
  state.dataRaw = uniqueTaxRows(state.dataRaw);
  state.importBuffer = uniqueTaxRows(state.importBuffer);
  const uniqueNameRows = filterRowsWithUniqueBusinessName(
    uniqueTaxRows([...rows, ...state.dataRaw, ...state.importBuffer]),
    []
  ).rows;
  const wpRows = aggregateRowsByNpwpd(uniqueNameRows);
  wpRows.forEach(row => {
    const existing = state.wp.find(wp => wp.npwpd === row.npwpd);
    if (existing) Object.assign(existing, row);
    else state.wp.push(row);
  });
  const seenNames = new Set();
  state.wp = state.wp.filter(wp => {
    const name = normalizeBusinessName(getBusinessName(wp));
    if (!name) return true;
    if (seenNames.has(name)) return false;
    seenNames.add(name);
    return true;
  });
  syncAnnualDebts();
  return wpRows.length;
}

function renderFilters() {
  const allRows = [...state.wp, ...state.dataRaw, ...state.importBuffer];
  const jenis = [...new Set(allRows.map(wp => wp.jenis).filter(Boolean))].sort();
  const years = [...new Set(allRows.map(wp => wp.tahun).filter(Boolean))].sort();
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  byId("taxFilter").innerHTML = `<option value="all">Semua jenis</option>${jenis.map(item => `<option>${item}</option>`).join("")}`;
  byId("yearFilter").innerHTML = `<option value="all">Semua tahun</option>${years.map(item => `<option>${item}</option>`).join("")}`;
  if (!byId("monthFilter")) {
    const yearLabel = byId("yearFilter").closest("label");
    const monthLabel = document.createElement("label");
    monthLabel.dataset.filterKey = "month";
    monthLabel.innerHTML = `Bulan<select id="monthFilter"><option value="all">Semua bulan</option>${months.map(item => `<option>${item}</option>`).join("")}</select>`;
    yearLabel.before(monthLabel);
  } else {
    byId("monthFilter").innerHTML = `<option value="all">Semua bulan</option>${months.map(item => `<option>${item}</option>`).join("")}`;
    byId("monthFilter").closest("label").dataset.filterKey = "month";
  }
  if (byId("reportYear")) {
    const selectedReportYear = byId("reportYear").value;
    byId("reportYear").innerHTML = `<option value="all">Semua tahun</option>${years.map(item => `<option>${item}</option>`).join("")}`;
    if (selectedReportYear && [...byId("reportYear").options].some(option => option.value === selectedReportYear)) {
      byId("reportYear").value = selectedReportYear;
    }
  }
  if (byId("potentialYearFilter")) {
    const selectedPotentialYear = byId("potentialYearFilter").value;
    byId("potentialYearFilter").innerHTML = `<option value="all">Semua tahun</option>${years.map(item => `<option>${item}</option>`).join("")}`;
    if (selectedPotentialYear && [...byId("potentialYearFilter").options].some(option => option.value === selectedPotentialYear)) {
      byId("potentialYearFilter").value = selectedPotentialYear;
    }
  }
  if (byId("potentialCalcYear")) {
    const selectedCalcYear = byId("potentialCalcYear").value;
    const fallbackYear = new Date().getFullYear();
    const yearOptions = years.length ? years : [fallbackYear];
    byId("potentialCalcYear").innerHTML = yearOptions.map(item => `<option>${item}</option>`).join("");
    if (selectedCalcYear && [...byId("potentialCalcYear").options].some(option => option.value === selectedCalcYear)) {
      byId("potentialCalcYear").value = selectedCalcYear;
    }
  }
  if (byId("nominatifYearFilter")) {
    const selectedNominatifYear = byId("nominatifYearFilter").value;
    byId("nominatifYearFilter").innerHTML = `<option value="all">Semua tahun</option>${years.map(item => `<option>${item}</option>`).join("")}`;
    if (selectedNominatifYear && [...byId("nominatifYearFilter").options].some(option => option.value === selectedNominatifYear)) {
      byId("nominatifYearFilter").value = selectedNominatifYear;
    }
  }
  if (byId("riskYearSelect")) {
    const selectedRiskYear = byId("riskYearSelect").value;
    const yearOptions = getAnalysisYearOptions(years);
    byId("riskYearSelect").innerHTML = yearOptions.map(item => `<option>${item}</option>`).join("");
    if (selectedRiskYear && [...byId("riskYearSelect").options].some(option => option.value === selectedRiskYear)) {
      byId("riskYearSelect").value = selectedRiskYear;
    }
  }
}

function getAnalysisYearOptions(sourceYears = []) {
  const currentYear = new Date().getFullYear();
  const rollingYears = Array.from({ length: 7 }, (_, index) => currentYear - index);
  return [...new Set([...sourceYears.map(Number), ...rollingYears].filter(Boolean))].sort((a, b) => b - a);
}

function updateGlobalFiltersForView(viewId) {
  const filters = document.querySelector(".filters");
  if (!filters) return;
  const config = {
    overview: ["search", "tax", "risk", "month", "year"],
    data: ["search", "tax", "risk", "month", "year"]
  };
  const active = config[viewId] || [];
  filters.classList.toggle("is-hidden", active.length === 0);
  filters.querySelectorAll("[data-filter-key]").forEach(label => {
    label.classList.toggle("is-hidden", !active.includes(label.dataset.filterKey));
  });
  filters.dataset.context = viewId;
}

function renderAll() {
  renderImport();
  renderMetrics();
  renderWpTable();
  renderRiskChart();
  renderOverviewCharts();
  renderPriority();
  renderSelects();
  renderRiskWorksheets();
  renderPotentialHistory();
  renderNominatif();
  renderCompliance();
  renderAudit();
  renderReports();
  renderLog();
}

function renderMetrics() {
  const rows = getFilteredWp();
  byId("mTotalWp").textContent = rows.length;
  byId("mNominatif").textContent = rows.filter(wp => wp.status === "Nominatif").length;
  byId("mSelisih").textContent = rupiah(rows.reduce((sum, wp) => {
    const hutangTahunan = getAnnualDebt(wp);
    return sum + Math.max(0, hutangTahunan - wp.pajakLapor * 0.05);
  }, 0));
  byId("mHutang").textContent = rupiah(rows.reduce((sum, wp) => sum + getAnnualDebt(wp), 0));
}

function renderRiskChart() {
  const rows = getFilteredWp();
  const counts = { Tinggi: 0, Sedang: 0, Rendah: 0 };
  rows.forEach(wp => {
    if (counts[wp.risiko] !== undefined) counts[wp.risiko] += 1;
  });
  const total = Math.max(1, rows.length);
  const maxCount = Math.max(1, ...Object.values(counts));
  const scaleMax = Math.max(5, Math.ceil(maxCount / 5) * 5);
  const axisLabels = [scaleMax, Math.round(scaleMax * 0.75), Math.round(scaleMax * 0.5), Math.round(scaleMax * 0.25), 0];
  const meta = {
    Tinggi: { color: "#dc2626", soft: "#fee2e2", label: "Risiko Tinggi" },
    Sedang: { color: "#d97706", soft: "#fef3c7", label: "Risiko Sedang" },
    Rendah: { color: "#0f766e", soft: "#ccfbf1", label: "Risiko Rendah" }
  };
  byId("riskChart").innerHTML = `
    <div class="risk-axis" aria-hidden="true">
      ${axisLabels.map(label => `<span>${label}</span>`).join("")}
    </div>
    <div class="risk-plot">
      <div class="risk-grid" aria-hidden="true">
        ${axisLabels.map(() => "<span></span>").join("")}
      </div>
      ${Object.entries(counts).map(([risk, count]) => {
        const percent = Math.round((count / total) * 100);
        const height = count ? Math.max(10, (count / scaleMax) * 100) : 2;
        return `
          <div class="risk-bar-item" style="--bar-height:${height}%;--bar-color:${meta[risk].color};--bar-soft:${meta[risk].soft}">
            <div class="risk-value"><strong>${count}</strong><small>WP</small></div>
            <div class="risk-bar-track">
              <div class="risk-bar-fill"></div>
            </div>
            <div class="risk-label">
              <span>${meta[risk].label}</span>
              <strong>${percent}%</strong>
            </div>
          </div>
        `;
      }).join("")}
    </div>
    <div class="risk-chart-caption">
      <span>Total data terfilter</span>
      <strong>${rows.length} WP</strong>
    </div>
  `;
}

function renderOverviewCharts() {
  const rows = getFilteredWp();
  renderComplianceChart(rows);
}

function renderComplianceChart(rows) {
  const groups = buildComplianceGroups(rows);
  const counts = {
    Patuh: groups.Patuh.length,
    Monitoring: groups.Monitoring.length,
    Nominatif: groups.Nominatif.length,
    Pemeriksaan: groups.Pemeriksaan.length
  };
  const total = Math.max(1, Object.values(counts).reduce((sum, count) => sum + count, 0));
  const colors = {
    Patuh: "#0f766e",
    Monitoring: "#2563eb",
    Nominatif: "#d97706",
    Pemeriksaan: "#dc2626"
  };
  const segments = Object.entries(counts);
  let current = 0;
  const gradient = segments.map(([status, count]) => {
    const start = current;
    current += (count / total) * 100;
    return `${colors[status]} ${start}% ${current}%`;
  }).join(", ");
  byId("complianceChart").innerHTML = `
    <div class="donut-chart" style="background: conic-gradient(${gradient})">
      <span>${rows.length}</span>
      <small>WP</small>
    </div>
    <div class="chart-legend">
      ${segments.map(([status, count]) => `
        <div><i style="background:${colors[status]}"></i><span>${status}</span><strong>${count}</strong></div>
      `).join("")}
    </div>
  `;
}

function renderPriority() {
  const rows = getFilteredWp()
    .map(wp => buildPriorityItem(wp))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || b.debt - a.debt)
    .slice(0, 5);
  byId("priorityList").innerHTML = rows.map(item => `
    <article class="priority-card">
      <div class="rowline">
        <strong>${item.wp.npwpd} - ${getBusinessName(item.wp)}</strong>
        <span class="badge risk-${item.risk}">${item.risk}</span>
      </div>
      <small>${item.wp.jenis} | Tunggakan ${rupiah(item.debt)} | ${item.potential} | Status ${item.status}</small>
    </article>
  `).join("") || "<p>Belum ada prioritas pengawasan pada filter ini.</p>";
}

function riskWeight(wp) {
  const latestRisk = getLatestRiskResult(wp.npwpd);
  return { Tinggi: 3, Sedang: 2, Rendah: 1 }[latestRisk?.risiko || wp.risiko] || 0;
}

function buildPriorityItem(wp) {
  const latestRisk = getLatestRiskResult(wp.npwpd);
  const latestPotential = getLatestPotentialResult(wp.npwpd);
  const nominatif = getNominatifItem(wp.npwpd);
  const debt = getAnnualDebt(wp, Number(wp.tahun) || null);
  const risk = latestRisk?.risiko || wp.risiko || "Rendah";
  const potential = latestPotential?.kategori || getEstimatedPotentialCategory(wp);
  const status = wp.lunas ? "Patuh / Lunas" : nominatif?.status || wp.status || "-";
  const riskScore = { Tinggi: 60, Sedang: 35, Rendah: 5 }[risk] || 0;
  const potentialScore = potential === "Potensi Besar" ? 25 : 0;
  const debtScore = isLargeDebt(debt) ? 20 : debt > 0 ? 10 : 0;
  const nominatifScore = nominatif && nominatif.status !== "LUNAS" ? 15 : 0;
  const auditScore = wp.status === "Pemeriksaan" ? 30 : 0;
  const paidPenalty = wp.lunas || wp.status === "Patuh" ? -100 : 0;
  return {
    wp,
    risk,
    potential,
    status,
    debt,
    score: riskScore + potentialScore + debtScore + nominatifScore + auditScore + paidPenalty
  };
}

function renderWpTable() {
  byId("wpTable").innerHTML = getFilteredWp().map(wp => `
    <tr>
      <td>${wp.npwpd}</td>
      <td><strong>${getBusinessName(wp)}</strong></td>
      <td>${wp.jenis}</td>
      <td>${rupiah(wp.omzetLapor)}</td>
      <td>${rupiah((wp.omzetLapor || 0) * 0.1)}</td>
      <td>${rupiah(wp.pajakLapor)}</td>
      <td>${rupiah(getAnnualDebt(wp))}</td>
      <td>${wp.tanggalPelunasan || "-"}</td>
      <td>${paymentStatusBadge(wp)} <span class="badge risk-${wp.risiko}">${wp.status}</span></td>
      <td>
        <div class="table-actions">
          <button class="ghost small" type="button" data-detail="${wp.npwpd}">Lihat Detail</button>
          <button class="danger small" type="button" data-delete-wp="${wp.npwpd}">Hapus</button>
        </div>
      </td>
    </tr>
  `).join("");
  document.querySelectorAll("[data-detail]").forEach(button => {
    button.addEventListener("click", () => openWpDetailPage(Number(button.dataset.detail)));
  });
  document.querySelectorAll("[data-delete-wp]").forEach(button => {
    button.addEventListener("click", () => deleteWpData(Number(button.dataset.deleteWp)));
  });
}

function deleteWpData(npwpd) {
  const wp = state.wp.find(item => item.npwpd === npwpd) || state.dataRaw.find(item => item.npwpd === npwpd);
  if (!wp) {
    toast("Data WP tidak ditemukan");
    return;
  }
  const name = getBusinessName(wp);
  const confirmed = confirm(`Hapus semua data ${name} (${npwpd}) dari pusat data?`);
  if (!confirmed) return;
  state.wp = state.wp.filter(item => item.npwpd !== npwpd);
  state.dataRaw = state.dataRaw.filter(item => item.npwpd !== npwpd);
  state.importBuffer = state.importBuffer.filter(item => item.npwpd !== npwpd);
  state.riskWorksheets = (state.riskWorksheets || []).filter(item => item.npwpd !== npwpd);
  state.potentialTests = (state.potentialTests || []).filter(item => item.npwpd !== npwpd);
  state.nominatif = (state.nominatif || []).filter(item => item.npwpd !== npwpd);
  state.audit = (state.audit || []).filter(item => item.npwpd !== npwpd);
  state.calls = (state.calls || []).filter(item => item.npwpd !== npwpd);
  if (activeDetailNpwpd === npwpd) activeDetailNpwpd = null;
  log("HAPUS_DATA_WP", `${name} (${npwpd}) dihapus dari pusat data`);
  saveState();
  renderAll();
  toast("Data WP berhasil dihapus");
}

function paymentStatusBadge(wp) {
  return wp.lunas ? `<span class="badge paid-badge">LUNAS</span>` : "";
}

function renderSelects() {
  const selectedRisk = byId("riskWpSelect").value;
  const selectedPotential = byId("potentialWpSelect").value;
  const selectedCompliance = byId("complianceWpSelect").value;
  const allWp = getAllImportedWp();
  const options = allWp.map(wp => `<option value="${wp.npwpd}">${wp.npwpd} - ${getBusinessName(wp)}</option>`).join("");
  byId("riskWpSelect").innerHTML = options;
  byId("potentialWpSelect").innerHTML = options;
  byId("complianceWpSelect").innerHTML = options;
  if (selectedRisk && allWp.some(wp => String(wp.npwpd) === selectedRisk)) byId("riskWpSelect").value = selectedRisk;
  if (selectedPotential && allWp.some(wp => String(wp.npwpd) === selectedPotential)) byId("potentialWpSelect").value = selectedPotential;
  if (selectedCompliance && allWp.some(wp => String(wp.npwpd) === selectedCompliance)) byId("complianceWpSelect").value = selectedCompliance;
  fillRiskTimeInputs();
  fillPotentialPeriodInputs();
}

function fillPotentialPeriodInputs(forceDefault = false) {
  const wp = state.wp.find(item => item.npwpd === Number(byId("potentialWpSelect")?.value));
  if (!wp) return;
  const shouldForceDefault = forceDefault === true || forceDefault?.type === "change";
  if (byId("potentialCalcMonth") && (shouldForceDefault || !byId("potentialCalcMonth").value)) {
    byId("potentialCalcMonth").value = wp.bulan || "Januari";
  }
  if (byId("potentialCalcYear") && wp.tahun && (shouldForceDefault || !byId("potentialCalcYear").value) && [...byId("potentialCalcYear").options].some(option => option.value === String(wp.tahun))) {
    byId("potentialCalcYear").value = wp.tahun;
  }
}

function getAllImportedWp() {
  const map = new Map();
  [...state.wp, ...state.dataRaw, ...state.importBuffer].forEach(row => {
    if (!row?.npwpd) return;
    const existing = map.get(row.npwpd) || {};
    map.set(row.npwpd, { ...existing, ...row });
  });
  return [...map.values()].sort((a, b) => Number(a.npwpd) - Number(b.npwpd));
}

function getWpForAnalysis(npwpd) {
  let wp = state.wp.find(item => item.npwpd === npwpd);
  if (wp) return wp;
  const imported = [...state.importBuffer, ...state.dataRaw].find(item => item.npwpd === npwpd);
  if (!imported) return null;
  wp = { ...imported };
  state.wp.push(wp);
  return wp;
}

function renderImport() {
  if (!byId("importStatus") || !byId("importPreview")) return;
  const rows = state.importBuffer.length ? state.importBuffer : state.dataRaw;
  byId("importStatus").innerHTML = `
    <span class="badge risk-${state.importBuffer.length ? "Rendah" : "Sedang"}">${state.importBuffer.length ? "Data Siap Digunakan" : "Belum Ada Tarikan"}</span>
    <p>Data tarikan aktif: <strong>${state.importBuffer.length}</strong> baris</p>
    <p>Data hasil import: <strong>${state.dataRaw.length}</strong> baris</p>
    <p>${state.importBuffer.length ? "Data sudah masuk preview dan siap divalidasi." : "Pilih file CSV lalu klik Import Data."}</p>
  `;
  byId("importPreview").innerHTML = rows.slice(0, 10).map(row => `
    <tr>
      <td>${row.npwpd}</td>
      <td><strong>${getBusinessName(row)}</strong></td>
      <td>${row.jenis}</td>
      <td>${row.bulan}</td>
      <td>${row.tahun}</td>
      <td>${rupiah(row.omzetLapor)}</td>
      <td>${rupiah(row.pajakLapor)}</td>
      <td>${row.statusBayar}</td>
      <td>${rupiah(row.hutang)}</td>
    </tr>
  `).join("") || `<tr><td colspan="9">Belum ada data tarikan.</td></tr>`;
}

function calculateRisk() {
  const npwpd = Number(byId("riskWpSelect").value);
  const wp = getWpForAnalysis(npwpd);
  if (!wp) {
    toast("Data WP belum ditemukan");
    return;
  }
  const analysisYear = getSelectedRiskYear(wp);
  const timeData = getRiskTimeData(wp, analysisYear);
  byId("ind1").value = timeData.notReportedMonths;
  byId("ind2").value = timeData.latePaymentMonths;
  const inputs = [
    timeData.notReportedMonths,
    timeData.latePaymentMonths,
    ...["ind3", "ind4", "ind5", "ind6"].map(id => Number(byId(id).value || 0))
  ];
  const weights = [0.1, 0.15, 0.15, 0.15, 0.2, 0.25];
  const worksheet = buildRiskWorksheet(wp, inputs, weights, byId("officerInput").value || "Admin", timeData, analysisYear);
  const score = worksheet.skorTotal;
  const risk = worksheet.risiko;
  const officer = byId("officerInput").value || "Admin";
  wp.risiko = risk;
  wp.status = risk === "Rendah" ? "Patuh" : "Nominatif";
  worksheet.status = wp.status;
  state.riskWorksheets.unshift(worksheet);
  log("ANALISIS_RISIKO", `${getBusinessName(wp)} dianalisis dengan skor ${score.toFixed(2)}`, officer);
  saveState();
  byId("riskResult").innerHTML = `
    <div class="risk-result-top">
      <span class="badge risk-${risk}">${risk}</span>
      <div class="score">${score.toFixed(2)}</div>
      <small>Total Skor Risiko</small>
    </div>
    <div class="risk-result-summary">
      <div><span>Nama WP</span><strong>${getBusinessName(wp)}</strong></div>
      <div><span>NPWPD</span><strong>${wp.npwpd}</strong></div>
      <div><span>Tahun Pajak</span><strong>${analysisYear}</strong></div>
      <div><span>Status</span><strong>${wp.status}</strong></div>
    </div>
    <p class="risk-result-note">Skor akhir dihitung dari total <strong>Skala Risiko x Bobot</strong>. Klasifikasi: &lt; 2,25 rendah; &lt; 3,5 sedang; ≥ 3,5 tinggi.</p>
    <div class="risk-calculation compact-risk-list">
      <div class="mini-head">
        <span>Indikator</span>
        <span>Skor</span>
      </div>
      ${worksheet.details.map(row => `
        <div>
          <span><strong>${row.no}. ${row.indikator}</strong><small>${row.uraian}</small></span>
          <strong>${row.skalaRisiko} x ${formatPercent(row.bobot)} = ${row.skorAkhir.toFixed(2)}</strong>
        </div>
      `).join("")}
    </div>
  `;
  toast("Analisis risiko tersimpan");
  renderAll();
}

function buildRiskWorksheet(wp, inputs, weights, officer, timeData = {}, analysisYear = wp.tahun) {
  const labels = [
    "Ketepatan waktu pelaporan",
    "Ketepatan waktu pembayaran",
    "Kepemilikan pencatatan/pembukuan",
    "Tren omzet",
    "Data pembanding pihak ketiga",
    "Riwayat pengawasan/pemeriksaan"
  ];
  const details = labels.map((label, index) => buildRiskDetail(index, label, inputs[index], weights[index], timeData));
  const score = details.reduce((sum, item) => sum + item.skorAkhir, 0);
  const risk = classifyRisk(score);
  return {
    id: `KR-${Date.now()}`,
    tanggal: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
    npwpd: wp.npwpd,
    nama: getBusinessName(wp),
    jenis: wp.jenis,
    tahun: analysisYear,
    petugas: officer,
    skorTotal: Number(score.toFixed(2)),
    risiko: risk,
    status: wp.status,
    details
  };
}

function buildRiskDetail(index, label, input, bobot, timeData = {}) {
  const isTimeIndicator = index < 2;
  const percentage = isTimeIndicator ? input / 12 : scaleToPercentage(input);
  const scale = isTimeIndicator ? percentageToScale(percentage) : clampScale(input);
  const row = {
    no: index + 1,
    indikator: label,
    uraian: buildRiskNarrative(index, input, scale, timeData),
    inputData: isTimeIndicator ? `${input} bulan` : input,
    persentaseRisiko: `${Math.round(percentage * 100)}%`,
    skalaRisiko: scale,
    bobot,
    skorAkhir: Number((scale * bobot).toFixed(2))
  };
  row.rumus = `${scale} x ${formatPercent(bobot)} = ${row.skorAkhir.toFixed(2)}`;
  return row;
}

function percentageToScale(percentage) {
  if (percentage <= 0) return 1;
  if (percentage <= 0.25) return 2;
  if (percentage <= 0.5) return 3;
  if (percentage <= 0.75) return 4;
  return 5;
}

function clampScale(value) {
  return Math.min(5, Math.max(1, Number(value) || 1));
}

function scaleToPercentage(scale) {
  return (clampScale(scale) - 1) / 4;
}

function classifyRisk(score) {
  if (score < 2.25) return "Rendah";
  if (score < 3.5) return "Sedang";
  return "Tinggi";
}

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

function buildRiskNarrative(index, input, scale, timeData = {}) {
  if (index === 0) {
    const source = timeData.reportSource ? ` berdasarkan ${timeData.reportSource}` : "";
    return input > 0 ? `WP tidak melakukan pelaporan selama ${input} bulan${source}` : `WP melakukan pelaporan tepat waktu selama 12 bulan${source}`;
  }
  if (index === 1) {
    const source = timeData.paymentSource ? ` berdasarkan ${timeData.paymentSource}` : "";
    return input > 0 ? `WP terlambat melakukan pembayaran selama ${input} bulan${source}` : `WP melakukan pembayaran tepat waktu selama 12 bulan${source}`;
  }
  if (index === 2) {
    if (scale >= 4) return "Belum terdapat informasi pembukuan";
    if (scale === 3) return "Informasi pembukuan belum lengkap";
    return "Informasi pembukuan tersedia dan memadai";
  }
  if (index === 3) {
    if (scale >= 4) return "Tren omzet berada pada kategori flat";
    if (scale === 3) return "Tren omzet berada pada kategori semi flat";
    return "Tren omzet berada pada kategori wajar";
  }
  if (index === 4) {
    if (scale >= 4) return "Data pembanding pihak ketiga belum diperoleh";
    if (scale === 3) return "Data pembanding pihak ketiga belum lengkap";
    return "Data pembanding pihak ketiga mendukung kewajaran pelaporan";
  }
  if (scale >= 4) return "WP memiliki riwayat pengawasan atau pemeriksaan signifikan";
  if (scale === 3) return "WP pernah masuk pengawasan dengan anomali ringan";
  return "WP belum pernah masuk pengawasan atau pemeriksaan signifikan";
}

function fillRiskTimeInputs(shouldSyncYear = false) {
  const wp = getWpForAnalysis(Number(byId("riskWpSelect")?.value));
  if (!wp || !byId("ind1") || !byId("ind2")) return;
  if (shouldSyncYear) syncRiskYearToWp(wp);
  const timeData = getRiskTimeData(wp, getSelectedRiskYear(wp));
  byId("ind1").value = timeData.notReportedMonths;
  byId("ind2").value = timeData.latePaymentMonths;
}

function syncRiskYearToWp(wp) {
  const select = byId("riskYearSelect");
  if (!select || !wp?.tahun) return;
  if ([...select.options].some(option => option.value === String(wp.tahun))) select.value = wp.tahun;
}

function getSelectedRiskYear(wp) {
  return Number(byId("riskYearSelect")?.value || wp?.tahun || new Date().getFullYear());
}

function getRiskTimeData(wp, analysisYear = getSelectedRiskYear(wp)) {
  const rows = [...state.dataRaw, ...state.importBuffer, ...state.wp].filter(row => row.npwpd === wp.npwpd && Number(row.tahun) === Number(analysisYear));
  const monthlyRows = rows.filter(row => row.bulan);
  const reportedMonths = new Set(monthlyRows.filter(row => Number(row.omzetLapor || row.pajakLapor) > 0).map(row => row.bulan)).size;
  const notReportedFromRows = monthlyRows.length ? Math.max(0, 12 - reportedMonths) : null;
  const lateFromRows = rows.length ? rows.filter(row => isLatePayment(row.statusBayar || row.histori)).length : null;
  const notReportedMonths = clampMonthCount(
    notReportedFromRows ??
    wp.bulanTidakLapor ??
    extractMonthCount(wp.statusLapor) ??
    extractMonthCount(wp.historiLapor) ??
    0
  );
  const latePaymentMonths = clampMonthCount(
    lateFromRows ??
    wp.bulanTelatBayar ??
    extractMonthCount(wp.histori) ??
    extractMonthCount(wp.statusBayar) ??
    0
  );
  return {
    notReportedMonths,
    latePaymentMonths,
    reportSource: monthlyRows.length ? `data import/riwayat lapor tahun ${analysisYear}` : `data WP tahun ${analysisYear}`,
    paymentSource: rows.length ? `data import/riwayat bayar tahun ${analysisYear}` : `histori pembayaran tahun ${analysisYear}`
  };
}

function isLatePayment(value) {
  const text = String(value || "").toLowerCase();
  return text.includes("telat") || text.includes("terlambat") || text.includes("belum bayar");
}

function extractMonthCount(text) {
  const match = String(text || "").match(/(\d+)\s*bulan/i);
  return match ? Number(match[1]) : 0;
}

function clampMonthCount(value) {
  return Math.min(12, Math.max(0, Number(value) || 0));
}

function renderRiskWorksheets() {
  const rows = state.riskWorksheets || [];
  byId("riskWorksheetTable").innerHTML = rows.map((item, index) => `
    <tr>
      <td>${item.tanggal}</td>
      <td>${item.npwpd}</td>
      <td><strong>${getBusinessName(item.npwpd)}</strong></td>
      <td>${item.petugas}</td>
      <td>${Number(item.skorTotal).toFixed(2)}</td>
      <td><span class="badge risk-${item.risiko}">${item.risiko}</span></td>
      <td>${item.status}</td>
      <td>
        <div class="table-actions">
          <button class="ghost small" type="button" data-risk-detail="${getRiskWorksheetKey(item, index)}">Lihat Detail</button>
          <button class="primary small" type="button" data-risk-pdf="${getRiskWorksheetKey(item, index)}">Download PDF</button>
          <button class="danger small" type="button" data-risk-delete="${getRiskWorksheetKey(item, index)}">Hapus</button>
        </div>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="8">Belum ada kertas kerja. Klik "Hitung & Simpan Analisis" untuk membuat hasil.</td></tr>`;
  document.querySelectorAll("[data-risk-detail]").forEach(button => {
    button.addEventListener("click", () => showRiskWorksheetDetail(button.dataset.riskDetail));
  });
  document.querySelectorAll("[data-risk-pdf]").forEach(button => {
    button.addEventListener("click", () => downloadRiskWorksheetPdf(button.dataset.riskPdf));
  });
  document.querySelectorAll("[data-risk-delete]").forEach(button => {
    button.addEventListener("click", () => deleteRiskWorksheet(button.dataset.riskDelete));
  });
}

function calculatePotential() {
  const npwpd = Number(byId("potentialWpSelect").value);
  const wp = state.wp.find(item => item.npwpd === npwpd);
  const bulanUji = byId("potentialCalcMonth")?.value || wp.bulan || "Januari";
  const tahunUji = Number(byId("potentialCalcYear")?.value || wp.tahun || new Date().getFullYear());
  const dailyCustomers = Number(byId("dailyCustomers").value);
  const minPayment = Number(byId("minPayment").value);
  const activeDays = Number(byId("activeDays").value);
  const taxRate = Number(byId("taxRate").value);
  const omzetHarian = dailyCustomers * minPayment;
  const omzetBulanan = omzetHarian * activeDays;
  const potensiPajak = omzetBulanan * (taxRate / 100);
  const selisih = potensiPajak - wp.pajakLapor;
  const kategori = selisih > 1000000 ? "Potensi Besar" : "Normal";
  if (selisih > 0) wp.hutang = Math.round(Math.max(wp.hutang, selisih));
  state.potentialTests.unshift({
    id: `UP-${Date.now()}`,
    tanggal: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
    npwpd: wp.npwpd,
    nama: getBusinessName(wp),
    bulan: bulanUji,
    tahun: tahunUji,
    dailyCustomers,
    minPayment,
    activeDays,
    taxRate,
    omzetHarian,
    omzetBulanan,
    potensiPajak,
    pajakLapor: wp.pajakLapor,
    selisih,
    kategori,
    status: kategori === "Potensi Besar" ? "Potensi Besar / indikasi kurang bayar" : "Normal / monitoring"
  });
  const riskAfterPotential = getLatestRiskResult(wp.npwpd)?.risiko || wp.risiko || "Rendah";
  if (kategori === "Normal" && !getWpResponse(wp).refuses) {
    wp.status = riskAfterPotential === "Rendah" ? "Patuh" : "Monitoring";
  }
  log("UJI_POTENSI", `${getBusinessName(wp)}: ${kategori}, selisih ${rupiah(selisih)}`);
  saveState();
  byId("potentialResult").innerHTML = `
    <span class="badge risk-${kategori === "Potensi Besar" ? "Tinggi" : "Rendah"}">${kategori}</span>
    <p>Omzet harian: <strong>${rupiah(omzetHarian)}</strong></p>
    <p>Omzet bulanan: <strong>${rupiah(omzetBulanan)}</strong></p>
    <p>Potensi pajak: <strong>${rupiah(potensiPajak)}</strong></p>
    <p>Selisih dari pajak lapor: <strong>${rupiah(selisih)}</strong></p>
    <p>Periode uji: <strong>${bulanUji} ${tahunUji}</strong></p>
    <p>Status: <strong>${kategori === "Potensi Besar" ? "Potensi Besar / indikasi kurang bayar" : "Normal / monitoring"}</strong></p>
  `;
  toast("Uji potensi dihitung");
  renderAll();
}

function renderPotentialHistory() {
  const rows = getFilteredPotentialTests();
  byId("potentialHistory").innerHTML = rows.map((item, index) => `
    <article class="case-card">
      <div class="rowline">
        <strong>${item.npwpd} - ${getBusinessName(item.npwpd)}</strong>
        <span class="badge risk-${item.kategori === "Potensi Besar" ? "Tinggi" : "Rendah"}">${item.kategori}</span>
      </div>
      <small>${item.tanggal} | Periode ${getPotentialPeriod(item)} | Potensi ${rupiah(item.potensiPajak)} | Selisih ${rupiah(item.selisih)} | ${item.status}</small>
      <small class="${item.verified ? "verified-info" : "warning-info"}">${getPotentialVerificationText(item)}</small>
      ${item.verified ? "" : `<div class="verification-actions">
        <input class="potential-verifier" data-potential-verifier="${getPotentialTestKey(item, index)}" type="text" placeholder="Nama petugas verifikasi" value="${item.verifiedBy || ""}" />
        <button class="primary small" type="button" data-potential-verify="${getPotentialTestKey(item, index)}">Verifikasi Benar</button>
        <button class="ghost small" type="button" data-potential-correct="${getPotentialTestKey(item, index)}">Perbaiki Data</button>
      </div>`}
      <div class="table-actions">
        <button class="ghost small" type="button" data-potential-detail="${getPotentialTestKey(item, index)}">Lihat Detail</button>
        <button class="primary small" type="button" data-potential-pdf="${getPotentialTestKey(item, index)}">Download PDF</button>
        <button class="danger small" type="button" data-potential-delete="${getPotentialTestKey(item, index)}">Hapus</button>
      </div>
    </article>
  `).join("") || "<p>Belum ada uji potensi pada periode ini.</p>";
  document.querySelectorAll("[data-potential-detail]").forEach(button => {
    button.addEventListener("click", () => showPotentialDetail(button.dataset.potentialDetail));
  });
  document.querySelectorAll("[data-potential-delete]").forEach(button => {
    button.addEventListener("click", () => deletePotentialTest(button.dataset.potentialDelete));
  });
  document.querySelectorAll("[data-potential-pdf]").forEach(button => {
    button.addEventListener("click", () => downloadPotentialDetailPdf(button.dataset.potentialPdf));
  });
  document.querySelectorAll("[data-potential-verify]").forEach(button => {
    button.addEventListener("click", () => verifyPotentialTest(button.dataset.potentialVerify));
  });
  document.querySelectorAll("[data-potential-correct]").forEach(button => {
    button.addEventListener("click", () => correctPotentialTest(button.dataset.potentialCorrect));
  });
}

function getPotentialTestKey(item, index) {
  return item.id || `ROW-${index}`;
}

function getPotentialTestByKey(key) {
  if (String(key || "").startsWith("ROW-")) {
    return getFilteredPotentialTests()[Number(String(key).replace("ROW-", ""))];
  }
  return (state.potentialTests || []).find(item => String(item.id) === String(key));
}

function getPotentialVerificationText(item) {
  if (item.correctedBy) return `Data diperbaiki oleh ${item.correctedBy} pada ${item.correctedAt || "-"}`;
  if (item.verified) return `Sudah diverifikasi oleh ${item.verifiedBy || "-"} pada ${item.verifiedAt || "-"}`;
  return "Belum diverifikasi";
}

function showPotentialDetail(key) {
  const item = getPotentialTestByKey(key);
  if (!item) {
    toast("Data uji potensi tidak ditemukan");
    return;
  }
  const wp = state.wp.find(row => row.npwpd === item.npwpd);
  byId("detailTitle").textContent = `Rekap Uji Potensi - ${getBusinessName(item.npwpd)}`;
  byId("detailBody").innerHTML = potentialDetailMarkup(item, wp);
  byId("detailModal").classList.add("show");
  byId("detailModal").setAttribute("aria-hidden", "false");
}

function potentialDetailMarkup(item, wp = state.wp.find(row => row.npwpd === item.npwpd)) {
  const dailyCustomers = item.dailyCustomers ?? "-";
  const minPayment = item.minPayment ?? "-";
  const activeDays = item.activeDays ?? "-";
  const taxRate = item.taxRate ?? 10;
  const omzetHarian = item.omzetHarian ?? (Number(item.dailyCustomers || 0) * Number(item.minPayment || 0));
  return `
    <section class="potential-detail-summary">
      <div class="summary-block">
        <h3>Informasi WP</h3>
        <div class="summary-list">
          <div><span>NPWPD</span><strong>${htmlEscape(item.npwpd)}</strong></div>
          <div><span>Nama Objek Pajak</span><strong>${htmlEscape(getBusinessName(item.npwpd))}</strong></div>
          <div><span>Jenis Pajak</span><strong>${htmlEscape(wp?.jenis || "-")}</strong></div>
          <div><span>Periode Uji</span><strong>${htmlEscape(getPotentialPeriod(item))}</strong></div>
        </div>
      </div>

      <div class="summary-block">
        <h3>Perhitungan Uji Potensi</h3>
        <div class="calc-list">
          <div><span>Konsumen / Hari</span><strong>${htmlEscape(dailyCustomers)}</strong></div>
          <div><span>Bayar Minimal</span><strong>${minPayment === "-" ? "-" : rupiah(minPayment)}</strong></div>
          <div><span>Hari Aktif / Bulan</span><strong>${htmlEscape(activeDays)}</strong></div>
          <div><span>Omzet Bulanan</span><strong>${htmlEscape(dailyCustomers)} x ${minPayment === "-" ? "-" : rupiah(minPayment)} x ${htmlEscape(activeDays)} = ${rupiah(item.omzetBulanan || 0)}</strong></div>
          <div><span>Potensi Pajak</span><strong>${rupiah(item.omzetBulanan || 0)} x ${htmlEscape(taxRate)}% = ${rupiah(item.potensiPajak || 0)}</strong></div>
          <div><span>Selisih</span><strong>${rupiah(item.potensiPajak || 0)} - ${rupiah(item.pajakLapor || 0)} = ${rupiah(item.selisih || 0)}</strong></div>
        </div>
      </div>

      <div class="summary-block">
        <h3>Hasil</h3>
        <div class="summary-list">
          <div><span>Kategori</span><strong><span class="badge risk-${item.kategori === "Potensi Besar" ? "Tinggi" : "Rendah"}">${htmlEscape(item.kategori || "-")}</span></strong></div>
          <div><span>Status</span><strong>${htmlEscape(item.status || "-")}</strong></div>
          <div><span>Status Verifikasi</span><strong>${htmlEscape(getPotentialVerificationText(item))}</strong></div>
        </div>
      </div>
    </section>
  `;
}

function verifyPotentialTest(key) {
  const item = getPotentialTestByKey(key);
  if (!item) {
    toast("Data uji potensi tidak ditemukan");
    return;
  }
  const officer = document.querySelector(`.potential-verifier[data-potential-verifier="${key}"]`)?.value.trim();
  if (!officer) {
    toast("Isi nama petugas verifikasi");
    return;
  }
  item.verified = true;
  item.verifiedBy = officer;
  item.verifiedAt = new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
  item.verificationStatus = "Data benar";
  log("VERIFIKASI_UJI_POTENSI", `${getBusinessName(item.npwpd)} diverifikasi oleh ${officer}`);
  saveState();
  renderAll();
  toast("Data uji potensi sudah diverifikasi");
}

function correctPotentialTest(key) {
  const item = getPotentialTestByKey(key);
  if (!item) {
    toast("Data uji potensi tidak ditemukan");
    return;
  }
  const officer = document.querySelector(`.potential-verifier[data-potential-verifier="${key}"]`)?.value.trim();
  if (!officer) {
    toast("Isi nama petugas sebelum memperbaiki data");
    return;
  }
  const customersInput = prompt("Masukkan konsumen/hari yang benar", Math.round(item.dailyCustomers || 0));
  if (customersInput === null) return;
  const minPaymentInput = prompt("Masukkan bayar minimal yang benar", Math.round(item.minPayment || 0));
  if (minPaymentInput === null) return;
  const activeDaysInput = prompt("Masukkan hari aktif/bulan yang benar", Math.round(item.activeDays || 0));
  if (activeDaysInput === null) return;
  const dailyCustomers = Math.max(0, Number(customersInput) || 0);
  const minPayment = Math.max(0, Number(minPaymentInput) || 0);
  const activeDays = Math.max(0, Number(activeDaysInput) || 0);
  const rate = Math.max(0, Number(item.taxRate || 10));
  const omzetHarian = dailyCustomers * minPayment;
  const omzetBulanan = omzetHarian * activeDays;
  const potensiPajak = omzetBulanan * (rate / 100);
  const selisih = potensiPajak - (item.pajakLapor || 0);
  item.dailyCustomers = dailyCustomers;
  item.minPayment = minPayment;
  item.activeDays = activeDays;
  item.taxRate = rate;
  item.omzetHarian = omzetHarian;
  item.omzetBulanan = omzetBulanan;
  item.potensiPajak = potensiPajak;
  item.selisih = selisih;
  item.kategori = selisih > 1000000 ? "Potensi Besar" : "Normal";
  item.status = item.kategori === "Potensi Besar" ? "Potensi Besar / indikasi kurang bayar" : "Normal / monitoring";
  item.verified = true;
  item.verifiedBy = officer;
  item.verifiedAt = new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
  item.verificationStatus = "Data sudah diperbaiki dan diverifikasi";
  item.correctedBy = officer;
  item.correctedAt = item.verifiedAt;
  log("PERBAIKAN_UJI_POTENSI", `${getBusinessName(item.npwpd)} diperbaiki oleh ${officer}`);
  saveState();
  renderAll();
  toast("Data uji potensi diperbaiki dan sudah diverifikasi");
}

function downloadPotentialDetailPdf(key) {
  const item = getPotentialTestByKey(key);
  if (!item) {
    toast("Data uji potensi tidak ditemukan");
    return;
  }
  const wp = state.wp.find(row => row.npwpd === item.npwpd);
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Rekap Uji Potensi ${htmlEscape(item.npwpd)}</title>
        <style>
          @page { size: A4; margin: 14mm; }
          body { font-family: Arial, sans-serif; color: #111827; margin: 0; font-size: 11px; }
          header { border-bottom: 3px solid #1d4ed8; padding-bottom: 10px; margin-bottom: 12px; }
          h1 { margin: 0; font-size: 20px; color: #1d4ed8; }
          h2, h3 { margin: 12px 0 6px; color: #1d4ed8; font-size: 13px; }
          p { margin: 4px 0; color: #4b5563; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 10px; page-break-inside: avoid; }
          th, td { border: 1px solid #cbd5e1; padding: 6px; text-align: left; vertical-align: top; }
          th { width: 32%; background: #dbeafe; }
          .badge { display: inline-block; padding: 3px 7px; border-radius: 999px; background: #dbeafe; color: #1d4ed8; font-weight: 700; }
        </style>
      </head>
      <body>
        <header>
          <h1>Rekap Detail Uji Potensi</h1>
          <p>NPWPD ${htmlEscape(item.npwpd)} - ${htmlEscape(getBusinessName(item.npwpd))}</p>
          <p>Dicetak: ${new Date().toLocaleString("id-ID")}</p>
        </header>
        ${potentialDetailPdfMarkup(item, wp)}
        <script>window.onload=()=>window.print()</script>
      </body>
    </html>
  `;
  const win = window.open("", "_blank");
  if (!win) {
    toast("Popup diblokir. Izinkan popup untuk download PDF.");
    return;
  }
  win.document.write(html);
  win.document.close();
  log("DOWNLOAD_UJI_POTENSI_PDF", `${getBusinessName(item.npwpd)} dibuka untuk cetak PDF`);
  renderLog();
}

function potentialDetailPdfMarkup(item, wp) {
  const dailyCustomers = item.dailyCustomers ?? "-";
  const minPayment = item.minPayment ?? "-";
  const activeDays = item.activeDays ?? "-";
  const taxRate = item.taxRate ?? 10;
  return `
    ${detailPdfSection("Informasi WP", [
      ["NPWPD", htmlEscape(item.npwpd)],
      ["Nama Objek Pajak", htmlEscape(getBusinessName(item.npwpd))],
      ["Jenis Pajak", htmlEscape(wp?.jenis || "-")],
      ["Periode Uji", htmlEscape(getPotentialPeriod(item))]
    ])}
    ${detailPdfSection("Perhitungan", [
      ["Konsumen / Hari", htmlEscape(dailyCustomers)],
      ["Bayar Minimal", minPayment === "-" ? "-" : rupiah(minPayment)],
      ["Hari Aktif / Bulan", htmlEscape(activeDays)],
      ["Omzet Bulanan", `${htmlEscape(dailyCustomers)} x ${minPayment === "-" ? "-" : rupiah(minPayment)} x ${htmlEscape(activeDays)} = ${rupiah(item.omzetBulanan || 0)}`],
      ["Potensi Pajak", `${rupiah(item.omzetBulanan || 0)} x ${htmlEscape(taxRate)}% = ${rupiah(item.potensiPajak || 0)}`],
      ["Selisih", `${rupiah(item.potensiPajak || 0)} - ${rupiah(item.pajakLapor || 0)} = ${rupiah(item.selisih || 0)}`]
    ])}
    ${detailPdfSection("Hasil", [
      ["Kategori", htmlEscape(item.kategori || "-")],
      ["Status", htmlEscape(item.status || "-")],
      ["Status Verifikasi", htmlEscape(getPotentialVerificationText(item))]
    ])}
  `;
}

function deletePotentialTest(key) {
  const item = getPotentialTestByKey(key);
  if (!item) {
    toast("Data uji potensi tidak ditemukan");
    return;
  }
  const confirmed = confirm(`Hapus data uji potensi ${getBusinessName(item.npwpd)} periode ${getPotentialPeriod(item)}?`);
  if (!confirmed) return;
  if (item.id) {
    state.potentialTests = (state.potentialTests || []).filter(row => row.id !== item.id);
  } else {
    const targetIndex = state.potentialTests.indexOf(item);
    if (targetIndex >= 0) state.potentialTests.splice(targetIndex, 1);
  }
  log("HAPUS_UJI_POTENSI", `${getBusinessName(item.npwpd)} periode ${getPotentialPeriod(item)} dihapus`);
  saveState();
  renderAll();
  toast("Data uji potensi dihapus");
}

function getPotentialPeriod(item) {
  const wp = state.wp.find(row => row.npwpd === item.npwpd);
  return `${item.bulan || wp?.bulan || "-"} ${item.tahun || wp?.tahun || "-"}`;
}

function getFilteredPotentialTests() {
  const month = byId("potentialMonthFilter")?.value || "all";
  const year = byId("potentialYearFilter")?.value || "all";
  return (state.potentialTests || []).filter(item => {
    const wp = state.wp.find(row => row.npwpd === item.npwpd);
    const itemMonth = item.bulan || wp?.bulan || "";
    const itemYear = item.tahun || wp?.tahun || "";
    const matchMonth = month === "all" || itemMonth === month;
    const matchYear = year === "all" || String(itemYear) === String(year);
    return matchMonth && matchYear;
  });
}

function renderNominatif() {
  const selectedYear = getNominatifYearFilter();
  const rows = state.nominatif.filter(item => selectedYear === "all" || String(item.tahun || "") === String(selectedYear));
  byId("nominatifList").innerHTML = rows.map(item => {
    const wp = state.wp.find(row => row.npwpd === item.npwpd);
    const itemYear = Number(item.tahun || wp?.tahun) || null;
    const currentUnderpaidMonths = wp ? getUnderpaidMonths(wp, itemYear) : 0;
    const currentDebt = wp ? getAnnualDebt(wp, itemYear) : Number(item.hutang || 0);
    const displayReason = wp
      ? `Memenuhi 3 kriteria tahun ${item.tahun || itemYear || "-"}: risiko ${(item.risiko || wp.risiko || "-").toLowerCase()}, potensi pajak tinggi, dan kurang bayar ${currentUnderpaidMonths} bulan dengan nominal ${rupiah(currentDebt)}`
      : item.alasan;
    return `
      <article class="case-card">
        <div class="rowline">
          <strong>${item.npwpd} - ${wp ? getBusinessName(wp) : "WP"}</strong>
          <span>${wp ? paymentStatusBadge(wp) : ""} <span class="badge risk-${item.status === "LUNAS" ? "Rendah" : wp?.risiko || "Sedang"}">${item.status}</span></span>
        </div>
        <small>Periode ${item.tahun || "-"} | ${displayReason}</small>
        <div class="criteria-grid">
          <span>Risiko: <strong>${item.risiko || wp?.risiko || "-"}</strong></span>
          <span>Potensi: <strong>${item.potensi || "-"}</strong></span>
          <span>Hutang: <strong>${rupiah(currentDebt)}</strong></span>
          <span>Bulan Kurang Bayar: <strong>${currentUnderpaidMonths} bulan</strong></span>
        </div>
        ${renderPaymentCorrection(item, wp)}
        <div class="nominatif-actions">
          <label>
            Tanggal Panggil
            <input class="nom-date" data-npwpd="${item.npwpd}" type="date" value="${item.tanggal || ""}" />
          </label>
          <label>
            Hasil Klarifikasi
            <select class="nom-result" data-npwpd="${item.npwpd}">
              <option value="Menunggu" ${item.hasil === "Menunggu" || item.hasil === "-" ? "selected" : ""}>Menunggu Klarifikasi</option>
              <option value="Bayar" ${item.hasil === "Bayar" ? "selected" : ""}>WP mengakui dan bayar</option>
              <option value="Tidak Bayar" ${item.hasil === "Tidak Bayar" ? "selected" : ""}>WP tidak mau bayar</option>
              <option value="Monitoring" ${item.hasil === "Monitoring" ? "selected" : ""}>Lanjut monitoring</option>
            </select>
          </label>
          <button class="ghost small" type="button" data-nom-call="${item.npwpd}">Panggil Klarifikasi</button>
          <button class="primary small" type="button" data-nom-save="${item.npwpd}">Simpan Klarifikasi</button>
        </div>
      </article>
    `;
  }).join("") || "<p>Belum ada WP yang memenuhi 3 kriteria pengawasan. WP yang tidak memenuhi kriteria hanya dilakukan monitoring berkala.</p>";
  document.querySelectorAll("[data-nom-call]").forEach(button => {
    button.addEventListener("click", () => callNominatifWp(Number(button.dataset.nomCall)));
  });
  document.querySelectorAll("[data-nom-save]").forEach(button => {
    button.addEventListener("click", () => saveNominatifClarification(Number(button.dataset.nomSave)));
  });
  document.querySelectorAll("[data-nom-correct]").forEach(button => {
    button.addEventListener("click", () => confirmNominatifPayment(Number(button.dataset.nomCorrect)));
  });
}

function getNominatifYearFilter() {
  return byId("nominatifYearFilter")?.value || "all";
}

function renderPaymentCorrection(item, wp) {
  if (!wp) return "";
  const shouldShow = item.hasil === "Bayar" || item.status === "Menunggu Konfirmasi Pelunasan" || wp.status === "Perlu Pembenaran Data" || wp.lunas;
  if (!shouldShow) return "";
  return `
    <div class="payment-correction">
      <div class="rowline">
        <strong>Benarkan Data WP</strong>
        ${wp.lunas ? paymentStatusBadge(wp) : `<span class="badge risk-Sedang">Menunggu Konfirmasi Pelunasan</span>`}
      </div>
      <div class="payment-grid">
        <label>
          Konfirmasi Pelunasan
          <select class="nom-paid" data-npwpd="${item.npwpd}">
            <option value="Belum Lunas" ${!wp.lunas ? "selected" : ""}>Belum Lunas</option>
            <option value="Lunas" ${wp.lunas ? "selected" : ""}>Lunas</option>
          </select>
        </label>
        <label>
          Tanggal Bayar
          <input class="nom-paid-date" data-npwpd="${item.npwpd}" type="date" value="${wp.tanggalPelunasan || item.tanggalPelunasan || ""}" />
        </label>
        <label>
          Petugas Konfirmasi
          <input class="nom-officer" data-npwpd="${item.npwpd}" type="text" value="${wp.petugasKonfirmasi || item.petugasKonfirmasi || ""}" placeholder="Nama petugas" />
        </label>
        <button class="primary small" type="button" data-nom-correct="${item.npwpd}">Benarkan Data WP</button>
      </div>
      ${wp.tanggalPelunasan ? `<small class="paid-info">Tanggal pelunasan: ${wp.tanggalPelunasan} oleh ${wp.petugasKonfirmasi || "-"}</small>` : ""}
    </div>
  `;
}

function renderAudit() {
  const rows = getAuditComplianceRows();
  byId("auditList").innerHTML = rows.map(item => {
    const wp = item.wp;
    return `
      <article class="case-card">
        <div class="rowline">
          <strong>${item.npwpd} - ${wp ? getBusinessName(wp) : "WP"}</strong>
          <span class="badge risk-Tinggi">${item.status}</span>
        </div>
        <small>${item.alasan}</small>
      </article>
    `;
  }).join("") || "<p>Belum ada rekomendasi pemeriksaan.</p>";
}

function getAuditComplianceRows() {
  const rows = new Map();
  state.audit.forEach(item => {
    const wp = state.wp.find(row => row.npwpd === item.npwpd);
    if (!wp) return;
    if (wp.lunas || wp.status === "Patuh" || getAnnualDebt(wp, Number(wp.tahun) || null) <= 0 && item.status === "LUNAS") return;
    const assessment = assessCompliance(wp);
    if (assessment.category !== "Pemeriksaan") return;
    rows.set(wp.npwpd, {
      npwpd: wp.npwpd,
      wp,
      alasan: normalizeAuditReason(item.alasan) || assessment.reason,
      status: item.status || wp.status || "Proses"
    });
  });
  state.wp.forEach(wp => {
    if (wp.lunas || wp.status === "Patuh") return;
    const assessment = assessCompliance(wp);
    if (assessment.category !== "Pemeriksaan") return;
    const existing = rows.get(wp.npwpd);
    rows.set(wp.npwpd, {
      npwpd: wp.npwpd,
      wp,
      alasan: existing?.alasan || assessment.reason,
      status: existing?.status || wp.status || "Pemeriksaan"
    });
  });
  return [...rows.values()];
}

function normalizeAuditReason(reason) {
  const text = String(reason || "").trim();
  const lower = text.toLowerCase();
  if (
    text === "Status kepatuhan otomatis masuk pemeriksaan" ||
    lower.includes("tidak mau bayar") ||
    lower.includes("tidak bayar setelah klarifikasi") ||
    lower.includes("tidak bayar dan hadir klarifikasi") ||
    lower.includes("tidak mengakui selisih")
  ) {
    return "WP tidak mau bayar setelah pemanggilan/klarifikasi";
  }
  return reason || "";
}

function renderLog() {
  byId("logList").innerHTML = state.log.map(item => `
    <article class="log-card">
      <div class="rowline">
        <strong>${item.activity}</strong>
        <small>${item.time}</small>
      </div>
      <small>${item.user} | ${item.detail}</small>
    </article>
  `).join("") || "<p>Log masih kosong.</p>";
}

function generateNominatif(shouldRender = true) {
  const selectedYear = getNominatifYearFilter();
  const evaluated = state.wp.map(wp => {
    const latestRisk = getLatestRiskResult(wp.npwpd);
    const latestPotential = getLatestPotentialResult(wp.npwpd);
    const nominatifYear = selectedYear === "all" ? Number(wp.tahun) || new Date().getFullYear() : Number(selectedYear);
    const annualDebt = getAnnualDebt(wp, nominatifYear);
    const riskValue = latestRisk?.risiko || wp.risiko;
    const potentialValue = getPotentialCategoryForYear(wp, nominatifYear, latestPotential);
    const riskOk = riskValue === "Sedang" || riskValue === "Tinggi";
    const potentialOk = potentialValue === "Potensi Besar";
    const underpaidMonths = getUnderpaidMonths(wp, nominatifYear);
    const debtOk = hasNominatifDebtCriteria(wp, nominatifYear);
    wp.monitoringNote = riskOk && potentialOk && debtOk ? "Masuk DAFNOM / WP dipanggil" : "Tidak masuk DAFNOM / Monitoring";
    return { wp, latestRisk, latestPotential, riskValue, potentialValue, riskOk, potentialOk, debtOk, annualDebt, underpaidMonths, nominatifYear };
  });
  const candidates = evaluated.filter(item => item.riskOk && item.potentialOk && item.debtOk);
  const monitoringRows = evaluated.filter(item => !(item.riskOk && item.potentialOk && item.debtOk));
  state.nominatif = candidates.map(wp => ({
    npwpd: wp.wp.npwpd,
    tahun: wp.nominatifYear,
    alasan: `Memenuhi 3 kriteria tahun ${wp.nominatifYear}: risiko ${wp.riskValue.toLowerCase()}, potensi pajak tinggi, dan kurang bayar ${wp.underpaidMonths} bulan dengan nominal ${rupiah(wp.annualDebt)}`,
    risiko: wp.riskValue,
    potensi: wp.potentialValue,
    hutang: wp.annualDebt,
    bulanKurangBayar: wp.underpaidMonths,
    skorRisiko: wp.latestRisk?.skorTotal || "-",
    selisihPotensi: getPotentialGapForYear(wp.wp, wp.nominatifYear, wp.latestPotential),
    status: "Menunggu",
    hasil: "-"
  }));
  candidates.forEach(item => {
    item.wp.status = "Nominatif";
    item.wp.pemanggilan = "Menunggu";
  });
  monitoringRows.forEach(item => {
    if (item.wp.lunas || item.wp.status === "Pemeriksaan") return;
    item.wp.status = "Monitoring";
    item.wp.pemanggilan = "Monitoring Berkala";
    item.wp.monitoringNote = item.underpaidMonths <= 3
      ? `Tidak masuk DAFNOM karena kurang bayar hanya ${item.underpaidMonths} bulan pada tahun ${item.nominatifYear}; dilakukan monitoring berkala.`
      : `Tidak memenuhi 3 kriteria pengawasan tahun ${item.nominatifYear}; dilakukan monitoring berkala.`;
  });
  log("GENERATE_DAFNOM", `${state.nominatif.length} WP masuk nominatif, ${monitoringRows.length} WP monitoring berkala`);
  saveState();
  if (shouldRender) {
    toast(`${state.nominatif.length} WP masuk DAFNOM, ${monitoringRows.length} WP monitoring berkala`);
    renderAll();
  }
}

function getNominatifItem(npwpd) {
  return state.nominatif.find(item => item.npwpd === npwpd);
}

function callNominatifWp(npwpd) {
  const item = getNominatifItem(npwpd);
  const wp = state.wp.find(row => row.npwpd === npwpd);
  if (!item || !wp) return;
  const dateInput = document.querySelector(`.nom-date[data-npwpd="${npwpd}"]`);
  const tanggal = dateInput?.value || new Date().toISOString().slice(0, 10);
  item.status = "Sudah Dipanggil";
  item.tanggal = tanggal;
  item.hasil = "Menunggu";
  item.keterangan = "WP harus hadir melakukan klarifikasi";
  wp.pemanggilan = "Sudah Dipanggil";
  upsertCall(wp, {
    jadwal: tanggal,
    status: "Sudah Dipanggil",
    hadir: "-",
    hasil: "Menunggu klarifikasi"
  });
  log("PEMANGGILAN_WP", `${getBusinessName(wp)} dipanggil klarifikasi pada ${tanggal}`);
  saveState();
  renderAll();
  toast("WP dipanggil untuk klarifikasi");
}

function saveNominatifClarification(npwpd) {
  const item = getNominatifItem(npwpd);
  const wp = state.wp.find(row => row.npwpd === npwpd);
  if (!item || !wp) return;
  const resultInput = document.querySelector(`.nom-result[data-npwpd="${npwpd}"]`);
  const result = resultInput?.value || "Menunggu";
  item.hasil = result;
  if (result === "Bayar") {
    wp.status = "Perlu Pembenaran Data";
    wp.pemanggilan = "Menunggu Konfirmasi Pelunasan";
    item.status = "Menunggu Konfirmasi Pelunasan";
    item.keterangan = "WP mengakui selisih dan bersedia bayar. Petugas perlu membenarkan data WP dan konfirmasi pelunasan.";
    upsertCall(wp, { hadir: "Ya", status: "Menunggu Konfirmasi Pelunasan", hasil: "Mengakui selisih dan bersedia bayar" });
  } else if (result === "Tidak Bayar") {
    wp.status = "Pemeriksaan";
    wp.pemanggilan = "Masuk Pemeriksaan";
    item.status = "Masuk Pemeriksaan";
    item.keterangan = "WP tidak mau bayar setelah pemanggilan/klarifikasi";
    upsertCall(wp, { hadir: "Ya", status: "Pemeriksaan", hasil: "WP tidak mau bayar" });
    addAudit(wp, "WP tidak mau bayar setelah pemanggilan/klarifikasi");
  } else if (result === "Monitoring") {
    wp.status = "Monitoring";
    wp.pemanggilan = "Monitoring";
    item.status = "Monitoring";
    item.keterangan = "Klarifikasi selesai, lanjut monitoring";
    upsertCall(wp, { hadir: "Ya", status: "Monitoring", hasil: "Klarifikasi cukup, lanjut monitoring" });
  } else {
    item.status = "Menunggu";
    wp.pemanggilan = "Menunggu Klarifikasi";
  }
  log("SIMPAN_KLARIFIKASI_DAFNOM", `${getBusinessName(wp)}: ${item.keterangan || result}`);
  saveState();
  renderAll();
  toast(result === "Tidak Bayar" ? "WP masuk tahap pemeriksaan" : "Hasil klarifikasi tersimpan");
}

function confirmNominatifPayment(npwpd) {
  const item = getNominatifItem(npwpd);
  const wp = state.wp.find(row => row.npwpd === npwpd);
  if (!item || !wp) return;
  const paidStatus = document.querySelector(`.nom-paid[data-npwpd="${npwpd}"]`)?.value || "Belum Lunas";
  const paidDate = document.querySelector(`.nom-paid-date[data-npwpd="${npwpd}"]`)?.value || "";
  const officer = document.querySelector(`.nom-officer[data-npwpd="${npwpd}"]`)?.value.trim() || "";
  if (paidStatus !== "Lunas") {
    wp.lunas = false;
    wp.status = "Perlu Pembenaran Data";
    wp.pemanggilan = "Menunggu Konfirmasi Pelunasan";
    item.status = "Menunggu Konfirmasi Pelunasan";
    item.keterangan = "Pelunasan belum dikonfirmasi";
    saveState();
    renderAll();
    toast("Pelunasan belum dikonfirmasi");
    return;
  }
  if (!paidDate || !officer) {
    toast("Isi tanggal bayar dan petugas konfirmasi");
    return;
  }
  clearAnnualDebt(wp.npwpd, Number(wp.tahun) || null);
  wp.hutang = 0;
  wp.lunas = true;
  wp.tanggalPelunasan = paidDate;
  wp.petugasKonfirmasi = officer;
  wp.histori = `Lunas pada ${paidDate}`;
  wp.status = "Patuh";
  wp.pemanggilan = "Lunas";
  item.status = "LUNAS";
  item.hasil = "Bayar";
  item.hutang = 0;
  item.tanggalPelunasan = paidDate;
  item.petugasKonfirmasi = officer;
  item.keterangan = `Lunas pada ${paidDate}, dikonfirmasi oleh ${officer}`;
  upsertCall(wp, { hadir: "Ya", status: "Lunas", hasil: `Pelunasan dikonfirmasi oleh ${officer}` });
  log("KONFIRMASI_PELUNASAN", `${getBusinessName(wp)} lunas pada ${paidDate}, petugas ${officer}`);
  saveState();
  renderAll();
  toast("Data WP dibenarkan dan status menjadi WP Patuh");
}

function getLatestRiskResult(npwpd) {
  return state.riskWorksheets.find(item => item.npwpd === npwpd);
}

function getLatestPotentialResult(npwpd) {
  return state.potentialTests.find(item => item.npwpd === npwpd);
}

function getEstimatedPotentialCategory(wp) {
  const estimatedGap = Math.max(0, (wp.pendapatan || 0) * 0.1 - (wp.pajakLapor || 0));
  return estimatedGap > 1000000 ? "Potensi Besar" : "Normal";
}

function getPotentialCategoryForYear(wp, year, latestPotential = getLatestPotentialResult(wp.npwpd)) {
  if (latestPotential && (!latestPotential.tahun || Number(latestPotential.tahun) === Number(year))) {
    return latestPotential.kategori || "Normal";
  }
  return getPotentialGapForYear(wp, year, latestPotential) > 1000000 ? "Potensi Besar" : "Normal";
}

function getPotentialGapForYear(wp, year, latestPotential = getLatestPotentialResult(wp.npwpd)) {
  if (latestPotential && (!latestPotential.tahun || Number(latestPotential.tahun) === Number(year))) {
    return Math.max(0, Number(latestPotential.selisih || 0));
  }
  const rows = [...state.dataRaw, ...state.importBuffer, wp].filter(row => row?.npwpd === wp.npwpd && Number(row.tahun) === Number(year));
  const pendapatan = rows.reduce((sum, row) => sum + Number(row.pendapatan || row.omzetLapor || 0), 0) || wp.pendapatan || 0;
  const pajakLapor = rows.reduce((sum, row) => sum + Number(row.pajakLapor || 0), 0) || wp.pajakLapor || 0;
  return Math.max(0, pendapatan * 0.1 - pajakLapor);
}

function isLargeDebt(value) {
  return Number(value || 0) > LARGE_DEBT_THRESHOLD;
}

function cancelImport(message = "Data tidak berhasil ditarik dari file.") {
  toast("Import dibatalkan");
  if (byId("importStatus")) {
    byId("importStatus").innerHTML = `<span class="badge risk-Tinggi">Import dibatalkan</span><p>${message}</p>`;
  }
  if (byId("dataImportWarning")) {
    byId("dataImportWarning").innerHTML = `<p><strong>Import dibatalkan:</strong> ${htmlEscape(message)}</p>`;
    byId("dataImportWarning").classList.add("show");
  }
}

function importDataFile() {
  const file = byId("importFile").files?.[0];
  if (!file) {
    toast("Pilih file Excel dulu");
    return;
  }
  readRowsFromFile(file, rows => {
    const normalized = rows.map(normalizeImportRow).filter(Boolean);
    if (!normalized.length) {
      cancelImport("Tidak ada data WP valid yang berhasil ditarik. Pastikan file memiliki kolom NPWPD dan data pajak.");
      return;
    }
    const uniqueName = filterRowsWithUniqueBusinessName(normalized);
    if (!uniqueName.rows.length) {
      cancelImport(`Data yang ditarik tidak dapat digunakan karena seluruh baris bentrok/duplikat. ${uniqueName.conflicts.length} konflik nama objek ditemukan.`);
      return;
    }
    const registeredNpwpds = getRegisteredNpwpds(uniqueName.rows);
    const merge = mergeUniqueTaxRows(uniqueName.rows, [...state.importBuffer, ...state.dataRaw]);
    state.importBuffer = uniqueTaxRows([...merge.addedRows, ...state.importBuffer]);
    const wpCount = syncRowsToDataCenter([...state.dataRaw, ...state.importBuffer]);
    showImportDuplicateWarning(registeredNpwpds, merge.skipped, uniqueName.conflicts);
    log("IMPORT_DATA", `${merge.addedRows.length} baris baru (${wpCount} WP berbeda) diimport dari file ${file.name}; ${merge.skipped} duplikat pajak dan ${uniqueName.conflicts.length} konflik nama dilewati`);
    saveState();
    renderFilters();
    renderAll();
    toast(`${merge.addedRows.length} baris baru masuk, ${merge.skipped + uniqueName.conflicts.length} duplikat/konflik dilewati`);
  }, error => {
    cancelImport(error.message || "Format file belum sesuai.");
  });
}

function readRowsFromFile(file, onSuccess, onError) {
  const reader = new FileReader();
  reader.onload = async event => {
    try {
      const isExcel = file.name.toLowerCase().endsWith(".xlsx");
      const rows = isExcel ? await parseXlsx(event.target.result) : parseCsv(String(event.target.result || ""));
      onSuccess(rows);
    } catch (error) {
      onError(error);
    }
  };
  if (file.name.toLowerCase().endsWith(".xlsx")) reader.readAsArrayBuffer(file);
  else reader.readAsText(file);
}

function importDataCenterFile() {
  const file = byId("dataCenterImportFile").files?.[0];
  if (!file) {
    toast("Pilih file Excel Pusat Data dulu");
    return;
  }
  readRowsFromFile(file, rows => {
    const imported = rows.map(normalizeImportRow).filter(Boolean);
    if (!imported.length) {
      cancelImport("Tidak ada data WP valid yang berhasil ditarik. Pastikan file memiliki kolom NPWPD dan data pajak.");
      return;
    }
    const uniqueName = filterRowsWithUniqueBusinessName(imported);
    if (!uniqueName.rows.length) {
      cancelImport(`Data yang ditarik tidak dapat digunakan karena seluruh baris bentrok/duplikat. ${uniqueName.conflicts.length} konflik nama objek ditemukan.`);
      return;
    }
    const registeredNpwpds = getRegisteredNpwpds(uniqueName.rows);
    const merge = mergeUniqueTaxRows(uniqueName.rows, state.dataRaw);
    state.dataRaw = merge.rows;
    const wpCount = syncRowsToDataCenter([...state.dataRaw, ...state.importBuffer]);
    showImportDuplicateWarning(registeredNpwpds, merge.skipped, uniqueName.conflicts);
    log("IMPORT_PUSAT_DATA", `${merge.addedRows.length} baris baru (${wpCount} WP berbeda) diimport ke Pusat Data; ${merge.skipped} duplikat pajak dan ${uniqueName.conflicts.length} konflik nama dilewati`);
    saveState();
    renderFilters();
    renderAll();
    toast(`${merge.addedRows.length} baris baru masuk, ${merge.skipped + uniqueName.conflicts.length} duplikat/konflik dilewati`);
  }, error => {
    cancelImport(error.message || "Import Pusat Data gagal.");
    console.error(error);
  });
}

async function parseXlsx(buffer) {
  const entries = await unzipXlsx(buffer);
  const sharedStrings = parseSharedStrings(entries["xl/sharedStrings.xml"]);
  const workbookXml = entries["xl/workbook.xml"];
  const relsXml = entries["xl/_rels/workbook.xml.rels"];
  const sheetPath = getFirstSheetPath(workbookXml, relsXml);
  const sheetXml = entries[sheetPath] || entries["xl/worksheets/sheet1.xml"];
  if (!sheetXml) throw new Error("Sheet pertama tidak ditemukan di file Excel.");
  const matrix = parseSheetXml(sheetXml, sharedStrings);
  if (matrix.length < 2) throw new Error("Excel harus memiliki header dan minimal 1 baris data.");
  const headers = matrix[0].map(header => normalizeHeader(header));
  return matrix.slice(1).filter(row => row.some(value => value !== "")).map(values =>
    Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]))
  );
}

async function unzipXlsx(buffer) {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  let eocd = -1;
  for (let index = bytes.length - 22; index >= 0; index -= 1) {
    if (view.getUint32(index, true) === 0x06054b50) {
      eocd = index;
      break;
    }
  }
  if (eocd < 0) throw new Error("File Excel tidak valid atau bukan .xlsx.");
  const totalEntries = view.getUint16(eocd + 10, true);
  const centralOffset = view.getUint32(eocd + 16, true);
  const entries = {};
  let offset = centralOffset;
  for (let i = 0; i < totalEntries; i += 1) {
    if (view.getUint32(offset, true) !== 0x02014b50) break;
    const method = view.getUint16(offset + 10, true);
    const compressedSize = view.getUint32(offset + 20, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    const localOffset = view.getUint32(offset + 42, true);
    const name = decodeBytes(bytes.slice(offset + 46, offset + 46 + nameLength));
    entries[name] = await readZipEntry(bytes, view, localOffset, compressedSize, method);
    offset += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}

async function readZipEntry(bytes, view, localOffset, compressedSize, method) {
  if (view.getUint32(localOffset, true) !== 0x04034b50) throw new Error("Struktur ZIP Excel tidak valid.");
  const nameLength = view.getUint16(localOffset + 26, true);
  const extraLength = view.getUint16(localOffset + 28, true);
  const dataStart = localOffset + 30 + nameLength + extraLength;
  const data = bytes.slice(dataStart, dataStart + compressedSize);
  if (method === 0) return decodeBytes(data);
  if (method !== 8) return "";
  const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  const inflated = new Uint8Array(await new Response(stream).arrayBuffer());
  return decodeBytes(inflated);
}

function decodeBytes(bytes) {
  return new TextDecoder("utf-8").decode(bytes);
}

function parseSharedStrings(xml) {
  if (!xml) return [];
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  return [...doc.getElementsByTagName("si")].map(item =>
    [...item.getElementsByTagName("t")].map(text => text.textContent || "").join("")
  );
}

function getFirstSheetPath(workbookXml, relsXml) {
  if (!workbookXml || !relsXml) return "xl/worksheets/sheet1.xml";
  const workbook = new DOMParser().parseFromString(workbookXml, "application/xml");
  const rels = new DOMParser().parseFromString(relsXml, "application/xml");
  const firstSheet = workbook.getElementsByTagName("sheet")[0];
  const relId = firstSheet?.getAttribute("r:id");
  const rel = [...rels.getElementsByTagName("Relationship")].find(item => item.getAttribute("Id") === relId);
  const target = rel?.getAttribute("Target") || "worksheets/sheet1.xml";
  return target.startsWith("/") ? target.slice(1) : `xl/${target.replace(new RegExp("^\\./"), "")}`;
}

function parseSheetXml(xml, sharedStrings) {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const rows = [...doc.getElementsByTagName("row")];
  return rows.map(row => {
    const values = [];
    [...row.getElementsByTagName("c")].forEach(cell => {
      const ref = cell.getAttribute("r") || "";
      const index = columnIndex(ref.replace(/\d/g, ""));
      values[index] = readCellValue(cell, sharedStrings);
    });
    return values.map(value => value ?? "");
  });
}

function readCellValue(cell, sharedStrings) {
  const type = cell.getAttribute("t");
  if (type === "inlineStr") return cell.getElementsByTagName("t")[0]?.textContent || "";
  const raw = cell.getElementsByTagName("v")[0]?.textContent || "";
  if (type === "s") return sharedStrings[Number(raw)] || "";
  return raw;
}

function columnIndex(column) {
  return [...column].reduce((sum, char) => sum * 26 + char.charCodeAt(0) - 64, 0) - 1;
}

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) throw new Error("CSV harus memiliki header dan minimal 1 baris data.");
  const rows = lines.map(parseCsvLine);
  const headers = rows[0].map(header => normalizeHeader(header));
  return rows.slice(1).map(values => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""])));
}

function parseCsvLine(line) {
  const result = [];
  let current = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];
    if (char === '"' && quoted && next === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function normalizeHeader(header) {
  return String(header).toLowerCase().trim().replaceAll(" ", "_").replaceAll("-", "_");
}

function normalizeImportRow(row) {
  const npwpd = Number(row.npwpd);
  if (!npwpd) return null;
  const omzetLapor = toNumber(row.omzet_lapor || row.omzet || row.omzet_lapor_wp);
  const pajakLapor = toNumber(row.pajak_lapor || row.pajak);
  const hutang = toNumber(row.jumlah_hutang || row.hutang_pajak || row.hutang);
  const statusBayar = row.status_bayar || row.histori_pembayaran || row.history_pembayaran || (hutang > 0 ? "Telat" : "Tepat Waktu");
  const rawJenis = row.jenis_pajak || row.jenis || "";
  const rawNama = row.nama_usaha_asli || row.nama_usaha || row.nama_objek_pajak || row.nama_onjek_pajak || row.nama_objek || row.nama_wp || row.nama || "";
  const rawTelepon = row.telepon || row.no_telepon || row.no_telp || row.telp || row.hp || row.no_hp || "";
  const rawEmail = row.email || row.email_wp || row.surel || "";
  const rawTanggalDaftar = row.tanggal_daftar || row.tgl_daftar || row.tanggal_pendaftaran || row.tgl_pendaftaran || "";
  const jenis = normalizeTaxType(rawJenis);
  const namaUsaha = rawNama || `WP ${npwpd}`;
  const tanggalBayar = getPaymentDate(row);
  return {
    npwpd,
    nama: namaUsaha,
    namaUsaha,
    namaObjekPajak: namaUsaha,
    jenis,
    alamat: row.alamat || "-",
    telepon: rawTelepon || "-",
    email: rawEmail || "-",
    statusAktif: row.status_aktif || row.status_wp || row.status_objek || "Aktif",
    tanggalDaftar: formatExcelDate(rawTanggalDaftar),
    bulan: row.bulan || "Januari",
    tahun: Number(row.tahun || row.tahun_pajak || new Date().getFullYear()),
    omzetLapor,
    pajakLapor,
    pendapatan: toNumber(row.pendapatan) || Math.round(omzetLapor * 1.08),
    statusBayar,
    tanggalBayar,
    histori: statusBayar,
    bulanTidakLapor: clampMonthCount(row.bulan_tidak_lapor || row.tidak_lapor || 0),
    bulanTelatBayar: clampMonthCount(row.bulan_telat_bayar || extractMonthCount(statusBayar)),
    hutang,
    risiko: hutang > 0 ? "Sedang" : "Rendah",
    status: hutang > 0 ? "Nominatif" : "Patuh",
    pemanggilan: hutang > 0 ? "Menunggu" : "-"
  };
}

function toNumber(value) {
  return Number(String(value || "0").replace(/[^0-9.-]/g, "")) || 0;
}

function formatExcelDate(value) {
  if (!value) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (!Number.isFinite(Number(value))) return value;
  const date = new Date(Math.round((Number(value) - 25569) * 86400 * 1000));
  return date.toISOString().slice(0, 10);
}

function getPaymentDate(row) {
  const value = row.tanggalBayar ||
    row.tanggal_bayar ||
    row.tgl_bayar ||
    row.tanggal_pembayaran ||
    row.tgl_pembayaran ||
    row.tanggal_setor ||
    row.tgl_setor ||
    row.tanggal_bayar_wp ||
    row.tgl_bayar_wp ||
    row.payment_date ||
    row.date_payment ||
    row.tanggal_pelunasan ||
    row.tanggalPelunasan ||
    row.tanggal;
  return formatExcelDate(value);
}

function normalizeTaxType(value) {
  const text = String(value).toLowerCase();
  if (text.includes("restoran") || text.includes("makanan") || text.includes("minuman")) return "Restoran / PBJT Makanan dan/atau Minuman";
  if (text.includes("hotel") || text.includes("perhotelan")) return "Hotel / PBJT Jasa Perhotelan";
  if (text.includes("hiburan")) return "Hiburan / PBJT Jasa Hiburan";
  if (text.includes("parkir")) return "Parkir / PBJT Jasa Parkir";
  return value || "Restoran / PBJT Makanan dan/atau Minuman";
}

function validateImportData() {
  const incomplete = state.importBuffer.filter(row => !row.npwpd || !row.nama || !row.jenis);
  if (!state.importBuffer.length) {
    toast("Belum ada data untuk divalidasi");
    return;
  }
  if (incomplete.length) {
    byId("importStatus").innerHTML = `<span class="badge risk-Tinggi">Import dibatalkan</span><p>${incomplete.length} baris belum lengkap.</p>`;
    return;
  }
  const uniqueName = filterRowsWithUniqueBusinessName(state.importBuffer, state.dataRaw);
  const merge = mergeUniqueTaxRows(uniqueName.rows, state.dataRaw);
  const registeredNpwpds = getRegisteredNpwpds(uniqueName.rows, state.dataRaw);
  state.dataRaw = merge.rows;
  state.importBuffer = [];
  const wpCount = syncRowsToDataCenter(state.dataRaw);
  showImportDuplicateWarning(registeredNpwpds, merge.skipped, uniqueName.conflicts);
  byId("importStatus").innerHTML = `<span class="badge risk-Rendah">Data valid</span><p>${merge.addedRows.length} baris baru tersedia di Pusat Data. ${merge.skipped + uniqueName.conflicts.length} baris duplikat/konflik dilewati.</p>`;
  log("VALIDASI_IMPORT", `${merge.addedRows.length} baris valid, ${merge.skipped} duplikat pajak dan ${uniqueName.conflicts.length} konflik nama dilewati, ${wpCount} WP berbeda tersinkron`);
  saveState();
  renderFilters();
  renderAll();
  toast("Data import siap digunakan tanpa duplikasi");
}

function exportRawData() {
  const rows = state.dataRaw.length ? state.dataRaw : state.importBuffer;
  if (!rows.length) {
    toast("Belum ada data tarikan");
    return;
  }
  csvDownload("data-import-wajib-pajak.csv", [
    ["NPWPD", "Nama_Objek_Pajak", "Jenis_Pajak", "Bulan", "Tahun", "Omzet_Lapor", "Pajak_Lapor", "Status_Bayar", "Jumlah_Hutang"],
    ...rows.map(row => [row.npwpd, getBusinessName(row), row.jenis, row.bulan, row.tahun, row.omzetLapor, row.pajakLapor, row.statusBayar, row.hutang])
  ]);
}

function renderCalls() {
  if (!byId("callList")) return;
  byId("callList").innerHTML = (state.calls || []).map(item => {
    const wp = state.wp.find(row => row.npwpd === item.npwpd);
    return `
      <article class="case-card">
        <div class="rowline">
          <strong>${item.npwpd} - ${wp?.nama || "WP"}</strong>
          <span class="badge risk-${item.status === "Pemeriksaan" ? "Tinggi" : "Sedang"}">${item.status}</span>
        </div>
        <small>Jadwal ${item.jadwal || "-"} | Hadir: ${item.hadir || "-"} | Hasil: ${item.hasil || "-"}</small>
      </article>
    `;
  }).join("") || "<p>Belum ada pemanggilan WP.</p>";
  byId("callFlowStatus").innerHTML = `<p>Pilih WP dari DAFNOM, buat surat panggilan, input kehadiran, lalu simpan hasil klarifikasi.</p>`;
}

function renderCompliance() {
  const groups = buildComplianceGroups(state.wp);
  byId("countPatuh").textContent = groups.Patuh.length;
  byId("countMonitoring").textContent = groups.Monitoring.length;
  byId("countNominatif").textContent = groups.Nominatif.length;
  byId("countPemeriksaan").textContent = groups.Pemeriksaan.length;
  const selectedCategory = byId("complianceCategoryFilter")?.value || "all";
  const activeRows = selectedCategory === "all"
    ? [...groups.Patuh, ...groups.Monitoring, ...groups.Nominatif, ...groups.Pemeriksaan]
    : groups[selectedCategory];
  byId("complianceActiveTitle").textContent = selectedCategory === "all" ? "Semua Kategori" : `Rekap ${selectedCategory}`;
  byId("complianceActiveCount").textContent = activeRows.length;
  byId("complianceActiveList").innerHTML = activeRows.map(item => complianceCard(item.wp, item.assessment, item.assessment.category)).join("") || "<p>Belum ada WP pada kategori ini.</p>";
  document.querySelectorAll("[data-compliance-filter]").forEach(button => {
    button.classList.toggle("active", button.dataset.complianceFilter === selectedCategory);
    button.addEventListener("click", () => {
      byId("complianceCategoryFilter").value = button.dataset.complianceFilter;
      renderCompliance();
    });
  });
  document.querySelectorAll("[data-compliance-detail]").forEach(button => {
    button.addEventListener("click", () => openComplianceListDetail(Number(button.dataset.complianceDetail)));
  });
}

function buildComplianceGroups(sourceRows = state.wp) {
  const sourceIds = new Set(sourceRows.map(wp => wp.npwpd));
  const groups = { Patuh: [], Monitoring: [], Nominatif: [], Pemeriksaan: [] };
  sourceRows.forEach(wp => {
    const assessment = assessCompliance(wp);
    if (!groups[assessment.category]) groups.Monitoring.push({ wp, assessment });
    else groups[assessment.category].push({ wp, assessment });
  });
  state.nominatif.forEach(item => {
    const wp = state.wp.find(row => row.npwpd === item.npwpd);
    if (!wp || !sourceIds.has(wp.npwpd) || wp.lunas || wp.status === "Patuh" || wp.status === "Pemeriksaan" || item.status === "Masuk Pemeriksaan" || item.status === "LUNAS") return;
    if (!groups.Nominatif.some(entry => entry.wp.npwpd === wp.npwpd)) {
      groups.Nominatif.push({ wp, assessment: nominatifAssessmentFromItem(wp, item) });
    }
    groups.Patuh = groups.Patuh.filter(entry => entry.wp.npwpd !== wp.npwpd);
    groups.Monitoring = groups.Monitoring.filter(entry => entry.wp.npwpd !== wp.npwpd);
  });
  return groups;
}

function nominatifAssessmentFromItem(wp, item) {
  const latestPotential = getLatestPotentialResult(wp.npwpd);
  const gap = getTaxGap(wp, latestPotential);
  const year = Number(item.tahun || wp.tahun) || null;
  const underpaidMonths = getUnderpaidMonths(wp, year);
  const debt = getAnnualDebt(wp, year);
  return {
    category: "Nominatif",
    riskBadge: "Sedang",
    risk: item.risiko || wp.risiko || "Sedang",
    gapPercent: Math.round(gap.ratio * 100),
    paymentLabel: isPaymentOnTime(wp) ? "Tepat Waktu" : "Telat",
    response: item.hasil || wp.pemanggilan || "Menunggu",
    reason: `WP masuk daftar nominatif karena kurang bayar ${underpaidMonths} bulan dengan nominal ${rupiah(debt)}.`
  };
}

function complianceCard(wp, assessment, category) {
  return `
    <article class="case-card">
      <div class="rowline">
        <strong>${wp.npwpd} - ${getBusinessName(wp)}</strong>
        <span>${paymentStatusBadge(wp)} <span class="badge risk-${assessment.riskBadge}">${assessment.category}</span></span>
      </div>
      <small>${assessment.reason}</small>
      <div class="criteria-grid">
        <span>Selisih Pajak<strong>${assessment.gapPercent}%</strong></span>
        <span>Ketepatan Bayar<strong>${assessment.paymentLabel}</strong></span>
        <span>Hutang<strong>${rupiah(getAnnualDebt(wp, Number(wp.tahun) || null))}</strong></span>
        <span>Bulan Kurang Bayar<strong>${getUnderpaidMonths(wp, Number(wp.tahun) || null)} bulan</strong></span>
      </div>
      <div class="criteria-grid">
        <span>Risiko<strong>${assessment.risk}</strong></span>
        <span>Respons WP<strong>${assessment.response}</strong></span>
        <span>Status<strong>${wp.status}</strong>${wp.tanggalPelunasan ? `<small>${wp.tanggalPelunasan}</small>` : ""}</span>
      </div>
      <button class="ghost small detail-action" type="button" data-compliance-detail="${wp.npwpd}" data-compliance-category="${category}">Lihat Detail</button>
    </article>
  `;
}

function assessCompliance(wp) {
  const latestRisk = getLatestRiskResult(wp.npwpd);
  const latestPotential = getLatestPotentialResult(wp.npwpd);
  const risk = latestRisk?.risiko || wp.risiko || "Rendah";
  const gap = getTaxGap(wp, latestPotential);
  const gapPercent = Math.round(gap.ratio * 100);
  const paymentOnTime = isPaymentOnTime(wp);
  const underpaidMonths = getUnderpaidMonths(wp, Number(wp.tahun) || null);
  const debtLarge = hasNominatifDebtCriteria(wp, Number(wp.tahun) || null);
  const potentialBig = latestPotential?.kategori === "Potensi Besar" || gap.ratio >= 0.1;
  const response = getWpResponse(wp);
  const refusal = response.refuses && response.present;
  if (wp.lunas) {
    return {
      category: "Patuh",
      riskBadge: "Rendah",
      risk: "Rendah",
      gapPercent: 0,
      paymentLabel: `Lunas ${wp.tanggalPelunasan || ""}`.trim(),
      response: response.label,
      reason: `Pelunasan sudah dikonfirmasi${wp.petugasKonfirmasi ? ` oleh ${wp.petugasKonfirmasi}` : ""}.`
    };
  }
  if (refusal) {
    return {
      category: "Pemeriksaan",
      riskBadge: "Tinggi",
      risk,
      gapPercent,
      paymentLabel: paymentOnTime ? "Tepat Waktu" : "Telat",
      response: response.label,
      reason: "WP tidak mau mengakui kurang bayar atau tidak mau bayar setelah hadir klarifikasi."
    };
  }
  if ((risk === "Sedang" || risk === "Tinggi") && potentialBig && debtLarge) {
    return {
      category: "Nominatif",
      riskBadge: "Sedang",
      risk,
      gapPercent,
      paymentLabel: paymentOnTime ? "Tepat Waktu" : "Telat",
      response: response.label,
      reason: `Risiko sedang/tinggi, potensi pajak besar, dan kurang bayar ${underpaidMonths} bulan.`
    };
  }
  if (risk === "Rendah" && latestPotential?.kategori === "Normal") {
    return {
      category: "Patuh",
      riskBadge: "Rendah",
      risk,
      gapPercent,
      paymentLabel: paymentOnTime ? "Tepat Waktu" : "Telat",
      response: response.label,
      reason: "Analisis risiko rendah dan hasil uji potensi normal."
    };
  }
  return {
    category: "Monitoring",
    riskBadge: "Rendah",
    risk,
    gapPercent,
    paymentLabel: paymentOnTime ? "Tepat Waktu" : "Telat",
    response: response.label,
    reason: "WP tidak memenuhi 3 kriteria pengawasan, sehingga tidak masuk DAFNOM dan dilakukan monitoring berkala."
  };
}

function getTaxGap(wp, latestPotential = getLatestPotentialResult(wp.npwpd)) {
  const selisih = Math.max(0, latestPotential?.selisih ?? ((wp.pendapatan || 0) * 0.1 - (wp.pajakLapor || 0)));
  const base = Math.max(1, latestPotential?.potensiPajak || wp.pajakLapor || 1);
  return { value: selisih, ratio: selisih / base };
}

function isPaymentOnTime(wp) {
  if (wp.lunas) return true;
  return !String(wp.histori || "").toLowerCase().includes("telat") && getAnnualDebt(wp, Number(wp.tahun) || null) <= 0;
}

function getWpResponse(wp) {
  const call = state.calls.find(item => item.npwpd === wp.npwpd);
  const nom = state.nominatif.find(item => item.npwpd === wp.npwpd);
  const raw = `${call?.hasil || ""} ${nom?.hasil || ""} ${nom?.keterangan || ""}`.toLowerCase();
  const present = call?.hadir === "Ya" || raw.includes("klarifikasi");
  const refuses = raw.includes("tidak bayar") || raw.includes("tidak mengakui") || raw.includes("tidak mau bayar");
  const label = refuses ? "Tidak mau bayar" : call?.hasil || nom?.hasil || wp.pemanggilan || "Belum Klarifikasi";
  return { present, refuses, label };
}

function checkComplianceAutomatically() {
  generateNominatif(false);
  state.wp.forEach(wp => {
    const assessment = assessCompliance(wp);
    wp.status = assessment.category;
    if (assessment.category === "Pemeriksaan") addAudit(wp, "WP tidak mau bayar setelah pemanggilan/klarifikasi");
  });
  log("CEK_KEPATUHAN_OTOMATIS", `${state.wp.length} WP dievaluasi`);
  saveState();
  renderAll();
  toast("Kepatuhan otomatis diperbarui");
}

function updateComplianceStatus() {
  const wp = state.wp.find(item => item.npwpd === Number(byId("complianceWpSelect").value));
  if (!wp) return;
  const status = byId("complianceStatusSelect").value;
  const response = byId("complianceResponseSelect").value;
  wp.status = status;
  wp.pemanggilan = response;
  if (status === "Patuh" || response === "Bayar") {
    if (response === "Bayar") {
      wp.status = "Perlu Pembenaran Data";
      wp.pemanggilan = "Menunggu Konfirmasi Pelunasan";
      let item = getNominatifItem(wp.npwpd);
      if (!item) {
        item = {
          npwpd: wp.npwpd,
          alasan: "WP mengakui selisih dan perlu konfirmasi pelunasan",
          risiko: wp.risiko || "Sedang",
          potensi: getEstimatedPotentialCategory(wp),
          hutang: getAnnualDebt(wp, Number(wp.tahun) || null),
          hasil: "Bayar"
        };
        state.nominatif.unshift(item);
      }
      if (item) {
        item.hasil = "Bayar";
        item.status = "Menunggu Konfirmasi Pelunasan";
        item.keterangan = "WP mengakui selisih dan bersedia bayar. Petugas perlu membenarkan data WP.";
      }
    } else {
      clearAnnualDebt(wp.npwpd, Number(wp.tahun) || null);
      wp.hutang = 0;
    }
  }
  if (status === "Pemeriksaan" || response === "Tidak Bayar") {
    wp.status = "Pemeriksaan";
    upsertCall(wp, { hadir: "Ya", status: "Pemeriksaan", hasil: "WP tidak mau bayar" });
    addAudit(wp, "WP tidak mau bayar setelah pemanggilan/klarifikasi");
  }
  log("UPDATE_STATUS_KEPATUHAN", `${getBusinessName(wp)}: ${wp.status} / ${response}`);
  saveState();
  renderAll();
  toast("Status kepatuhan diperbarui");
}

function viewComplianceDetail() {
  const npwpd = Number(byId("complianceWpSelect").value);
  const status = byId("complianceStatusSelect").value;
  openComplianceDetailPage(npwpd, status);
}

function getSelectedCallWp() {
  return state.wp.find(wp => wp.npwpd === Number(byId("callWpSelect").value));
}

function upsertCall(wp, patch) {
  let call = state.calls.find(item => item.npwpd === wp.npwpd);
  if (!call) {
    call = { npwpd: wp.npwpd, status: "Draft", hadir: "-", hasil: "-", jadwal: "" };
    state.calls.unshift(call);
  }
  Object.assign(call, patch);
  wp.pemanggilan = call.status;
  return call;
}

function createSummons() {
  const wp = getSelectedCallWp();
  if (!wp) return;
  const call = upsertCall(wp, { jadwal: byId("callDate").value || "Belum dijadwalkan", status: "Dijadwalkan", hasil: "Surat panggilan klarifikasi dibuat" });
  log("BUAT_SURAT_PANGGILAN", `${getBusinessName(wp)} dijadwalkan ${call.jadwal}`);
  saveState();
  renderAll();
  toast("Surat panggilan dibuat");
}

function markCallAttendance(isPresent) {
  const wp = getSelectedCallWp();
  if (!wp) return;
  upsertCall(wp, { hadir: isPresent ? "Ya" : "Tidak", status: isPresent ? "Hadir Klarifikasi" : "Pemeriksaan", hasil: isPresent ? "Pertemuan klarifikasi / pembandingan bukti transaksi" : "Tidak hadir, masuk proses pemeriksaan" });
  if (!isPresent) addAudit(wp, "Tidak hadir dalam pemanggilan klarifikasi");
  log("INPUT_KEHADIRAN_WP", `${getBusinessName(wp)}: ${isPresent ? "hadir" : "tidak hadir"}`);
  saveState();
  renderAll();
}

function saveClarification() {
  const wp = getSelectedCallWp();
  if (!wp) return;
  const result = byId("clarificationResult").value;
  if (result === "Bayar") {
    clearAnnualDebt(wp.npwpd, Number(wp.tahun) || null);
    wp.hutang = 0;
    wp.status = "Sudah Klarifikasi";
    upsertCall(wp, { hadir: "Ya", status: "Selesai", hasil: "Mengakui selisih dan bayar" });
  } else if (result === "Tidak Bayar") {
    wp.status = "Pemeriksaan";
    upsertCall(wp, { hadir: "Ya", status: "Pemeriksaan", hasil: "Tidak mengakui selisih / tidak bayar" });
    addAudit(wp, "WP tidak mau bayar setelah pemanggilan/klarifikasi");
  } else {
    wp.status = "Monitoring";
    upsertCall(wp, { hadir: "Ya", status: "Monitoring", hasil: "Klarifikasi cukup, lanjut monitoring" });
  }
  log("HASIL_KLARIFIKASI", `${getBusinessName(wp)}: ${result}`);
  saveState();
  renderAll();
  toast("Hasil klarifikasi tersimpan");
}

function addAudit(wp, alasan) {
  const normalizedReason = normalizeAuditReason(alasan) || alasan;
  if (!state.audit.some(item => item.npwpd === wp.npwpd && normalizeAuditReason(item.alasan) === normalizedReason)) {
    state.audit.push({ npwpd: wp.npwpd, alasan: normalizedReason, status: "Proses" });
  }
}

function exportCalls() {
  csvDownload("pemanggilan-wp.csv", [
    ["NPWPD", "Jadwal", "Hadir", "Status", "Hasil"],
    ...(state.calls || []).map(item => [item.npwpd, item.jadwal, item.hadir, item.status, item.hasil])
  ]);
}

function exportPotentialHistory() {
  const rows = getFilteredPotentialTests();
  csvDownload("uji-potensi.csv", [
    ["Tanggal", "NPWPD", "Nama", "Bulan", "Tahun", "Omzet_Bulanan", "Potensi_Pajak", "Pajak_Lapor", "Selisih", "Kategori", "Status"],
    ...rows.map(item => {
      const wp = state.wp.find(row => row.npwpd === item.npwpd);
      return [item.tanggal, item.npwpd, getBusinessName(item.npwpd), item.bulan || wp?.bulan || "", item.tahun || wp?.tahun || "", item.omzetBulanan, item.potensiPajak, item.pajakLapor, item.selisih, item.kategori, item.status];
    })
  ]);
}

function getReportPeriod() {
  return {
    type: byId("reportType")?.value || "risk",
    month: byId("reportMonth")?.value || "all",
    year: byId("reportYear")?.value || "all"
  };
}

function matchesReportPeriod(row, period = getReportPeriod()) {
  const wp = row.npwpd ? state.wp.find(item => item.npwpd === row.npwpd) : null;
  const rowMonth = row.bulan || wp?.bulan || "all";
  const rowYear = row.tahun || wp?.tahun || "all";
  const matchMonth = period.month === "all" || rowMonth === period.month;
  const matchYear = period.year === "all" || String(rowYear) === String(period.year);
  return matchMonth && matchYear;
}

function getReportData() {
  const period = getReportPeriod();
  const wpRows = state.wp.filter(wp => matchesReportPeriod(wp, period));
  const riskRows = (state.riskWorksheets || []).filter(item => matchesReportPeriod(item, period));
  const potentialRows = (state.potentialTests || []).filter(item => matchesReportPeriod(item, period));
  const nominatifRows = (state.nominatif || []).filter(item => {
    const wp = state.wp.find(row => row.npwpd === item.npwpd);
    return matchesReportPeriod({ ...item, bulan: wp?.bulan, tahun: wp?.tahun }, period);
  });
  const auditRows = getAuditComplianceRows().filter(item => matchesReportPeriod(item.wp, period));
  return { wpRows, riskRows, potentialRows, nominatifRows, auditRows };
}

function renderReports() {
  if (!byId("activeReportBody")) return;
  const report = getSelectedReportRows();
  byId("activeReportTitle").textContent = report.title;
  byId("activeReportCount").textContent = Math.max(0, report.rows.length - 1);
  byId("activeReportHead").innerHTML = `<tr>${report.rows[0].map(header => `<th>${header}</th>`).join("")}</tr>`;
  byId("activeReportBody").innerHTML = report.rows.slice(1).map(row => `
    <tr>${row.map((cell, index) => `<td>${formatReportCell(cell, report.rows[0][index])}</td>`).join("")}</tr>
  `).join("") || `<tr><td colspan="${report.rows[0].length}">Belum ada data ${report.title.toLowerCase()} pada periode ini.</td></tr>`;
}

function getReportWorkbookRows() {
  const { wpRows, riskRows, potentialRows, nominatifRows, auditRows } = getReportData();
  return {
    "Rekap Analisis Risiko": [
      ["NPWPD", "Nama Usaha / Objek Pajak", "Tahun", "Skor", "Risiko", "Status"],
      ...riskRows.map(item => [item.npwpd, getBusinessName(item.npwpd), item.tahun || "", item.skorTotal || "", item.risiko || "", item.status || ""])
    ],
    "Rekap Uji Potensi": [
      ["NPWPD", "Nama Usaha / Objek Pajak", "Potensi Pajak", "Pajak Lapor", "Selisih", "Kategori", "Status"],
      ...potentialRows.map(item => [item.npwpd, getBusinessName(item.npwpd), item.potensiPajak || 0, item.pajakLapor || 0, item.selisih || 0, item.kategori || "", item.status || ""])
    ],
    "Rekap Daftar Nominatif": [
      ["NPWPD", "Nama Usaha / Objek Pajak", "Risiko", "Potensi", "Bulan Kurang Bayar", "Hutang", "Status", "Keterangan"],
      ...nominatifRows.map(item => {
        const wp = state.wp.find(row => row.npwpd === item.npwpd);
        const year = Number(item.tahun || wp?.tahun) || null;
        const currentUnderpaidMonths = wp ? getUnderpaidMonths(wp, year) : 0;
        const currentDebt = wp ? getAnnualDebt(wp, year) : Number(item.hutang || 0);
        const currentReason = wp
          ? `Kurang bayar ${currentUnderpaidMonths} bulan dengan nominal ${rupiah(currentDebt)}`
          : item.keterangan || item.alasan || "";
        return [item.npwpd, getBusinessName(wp || item), item.risiko || wp?.risiko || "", item.potensi || "", currentUnderpaidMonths, currentDebt, item.status || "", currentReason];
      })
    ],
    "Rekap Kepatuhan": [
      ["NPWPD", "Nama Usaha / Objek Pajak", "Jenis Pajak", "Status Kepatuhan", "Hutang", "Tanggal Pelunasan", "Petugas Konfirmasi"],
      ...wpRows.map(wp => [wp.npwpd, getBusinessName(wp), wp.jenis, wp.status, getAnnualDebt(wp, Number(wp.tahun) || null), wp.tanggalPelunasan || "", wp.petugasKonfirmasi || ""])
    ],
    "Rekap Pemeriksaan": [
      ["NPWPD", "Nama Usaha / Objek Pajak", "Jenis Pajak", "Tahun", "Risiko", "Alasan Pemeriksaan", "Pajak Lapor", "Selisih", "Hutang", "Status"],
      ...auditRows.map(item => {
        const wp = item.wp;
        const latestPotential = getLatestPotentialResult(wp.npwpd);
        const latestRisk = getLatestRiskResult(wp.npwpd);
        const nominatif = getNominatifItem(wp.npwpd);
        const assessment = assessCompliance(wp);
        const year = Number(latestPotential?.tahun || latestRisk?.tahun || nominatif?.tahun || wp.tahun) || "";
        const gap = getTaxGap(wp, latestPotential);
        const selisih = latestPotential?.selisih ?? gap.value;
        return [wp.npwpd, getBusinessName(wp), wp.jenis || "", year, latestRisk?.risiko || wp.risiko || assessment.risk || "", normalizeAuditReason(item.alasan || assessment.reason) || "", latestPotential?.pajakLapor || wp.pajakLapor || 0, selisih, getAnnualDebt(wp, Number(year) || null), item.status || wp.status || ""];
      })
    ]
  };
}

function getSelectedReportRows() {
  const type = getReportPeriod().type;
  const reports = getReportWorkbookRows();
  const map = {
    risk: "Rekap Analisis Risiko",
    potential: "Rekap Uji Potensi",
    nominatif: "Rekap Daftar Nominatif",
    compliance: "Rekap Kepatuhan",
    audit: "Rekap Pemeriksaan"
  };
  const title = map[type] || map.risk;
  return { title, rows: reports[title] };
}

function formatReportCell(value, header = "") {
  const currencyHeaders = ["pajak", "selisih", "hutang", "potensi"];
  const headerText = String(header || "").toLowerCase();
  const isCurrency = currencyHeaders.some(keyword => headerText.includes(keyword));
  if (isCurrency && typeof value === "number") return rupiah(value);
  return value ?? "";
}

function reportPrintDate() {
  return new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
}

function safeFilename(value) {
  return String(value).toLowerCase().replaceAll(" ", "-").replace(/[^a-z0-9-]/g, "");
}

function downloadReportExcel() {
  const report = getSelectedReportRows();
  const tableRows = report.rows.map(row => `<tr>${row.map(cell => `<td>${String(cell ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</td>`).join("")}</tr>`).join("");
  const html = `
    <h2>${report.title}</h2>
    <table border="1">
      ${tableRows}
    </table>
  `;
  const blob = new Blob([`\ufeff<html><head><meta charset="utf-8"></head><body>${html}</body></html>`], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${safeFilename(report.title)}-${new Date().toISOString().slice(0, 10)}.xls`;
  a.click();
  URL.revokeObjectURL(url);
  log("DOWNLOAD_LAPORAN_EXCEL", `${report.title} diunduh dalam format Excel`);
  renderLog();
}

function downloadReportPdf() {
  const report = getSelectedReportRows();
  const period = getReportPeriod();
  if (period.type === "audit") {
    const { auditRows } = getReportData();
    const auditPdfRows = buildAuditPdfRows(auditRows);
    openAuditPdfFromRows(auditPdfRows);
    if (auditPdfRows.length) {
      log("DOWNLOAD_LAPORAN_PDF", "Rekap Pemeriksaan dibuka untuk cetak PDF");
      renderLog();
    }
    return;
  }
  const rowsToHtml = rows => `
    <table class="report-table">
      <thead>
        <tr>${rows[0].map(cell => `<th>${htmlEscape(cell)}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${rows.slice(1).map(row => `<tr>${row.map((cell, cellIndex) => {
          const value = formatReportCell(cell, rows[0][cellIndex]);
          return `<td>${htmlEscape(value)}</td>`;
        }).join("")}</tr>`).join("") || `<tr><td colspan="${rows[0].length}" class="empty">Tidak ada data pada periode ini.</td></tr>`}
      </tbody>
    </table>
  `;
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Laporan Rekapitulasi</title>
        <style>
          @page{size:A4 landscape;margin:8mm}
          *{box-sizing:border-box}
          body{font-family:Arial,sans-serif;color:#111827;margin:0;font-size:12.5px;line-height:1.32}
          header{border-bottom:3px solid #1d4ed8;padding-bottom:8px;margin-bottom:10px}
          h1{margin:0 0 3px;font-size:23px;color:#0f172a}
          h2{margin:0 0 8px;font-size:17px;color:#1d4ed8}
          p{margin:3px 0;color:#475569;font-size:12px}
          .meta{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
          .meta div{border:1px solid #cbd5e1;background:#f8fafc;padding:6px 8px}
          .meta span{display:block;font-size:10px;text-transform:uppercase;color:#64748b;font-weight:700}
          .meta strong{display:block;margin-top:3px;color:#111827;font-size:13px}
          .report-table{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:6px;font-size:11.5px}
          th,td{border:1px solid #cbd5e1;padding:4px 5px;text-align:center;vertical-align:middle;word-break:normal;overflow-wrap:anywhere}
          th{background:#dbeafe;color:#0f172a;font-weight:800;font-size:11.5px}
          td{font-weight:600;color:#1e293b}
          th:first-child,td:first-child{width:8%;white-space:nowrap}
          th:nth-child(2),td:nth-child(2){width:22%}
          th:nth-child(3),td:nth-child(3),th:nth-child(4),td:nth-child(4),th:nth-child(5),td:nth-child(5){width:11%;white-space:normal}
          th:last-child,td:last-child{width:17%}
          tbody tr:nth-child(even) td{background:#f8fafc}
          .empty{text-align:center;color:#64748b;padding:14px;font-size:12px}
          footer{margin-top:8px;border-top:1px solid #cbd5e1;padding-top:6px;color:#64748b;font-size:11px}
        </style>
      </head>
      <body>
        <header>
          <h1>Laporan Rekapitulasi Pengawasan Pajak Daerah</h1>
          <p>BAPENDA - Sistem Pengawasan Pajak Daerah</p>
          <div class="meta">
            <div><span>Jenis Rekap</span><strong>${htmlEscape(report.title)}</strong></div>
            <div><span>Periode</span><strong>${htmlEscape(period.month === "all" ? "Semua bulan" : period.month)} ${htmlEscape(period.year === "all" ? "Semua tahun" : period.year)}</strong></div>
            <div><span>Tanggal Cetak</span><strong>${reportPrintDate()}</strong></div>
          </div>
        </header>
        <h2>${htmlEscape(report.title)}</h2>
        ${rowsToHtml(report.rows)}
        <footer>Dokumen ini dihasilkan dari menu Laporan Rekapitulasi.</footer>
        <script>window.onload=()=>window.print()</script>
      </body>
    </html>
  `;
  const win = window.open("", "_blank");
  if (!win) {
    toast("Popup diblokir. Izinkan popup untuk download PDF.");
    return;
  }
  win.document.write(html);
  win.document.close();
  log("DOWNLOAD_LAPORAN_PDF", `${report.title} dibuka untuk cetak PDF`);
  renderLog();
}

function recommendAudit() {
  const existing = new Set(state.audit.map(item => item.npwpd));
  state.wp.filter(wp => wp.risiko === "Tinggi").forEach(wp => {
    if (!existing.has(wp.npwpd)) {
      addAudit(wp, "Risiko tinggi dan perlu pemeriksaan");
      wp.status = "Pemeriksaan";
    }
  });
  log("REKOMENDASI_PEMERIKSAAN", "WP risiko tinggi masuk daftar pemeriksaan");
  saveState();
  toast("Rekomendasi pemeriksaan dibuat");
  renderAll();
}

function addWp() {
  const next = 5000 + state.wp.length + 1;
  state.wp.push({
    npwpd: next,
    nama: `Usaha Baru ${state.wp.length + 1}`,
    namaUsaha: `Usaha Baru ${state.wp.length + 1}`,
    jenis: "Restoran / PBJT Makanan dan/atau Minuman",
    alamat: "Jl. Contoh No.1",
    risiko: "Sedang",
    status: "Nominatif",
    hutang: 2500000,
    omzetLapor: 45000000,
    pajakLapor: 4500000,
    pendapatan: 52000000,
    histori: "Telat 2 bulan",
    bulan: "Mei",
    pemanggilan: "Menunggu",
    tahun: 2026
  });
  log("TAMBAH_WP", `WP ${next} ditambahkan`);
  saveState();
  renderFilters();
  renderAll();
  toast("WP contoh ditambahkan");
}

function exportCsv() {
  const headers = ["NPWPD", "Nama_Objek_Pajak", "Jenis_Pajak", "Alamat", "Klasifikasi_Risiko", "Status_Kepatuhan", "Jumlah_Hutang", "Tanggal_Pelunasan", "Petugas_Konfirmasi"];
  const rows = getFilteredWp().map(wp => [wp.npwpd, getBusinessName(wp), wp.jenis, wp.alamat, wp.risiko, wp.status, getAnnualDebt(wp), wp.tanggalPelunasan || "", wp.petugasKonfirmasi || ""]);
  const csv = [headers, ...rows].map(row => row.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data-pengawasan-pajak.csv";
  a.click();
  URL.revokeObjectURL(url);
  log("EXPORT_CSV", `${rows.length} baris diekspor`);
  renderLog();
}

function exportDataCenter() {
  const headers = ["NPWPD", "Nama_Objek_Pajak", "Jenis_Pajak", "Omzet_Lapor", "Pajak_Lapor", "Histori_Pembayaran", "Hutang_Pajak", "Tanggal_Pelunasan", "Petugas_Konfirmasi", "Status_Kepatuhan"];
  const rows = getFilteredWp().map(wp => [wp.npwpd, getBusinessName(wp), wp.jenis, wp.omzetLapor, wp.pajakLapor, wp.histori, getAnnualDebt(wp), wp.tanggalPelunasan || "", wp.petugasKonfirmasi || "", wp.status]);
  csvDownload("pusat-data-wajib-pajak.csv", [headers, ...rows]);
  log("EXPORT_PUSAT_DATA", `${rows.length} baris pusat data diekspor`);
  renderLog();
  toast("Data pusat data diekspor");
}

function refreshImportedData() {
  syncRowsToDataCenter([...state.dataRaw, ...state.importBuffer, ...state.wp]);
  state.wp = state.wp.map(wp => ({
    ...wp,
    histori: wp.hutang > 0 ? wp.histori : "Tepat waktu",
    pendapatan: Math.round(Math.max(wp.pendapatan || 0, (wp.omzetLapor || 0) * 1.05))
  }));
  log("REFRESH_DATA_IMPORT", `${state.wp.length} WP diperbarui dari data import`);
  saveState();
  renderAll();
  toast("Data import diperbarui");
}

function openWpDetailPage(npwpd) {
  activeDetailNpwpd = npwpd;
  activeDetailMode = "data";
  activeDetailReturnView = "data";
  populateDetailYearFilter(npwpd);
  renderWpDetailPage();
  switchView("detail-wp");
}

function openComplianceDetailPage(npwpd, category = "") {
  activeDetailNpwpd = npwpd;
  activeDetailMode = category || assessCompliance(state.wp.find(item => item.npwpd === npwpd)).category;
  activeDetailReturnView = "kepatuhan";
  populateDetailYearFilter(npwpd);
  renderWpDetailPage();
  switchView("detail-wp");
}

function openComplianceListDetail(npwpd) {
  activeDetailNpwpd = npwpd;
  activeDetailMode = "data";
  activeDetailReturnView = "kepatuhan";
  populateDetailYearFilter(npwpd);
  renderWpDetailPage();
  switchView("detail-wp");
}

function getPaymentRows(npwpd) {
  const imported = [...state.dataRaw, ...state.importBuffer].filter(row => row.npwpd === npwpd);
  const wp = state.wp.find(item => item.npwpd === npwpd);
  const rows = imported.length ? imported : wp ? [wp] : [];
  const map = new Map();
  rows.forEach((row, index) => {
    const key = `${row.tahun || ""}-${row.bulan || index}`;
    map.set(key, row);
  });
  return [...map.values()].sort((a, b) => {
    const yearDiff = Number(a.tahun || 0) - Number(b.tahun || 0);
    if (yearDiff) return yearDiff;
    return monthIndex(a.bulan) - monthIndex(b.bulan);
  });
}

function monthIndex(month) {
  return ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"].indexOf(month);
}

function populateDetailYearFilter(npwpd) {
  const years = [...new Set(getPaymentRows(npwpd).map(row => row.tahun).filter(Boolean))].sort();
  const current = byId("detailYearFilter").value;
  byId("detailYearFilter").innerHTML = `<option value="all">Semua tahun</option>${years.map(year => `<option>${year}</option>`).join("")}`;
  if (current && [...byId("detailYearFilter").options].some(option => option.value === current)) byId("detailYearFilter").value = current;
}

function renderWpDetailPage() {
  const wp = state.wp.find(item => item.npwpd === activeDetailNpwpd);
  if (!wp) return;
  const selectedYear = byId("detailYearFilter")?.value || "all";
  const paymentRows = getPaymentRows(wp.npwpd).filter(row => selectedYear === "all" || String(row.tahun) === String(selectedYear));
  const latestPotential = getLatestPotentialResult(wp.npwpd);
  const latestRisk = getLatestRiskResult(wp.npwpd);
  const nominatif = getNominatifItem(wp.npwpd);
  const assessment = assessCompliance(wp);
  const mode = activeDetailMode === "data" ? assessment.category : activeDetailMode;
  const modeBadge = mode === "Patuh" ? "Rendah" : mode === "Pemeriksaan" ? "Tinggi" : "Sedang";
  byId("pageDetailTitle").textContent = `${mode === "data" ? "Detail" : `Detail ${mode}`} - ${wp.npwpd} ${getBusinessName(wp)}`;
  byId("pageDetailInfo").innerHTML = `
    ${detailItem("Nama", getBusinessName(wp))}
    ${detailItem("Jenis Pajak", wp.jenis)}
    ${detailItem("Alamat", wp.alamat || "-")}
    ${detailItem("Telepon", wp.telepon || "-")}
    ${detailItem("Email", wp.email || "-")}
    ${detailItem("Status", wp.statusAktif || "Aktif")}
    ${detailItem("Tanggal Daftar", wp.tanggalDaftar || "-")}
  `;
  byId("pagePaymentHistory").innerHTML = paymentRows.map(row => `
    <tr>
      <td>${row.bulan || "-"}</td>
      <td>${row.tahun || "-"}</td>
      <td>${rupiah(row.omzetLapor)}</td>
      <td>${rupiah((row.omzetLapor || 0) * 0.1)}</td>
      <td>${rupiah(row.pajakLapor)}</td>
      <td>${getPaymentDate(row) || "-"}</td>
      <td>${row.statusBayar || row.histori || "-"}</td>
      <td>${rupiah(getPaymentRowDebt(row))}</td>
    </tr>
  `).join("") || `<tr><td colspan="8">Belum ada histori pembayaran pada periode ini.</td></tr>`;
  renderComplianceDetailPanels(wp, mode, assessment, latestPotential, latestRisk, nominatif);
}

function renderComplianceDetailPanels(wp, mode, assessment, latestPotential, latestRisk, nominatif) {
  if (mode === "Patuh") {
    byId("pageRiskSummary").innerHTML = `
      <article class="case-card"><strong>Dasar Patuh</strong><small>Risiko ${assessment.risk}, pembayaran ${assessment.paymentLabel}, dan tidak masuk daftar pemeriksaan aktif.</small></article>
      <article class="case-card"><strong>Tindak Lanjut</strong><small>Monitoring rutin periode berikutnya.</small></article>
    `;
    byId("pagePotentialSummary").innerHTML = `
      <article class="case-card status-focus good-focus">
        <div class="rowline"><strong>WP Patuh</strong>${paymentStatusBadge(wp) || `<span class="badge risk-Rendah">PATUH</span>`}</div>
        <small>${assessment.reason}</small>
      </article>
      <article class="case-card"><strong>Catatan Monitoring</strong><small>Selisih ${assessment.gapPercent}% | Ketepatan bayar ${assessment.paymentLabel} | Hutang ${rupiah(getAnnualDebt(wp, Number(wp.tahun) || null))}</small></article>
    `;
    return;
  }
  if (mode === "Monitoring") {
    byId("pageRiskSummary").innerHTML = `
      <article class="case-card"><strong>Dasar Monitoring</strong><small>WP tidak memenuhi 3 kriteria pengawasan untuk masuk DAFNOM.</small></article>
      <article class="case-card"><strong>Tindak Lanjut</strong><small>Monitoring berkala tanpa pemanggilan klarifikasi.</small></article>
    `;
    byId("pagePotentialSummary").innerHTML = `
      <article class="case-card status-focus good-focus">
        <div class="rowline"><strong>WP Monitoring</strong><span class="badge risk-Rendah">MONITORING</span></div>
        <small>${assessment.reason}</small>
      </article>
      <article class="case-card"><strong>Evaluasi 3 Kriteria</strong><small>Risiko ${assessment.risk} | Selisih ${assessment.gapPercent}% | Kurang bayar ${getUnderpaidMonths(wp, Number(wp.tahun) || null)} bulan | Hutang ${rupiah(getAnnualDebt(wp, Number(wp.tahun) || null))}</small></article>
    `;
    return;
  }
  if (mode === "Nominatif") {
    byId("pageRiskSummary").innerHTML = latestRisk ? `
      <article class="case-card"><div class="rowline"><strong>Analisis Risiko</strong><span class="badge risk-${latestRisk.risiko}">${latestRisk.risiko}</span></div><small>Skor ${Number(latestRisk.skorTotal || 0).toFixed(2)} | ${latestRisk.tanggal || "-"}</small></article>
    ` : `<p>Belum ada hasil analisis risiko.</p>`;
    byId("pagePotentialSummary").innerHTML = `
      <article class="case-card status-focus warn-focus">
        <div class="rowline"><strong>WP Nominatif</strong><span class="badge risk-Sedang">${nominatif?.status || "Menunggu"}</span></div>
        <small>${nominatif?.alasan || assessment.reason}</small>
      </article>
      <article class="case-card detail-summary-card">
        <strong>3 Kriteria DAFNOM</strong>
        <div class="detail-stat-grid">
          <span>Risiko<strong>${assessment.risk}</strong></span>
          <span>Selisih<strong>${assessment.gapPercent}%</strong></span>
          <span>Kurang Bayar<strong>${getUnderpaidMonths(wp, Number(wp.tahun) || null)} bulan</strong></span>
          <span>Hutang<strong>${rupiah(getAnnualDebt(wp, Number(wp.tahun) || null))}</strong></span>
        </div>
      </article>
      <article class="case-card detail-summary-card">
        <strong>Uji Potensi</strong>
        ${latestPotential ? `
          <div class="detail-stat-grid two-cols">
            <span>Kategori<strong>${latestPotential.kategori}</strong></span>
            <span>Selisih<strong>${rupiah(latestPotential.selisih)}</strong></span>
          </div>
        ` : `<small>Belum ada uji potensi terbaru.</small>`}
      </article>
    `;
    return;
  }
  byId("pageRiskSummary").innerHTML = `
    <article class="case-card"><strong>Dasar Pemeriksaan</strong><small>Risiko ${assessment.risk} | Selisih ${assessment.gapPercent}% | Hutang ${rupiah(getAnnualDebt(wp, Number(wp.tahun) || null))}</small></article>
    <article class="case-card"><strong>Status Pemanggilan</strong><small>${nominatif?.status || wp.pemanggilan || "-"}</small></article>
  `;
  byId("pagePotentialSummary").innerHTML = `
    <article class="case-card status-focus danger-focus">
      <div class="rowline"><strong>WP Pemeriksaan</strong><span class="badge risk-Tinggi">PEMERIKSAAN</span></div>
      <small>${assessment.reason}</small>
    </article>
    <article class="case-card"><strong>Respons WP</strong><small>${assessment.response}</small></article>
    <article class="case-card"><strong>Rekomendasi</strong><small>Lanjutkan proses pemeriksaan, siapkan dokumen pendukung dan riwayat klarifikasi.</small></article>
  `;
}

function htmlEscape(value) {
  return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function detailPdfSection(title, rows) {
  return `
    <section>
      <h2>${htmlEscape(title)}</h2>
      <table>
        <tbody>
          ${rows.map(row => `<tr><th>${htmlEscape(row[0])}</th><td>${row[1]}</td></tr>`).join("")}
        </tbody>
      </table>
    </section>
  `;
}

function downloadDetailPdf() {
  const wp = state.wp.find(item => item.npwpd === activeDetailNpwpd);
  if (!wp) {
    toast("Pilih detail WP dulu");
    return;
  }
  const selectedYear = byId("detailYearFilter")?.value || "all";
  const paymentRows = getPaymentRows(wp.npwpd).filter(row => selectedYear === "all" || String(row.tahun) === String(selectedYear));
  const latestPotential = getLatestPotentialResult(wp.npwpd);
  const latestRisk = getLatestRiskResult(wp.npwpd);
  const assessment = assessCompliance(wp);
  const periodLabel = selectedYear === "all" ? "Semua tahun" : selectedYear;
  const historyRows = paymentRows.map(row => `
    <tr>
      <td>${htmlEscape(row.bulan || "-")}</td>
      <td>${htmlEscape(row.tahun || "-")}</td>
      <td>${rupiah(row.omzetLapor)}</td>
      <td>${rupiah((row.omzetLapor || 0) * 0.1)}</td>
      <td>${rupiah(row.pajakLapor)}</td>
      <td>${htmlEscape(getPaymentDate(row) || "-")}</td>
      <td>${htmlEscape(row.statusBayar || row.histori || "-")}</td>
      <td>${rupiah(getPaymentRowDebt(row))}</td>
    </tr>
  `).join("") || `<tr><td colspan="8">Belum ada histori pembayaran pada periode ini.</td></tr>`;
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Detail WP ${htmlEscape(wp.npwpd)}</title>
        <style>
          @page { size: A4; margin: 14mm; }
          body { font-family: Arial, sans-serif; color: #111827; margin: 0; font-size: 11px; }
          header { border-bottom: 3px solid #1d4ed8; padding-bottom: 10px; margin-bottom: 14px; }
          h1 { margin: 0; font-size: 20px; }
          h2 { margin: 14px 0 6px; font-size: 13px; color: #1d4ed8; }
          p { margin: 4px 0; color: #4b5563; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 10px; page-break-inside: avoid; }
          th, td { border: 1px solid #cbd5e1; padding: 6px; text-align: left; vertical-align: top; }
          th { background: #dbeafe; font-weight: 700; }
          .info th { width: 28%; }
          .summary-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
          .badge { display: inline-block; padding: 3px 7px; border-radius: 999px; background: #dcfce7; color: #166534; font-weight: 700; }
          .muted { color: #64748b; }
        </style>
      </head>
      <body>
        <header>
          <h1>Detail Wajib Pajak</h1>
          <p>NPWPD ${htmlEscape(wp.npwpd)} - ${htmlEscape(getBusinessName(wp))}</p>
          <p>Periode histori: ${htmlEscape(periodLabel)} | Dicetak: ${new Date().toLocaleString("id-ID")}</p>
        </header>

        ${detailPdfSection("Informasi WP", [
          ["Nama", htmlEscape(getBusinessName(wp))],
          ["Jenis Pajak", htmlEscape(wp.jenis || "-")],
          ["Alamat", htmlEscape(wp.alamat || "-")],
          ["Telepon", htmlEscape(wp.telepon || "-")],
          ["Email", htmlEscape(wp.email || "-")],
          ["Status", htmlEscape(wp.statusAktif || "Aktif")],
          ["Tanggal Daftar", htmlEscape(wp.tanggalDaftar || "-")]
        ]).replace("<table>", "<table class=\"info\">")}

        <div class="summary-grid">
          ${detailPdfSection("Hasil Analisis Risiko", [
            ["Klasifikasi Risiko", htmlEscape(latestRisk?.risiko || assessment.risk || "-")],
            ["Skor Risiko", htmlEscape(latestRisk ? Number(latestRisk.skorTotal || 0).toFixed(2) : "-")],
            ["Tanggal Analisis", htmlEscape(latestRisk?.tanggal || "-")],
            ["Petugas", htmlEscape(latestRisk?.petugas || "-")]
          ])}
          ${detailPdfSection("Hasil Uji Potensi", [
            ["Kategori", htmlEscape(latestPotential?.kategori || "-")],
            ["Potensi Pajak", rupiah(latestPotential?.potensiPajak || 0)],
            ["Pajak Lapor", rupiah(latestPotential?.pajakLapor || wp.pajakLapor || 0)],
            ["Selisih", rupiah(latestPotential?.selisih || 0)]
          ])}
        </div>

        ${detailPdfSection("Kepatuhan", [
          ["Status Kepatuhan", htmlEscape(wp.status || "-")],
          ["Ketepatan Bayar", htmlEscape(assessment.paymentLabel || "-")],
          ["Hutang", rupiah(getAnnualDebt(wp, selectedYear === "all" ? Number(wp.tahun) || null : Number(selectedYear)))],
          ["Pelunasan", htmlEscape(wp.lunas ? `LUNAS ${wp.tanggalPelunasan || ""}` : "Belum lunas")]
        ])}

        <section>
          <h2>Histori Pembayaran</h2>
          <table>
            <thead>
              <tr><th>Bulan</th><th>Tahun</th><th>Omzet</th><th>Pajak</th><th>Pajak Lapor</th><th>Tanggal Bayar</th><th>Status</th><th>Hutang</th></tr>
            </thead>
            <tbody>${historyRows}</tbody>
          </table>
        </section>
        <script>window.onload=()=>window.print()</script>
      </body>
    </html>
  `;
  const win = window.open("", "_blank");
  if (!win) {
    toast("Popup diblokir. Izinkan popup untuk download PDF.");
    return;
  }
  win.document.write(html);
  win.document.close();
  log("DOWNLOAD_DETAIL_WP_PDF", `${getBusinessName(wp)} dibuka untuk cetak PDF`);
  renderLog();
}

function downloadAuditPdfAll() {
  const auditRows = buildAuditPdfRows(getAuditComplianceRows());
  openAuditPdfFromRows(auditRows);
  log("DOWNLOAD_REKAP_PEMERIKSAAN_PDF", `${auditRows.length} WP pemeriksaan dibuka untuk cetak PDF`);
  renderLog();
}

function buildAuditPdfRows(sourceRows) {
  return sourceRows.map(item => {
    const wp = item.wp;
    const latestPotential = getLatestPotentialResult(wp.npwpd);
    const latestRisk = getLatestRiskResult(wp.npwpd);
    const nominatif = getNominatifItem(wp.npwpd);
    const assessment = assessCompliance(wp);
    const gap = getTaxGap(wp, latestPotential);
    const auditYear = Number(latestPotential?.tahun || latestRisk?.tahun || nominatif?.tahun || wp.tahun) || new Date().getFullYear();
    const annualDebt = getAnnualDebt(wp, auditYear);
    const taxGap = latestPotential?.selisih ?? gap.value;
    return {
      npwpd: wp.npwpd,
      nama: getBusinessName(wp),
      jenis: wp.jenis || "-",
      tahun: auditYear,
      risiko: latestRisk?.risiko || wp.risiko || assessment.risk || "-",
      alasan: normalizeAuditReason(item.alasan || assessment.reason) || "-",
      pajakLapor: latestPotential?.pajakLapor || wp.pajakLapor || 0,
      selisih: taxGap,
      hutang: annualDebt,
      total: taxGap + annualDebt,
      status: item.status || wp.status || "Proses"
    };
  });
}

function openAuditPdfFromRows(auditRows) {
  if (!auditRows.length) {
    toast("Belum ada WP yang masuk tahap pemeriksaan");
    return;
  }
  const totalSelisih = auditRows.reduce((sum, row) => sum + row.selisih, 0);
  const totalHutang = auditRows.reduce((sum, row) => sum + row.hutang, 0);
  const totalPengawasan = auditRows.reduce((sum, row) => sum + row.total, 0);
  const tableRows = auditRows.map((row, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${htmlEscape(row.npwpd)}</td>
      <td>${htmlEscape(row.nama)}</td>
      <td>${htmlEscape(row.jenis)}</td>
      <td>${htmlEscape(row.tahun)}</td>
      <td>${htmlEscape(row.risiko)}</td>
      <td>${htmlEscape(row.alasan)}</td>
      <td>${rupiah(row.pajakLapor)}</td>
      <td>${rupiah(row.selisih)}</td>
      <td>${rupiah(row.hutang)}</td>
      <td>${rupiah(row.total)}</td>
      <td>${htmlEscape(row.status)}</td>
    </tr>
  `).join("");
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Rekap WP Pemeriksaan</title>
        <style>
          @page { size: A4 landscape; margin: 8mm; }
          body { font-family: Arial, sans-serif; color: #111827; margin: 0; font-size: 12px; line-height: 1.32; }
          header { border-bottom: 3px solid #dc2626; padding-bottom: 8px; margin-bottom: 10px; }
          h1 { margin: 0; font-size: 23px; color: #991b1b; }
          p { margin: 3px 0; color: #4b5563; font-size: 12px; }
          .meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 8px; }
          .meta div { border: 1px solid #fecaca; background: #fff7f7; padding: 6px 8px; }
          .meta span { display: block; font-size: 10px; text-transform: uppercase; color: #7f1d1d; font-weight: 700; }
          .meta strong { display: block; margin-top: 3px; color: #111827; font-size: 13px; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 8px; page-break-inside: avoid; table-layout: fixed; font-size: 11px; }
          th, td { border: 1px solid #cbd5e1; padding: 4px 5px; text-align: center; vertical-align: middle; word-break: normal; overflow-wrap: anywhere; }
          th { background: #fee2e2; font-weight: 800; color: #7f1d1d; font-size: 11px; }
          td { font-weight: 600; color: #1e293b; }
          th:first-child,td:first-child { width: 4%; white-space: nowrap; }
          th:nth-child(2),td:nth-child(2) { width: 8%; white-space: nowrap; }
          th:nth-child(3),td:nth-child(3) { width: 14%; }
          th:nth-child(4),td:nth-child(4) { width: 13%; }
          th:nth-child(5),td:nth-child(5),th:nth-child(6),td:nth-child(6) { width: 6%; white-space: nowrap; }
          th:nth-child(7),td:nth-child(7) { width: 19%; }
          th:nth-child(8),td:nth-child(8),th:nth-child(9),td:nth-child(9),th:nth-child(10),td:nth-child(10),th:nth-child(11),td:nth-child(11) { width: 8%; white-space: nowrap; }
          th:nth-child(12),td:nth-child(12) { width: 6%; white-space: nowrap; }
          tbody tr:nth-child(even) td { background: #f8fafc; }
          tfoot th, tfoot td { background: #f8fafc; font-weight: 700; }
          .right { text-align: right; }
        </style>
      </head>
      <body>
        <header>
          <h1>Rekap WP Tahap Pemeriksaan</h1>
          <p>BAPENDA - Sistem Pengawasan Pajak Daerah</p>
          <div class="meta">
            <div><span>Jenis Rekap</span><strong>Rekap Pemeriksaan</strong></div>
            <div><span>Jumlah WP</span><strong>${auditRows.length} wajib pajak</strong></div>
            <div><span>Tanggal Cetak</span><strong>${reportPrintDate()}</strong></div>
          </div>
        </header>

        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>NPWPD</th>
              <th>Nama WP</th>
              <th>Jenis Pajak</th>
              <th>Tahun</th>
              <th>Risiko</th>
              <th>Alasan Masuk Pemeriksaan</th>
              <th>Pajak Lapor</th>
              <th>Selisih / Kurang Bayar</th>
              <th>Hutang</th>
              <th>Total Nominal</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
          <tfoot>
            <tr>
              <th colspan="8" class="right">Total Rekap</th>
              <td>${rupiah(totalSelisih)}</td>
              <td>${rupiah(totalHutang)}</td>
              <td>${rupiah(totalPengawasan)}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
        <script>window.onload=()=>window.print()</script>
      </body>
    </html>
  `;
  const win = window.open("", "_blank");
  if (!win) {
    toast("Popup diblokir. Izinkan popup untuk download PDF.");
    return;
  }
  win.document.write(html);
  win.document.close();
}

function showWpDetail(npwpd) {
  const wp = state.wp.find(item => item.npwpd === npwpd);
  if (!wp) return;
  const latestRisk = state.riskWorksheets?.find(item => item.npwpd === npwpd);
  const latestPotential = state.potentialTests?.find(item => item.npwpd === npwpd);
  const nominatif = state.nominatif.find(item => item.npwpd === npwpd);
  const audit = state.audit.find(item => item.npwpd === npwpd);
  const annualDebt = getAnnualDebt(wp);
  const potentialGap = Math.max(0, (wp.pendapatan || 0) * 0.1 - (wp.pajakLapor || 0));
  byId("detailTitle").textContent = `${wp.npwpd} - ${getBusinessName(wp)}`;
  byId("detailBody").innerHTML = `
    ${detailItem("NPWPD", wp.npwpd)}
    ${detailItem("Nama Usaha / Objek Pajak", getBusinessName(wp))}
    ${detailItem("Jenis pajak", wp.jenis)}
    ${detailItem("Omzet", rupiah(wp.omzetLapor))}
    ${detailItem("Pajak", rupiah((wp.omzetLapor || 0) * 0.1))}
    ${detailItem("Pendapatan", rupiah(wp.pendapatan))}
    ${detailItem("Histori pembayaran", wp.histori)}
    ${detailItem("Hutang pajak tahunan", rupiah(annualDebt))}
    ${detailItem("Status pelunasan", wp.lunas ? `${paymentStatusBadge(wp)} ${wp.tanggalPelunasan || ""}` : "Belum lunas")}
    ${detailItem("Petugas konfirmasi", wp.petugasKonfirmasi || "-")}
    ${detailItem("Hasil analisis risiko", latestRisk ? `${latestRisk.risiko} - skor ${Number(latestRisk.skorTotal).toFixed(2)}` : `${wp.risiko} - belum ada kertas kerja terbaru`)}
    ${detailItem("Hasil uji potensi", latestPotential ? `${latestPotential.kategori} - selisih ${rupiah(latestPotential.selisih)}` : potentialGap > 0 ? `Potensi selisih ${rupiah(potentialGap)}` : "Normal")}
    ${detailItem("Status kepatuhan", wp.status)}
    ${detailItem("Status pemanggilan", nominatif?.status || audit?.status || wp.pemanggilan || "-")}
  `;
  byId("detailModal").classList.add("show");
  byId("detailModal").setAttribute("aria-hidden", "false");
}

function detailItem(label, value) {
  return `<article class="detail-item"><span>${label}</span><strong>${value}</strong></article>`;
}

function closeModal() {
  byId("detailModal").classList.remove("show");
  byId("detailModal").setAttribute("aria-hidden", "true");
}

function csvDownload(filename, rows) {
  const csv = rows.map(row => row.map(cell => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function getRiskWorksheetKey(worksheet, index) {
  return worksheet.id || `ROW-${index}`;
}

function getRiskWorksheetById(id) {
  if (String(id || "").startsWith("ROW-")) {
    return (state.riskWorksheets || [])[Number(String(id).replace("ROW-", ""))];
  }
  return (state.riskWorksheets || []).find(item => String(item.id) === String(id));
}

function riskWorksheetDetailMarkup(worksheet) {
  const details = worksheet.details || [];
  return `
    <div class="risk-detail-modal">
      <div class="detail-grid">
        ${detailItem("Nama Objek Pajak", htmlEscape(getBusinessName(worksheet.npwpd)))}
        ${detailItem("NPWPD", htmlEscape(worksheet.npwpd || "-"))}
        ${detailItem("Jenis Pajak", htmlEscape(worksheet.jenis || "-"))}
        ${detailItem("Tahun Pajak", htmlEscape(worksheet.tahun || "-"))}
      </div>
      <div class="table-wrap risk-detail-table">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Indikator</th>
              <th>Uraian Informasi</th>
              <th>Skala</th>
              <th>Bobot</th>
              <th>Skala x Bobot</th>
              <th>Skor Akhir</th>
            </tr>
          </thead>
          <tbody>
            ${details.map(row => `
              <tr>
                <td>${htmlEscape(row.no)}</td>
                <td>${htmlEscape(row.indikator)}</td>
                <td>${htmlEscape(row.uraian)}</td>
                <td>${htmlEscape(row.skalaRisiko)}</td>
                <td>${formatPercent(Number(row.bobot || 0))}</td>
                <td>${htmlEscape(row.rumus || `${row.skalaRisiko} x ${formatPercent(Number(row.bobot || 0))}`)}</td>
                <td>${Number(row.skorAkhir || 0).toFixed(2)}</td>
              </tr>
            `).join("")}
          </tbody>
          <tfoot>
            <tr>
              <th colspan="6">Total Skor Risiko</th>
              <th>${Number(worksheet.skorTotal || 0).toFixed(2)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
      <div class="risk-interpretation">
        Klasifikasi Risiko: <strong class="badge risk-${worksheet.risiko}">${htmlEscape(worksheet.risiko || "-")}</strong>
      </div>
      ${riskScaleGuideMarkup()}
    </div>
  `;
}

function riskScaleGuideMarkup() {
  return `
    <section class="risk-scale-guide">
      <h3>Panduan Skala Risiko</h3>
      <p>1 = Tidak ada indikasi risiko (0%).</p>
      <p>2 = Penyimpangan wajar (1%-25%).</p>
      <p>3 = Anomali ringan (&gt;25%-50%).</p>
      <p>4 = Ketidakpatuhan signifikan (&gt;50%-75%).</p>
      <p>5 = Ketidakpatuhan berat / indikasi fraud (&gt;75%).</p>
      <p>Untuk indikator 1 dan 2: Skala = bulan tidak lapor/bayar dibagi 12 bulan.</p>
      <p>Contoh: 9 bulan tidak lapor -> 9/12 = 75% -> Skala 4.</p>
    </section>
  `;
}

function riskWorksheetPdfTableMarkup(worksheet) {
  const details = worksheet.details || [];
  return `
    <table>
      <thead>
        <tr>
          <th>No</th>
          <th>Indikator</th>
          <th>Uraian Informasi</th>
          <th>Skala</th>
          <th>Bobot</th>
          <th>Skala x Bobot</th>
          <th>Skor Akhir</th>
        </tr>
      </thead>
      <tbody>
        ${details.map(row => `
          <tr>
            <td>${htmlEscape(row.no)}</td>
            <td>${htmlEscape(row.indikator)}</td>
            <td>${htmlEscape(row.uraian)}</td>
            <td>${htmlEscape(row.skalaRisiko)}</td>
            <td>${formatPercent(Number(row.bobot || 0))}</td>
            <td>${htmlEscape(row.rumus || `${row.skalaRisiko} x ${formatPercent(Number(row.bobot || 0))}`)}</td>
            <td>${Number(row.skorAkhir || 0).toFixed(2)}</td>
          </tr>
        `).join("")}
      </tbody>
      <tfoot>
        <tr>
          <th colspan="6">Total Skor Risiko</th>
          <th>${Number(worksheet.skorTotal || 0).toFixed(2)}</th>
        </tr>
      </tfoot>
    </table>
  `;
}

function showRiskWorksheetDetail(id) {
  const worksheet = getRiskWorksheetById(id);
  if (!worksheet) {
    toast("Kertas kerja tidak ditemukan");
    return;
  }
  byId("detailTitle").textContent = `Kertas Kerja Risiko - ${getBusinessName(worksheet.npwpd)}`;
  byId("detailBody").innerHTML = riskWorksheetDetailMarkup(worksheet);
  byId("detailModal").classList.add("show");
  byId("detailModal").setAttribute("aria-hidden", "false");
}

function deleteRiskWorksheet(id) {
  const worksheet = getRiskWorksheetById(id);
  if (!worksheet) {
    toast("Kertas kerja tidak ditemukan");
    return;
  }
  const confirmed = confirm(`Hapus kertas kerja analisis risiko ${getBusinessName(worksheet.npwpd)}?`);
  if (!confirmed) return;
  if (worksheet.id) {
    state.riskWorksheets = (state.riskWorksheets || []).filter(item => item.id !== worksheet.id);
  } else {
    const targetIndex = state.riskWorksheets.indexOf(worksheet);
    if (targetIndex >= 0) state.riskWorksheets.splice(targetIndex, 1);
  }
  log("HAPUS_KERTAS_KERJA_RISIKO", `${getBusinessName(worksheet.npwpd)} dihapus`);
  saveState();
  renderAll();
  toast("Kertas kerja analisis risiko dihapus");
}

function downloadLatestRiskWorksheet() {
  const worksheet = state.riskWorksheets?.[0];
  if (!worksheet) {
    toast("Belum ada kertas kerja untuk diunduh");
    return;
  }
  downloadRiskWorksheetPdf(worksheet.id);
}

function downloadRiskWorksheetCsv(worksheet) {
  const rows = [
    ["KERTAS KERJA ANALISIS RISIKO KEPATUHAN WAJIB PAJAK"],
    ["Tanggal Analisis", worksheet.tanggal],
    ["NPWPD", worksheet.npwpd],
    ["Nama Objek Pajak", getBusinessName(worksheet.npwpd)],
    ["Jenis Pajak", worksheet.jenis],
    ["Tahun Pajak", worksheet.tahun],
    ["Petugas", worksheet.petugas],
    ["Skor Total", worksheet.skorTotal],
    ["Klasifikasi Risiko", worksheet.risiko],
    ["Status Kepatuhan", worksheet.status],
    [],
    ["No", "Indikator", "Uraian Informasi", "Input Data", "Persentase Risiko", "Skala Risiko", "Bobot", "Rumus", "Skor Akhir"],
    ...worksheet.details.map(row => [
      row.no,
      row.indikator,
      row.uraian,
      row.inputData,
      row.persentaseRisiko,
      row.skalaRisiko,
      formatPercent(row.bobot),
      row.rumus || `${row.skalaRisiko} x ${formatPercent(row.bobot)} = ${Number(row.skorAkhir).toFixed(2)}`,
      row.skorAkhir
    ])
  ];
  csvDownload(`kertas-kerja-risiko-${worksheet.npwpd}.csv`, rows);
  log("DOWNLOAD_KERTAS_KERJA", `${worksheet.nama} diunduh`);
  renderLog();
}

function downloadRiskWorksheetPdf(id) {
  const worksheet = getRiskWorksheetById(id);
  if (!worksheet) {
    toast("Kertas kerja tidak ditemukan");
    return;
  }
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Kertas Kerja Risiko ${htmlEscape(worksheet.npwpd)}</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body { font-family: Arial, sans-serif; color: #111827; margin: 0; font-size: 10px; }
          header { border-bottom: 3px solid #1d4ed8; padding-bottom: 10px; margin-bottom: 12px; }
          h1 { margin: 0; font-size: 19px; color: #1d4ed8; }
          p { margin: 4px 0; color: #4b5563; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 10px; page-break-inside: avoid; }
          th, td { border: 1px solid #cbd5e1; padding: 6px; text-align: left; vertical-align: top; }
          th { background: #dbeafe; font-weight: 700; }
          tfoot th { background: #f8fafc; }
          .meta { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
          .meta div { border: 1px solid #cbd5e1; padding: 7px; }
          .meta span { display: block; color: #64748b; font-size: 9px; margin-bottom: 3px; }
          .badge { display: inline-block; padding: 3px 7px; border-radius: 999px; background: #dbeafe; color: #1d4ed8; font-weight: 700; }
        </style>
      </head>
      <body>
        <header>
          <h1>Kertas Kerja Analisis Risiko</h1>
          <p>NPWPD ${htmlEscape(worksheet.npwpd)} - ${htmlEscape(getBusinessName(worksheet.npwpd))}</p>
          <p>Dicetak: ${new Date().toLocaleString("id-ID")}</p>
        </header>
        <section class="meta">
          <div><span>Tanggal Analisis</span><strong>${htmlEscape(worksheet.tanggal || "-")}</strong></div>
          <div><span>Jenis Pajak</span><strong>${htmlEscape(worksheet.jenis || "-")}</strong></div>
          <div><span>Tahun Pajak</span><strong>${htmlEscape(worksheet.tahun || "-")}</strong></div>
          <div><span>Petugas</span><strong>${htmlEscape(worksheet.petugas || "-")}</strong></div>
          <div><span>Skor Total</span><strong>${Number(worksheet.skorTotal || 0).toFixed(2)}</strong></div>
          <div><span>Klasifikasi Risiko</span><strong class="badge">${htmlEscape(worksheet.risiko || "-")}</strong></div>
          <div><span>Status Kepatuhan</span><strong>${htmlEscape(worksheet.status || "-")}</strong></div>
          <div><span>Rumus</span><strong>Skala x Bobot = Skor Akhir</strong></div>
        </section>
        ${riskWorksheetPdfTableMarkup(worksheet)}
        ${riskScaleGuideMarkup()}
        <script>window.onload=()=>window.print()</script>
      </body>
    </html>
  `;
  const win = window.open("", "_blank");
  if (!win) {
    toast("Popup diblokir. Izinkan popup untuk download PDF.");
    return;
  }
  win.document.write(html);
  win.document.close();
  log("DOWNLOAD_KERTAS_KERJA_RISIKO_PDF", `${getBusinessName(worksheet.npwpd)} dibuka untuk cetak PDF`);
  renderLog();
}

function downloadRiskHistory() {
  const rows = state.riskWorksheets || [];
  if (!rows.length) {
    toast("Belum ada riwayat untuk diunduh");
    return;
  }
  csvDownload("riwayat-kertas-kerja-risiko.csv", [
    ["Tanggal_Analisis", "NPWPD", "Nama_Objek_Pajak", "Jenis_Pajak", "Tahun_Pajak", "Petugas", "Skor_Total", "Klasifikasi_Risiko", "Status_Kepatuhan"],
    ...rows.map(item => [item.tanggal, item.npwpd, getBusinessName(item.npwpd), item.jenis, item.tahun, item.petugas, item.skorTotal, item.risiko, item.status])
  ]);
  log("DOWNLOAD_RIWAYAT_RISIKO", `${rows.length} kertas kerja diunduh`);
  renderLog();
}

function switchView(viewId) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === viewId));
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === viewId));
  updateGlobalFiltersForView(viewId);
  if (location.hash !== `#${viewId}`) history.replaceState(null, "", `#${viewId}`);
  if (viewId === "risiko") fillRiskTimeInputs();
}

function toast(message) {
  const el = byId("toast");
  el.textContent = message;
  el.classList.add("show");
  window.setTimeout(() => el.classList.remove("show"), 1800);
}

function bindEvents() {
  byId("loginForm").addEventListener("submit", handleLogin);
  byId("logoutButton").addEventListener("click", logout);
  document.querySelectorAll(".nav-item").forEach(item => item.addEventListener("click", () => switchView(item.dataset.view)));
  document.querySelectorAll("[data-view-jump]").forEach(item => item.addEventListener("click", () => switchView(item.dataset.viewJump)));
  ["searchInput", "taxFilter", "riskFilter", "yearFilter", "monthFilter"].forEach(id => byId(id).addEventListener("input", renderAll));
  byId("riskWpSelect").addEventListener("change", () => fillRiskTimeInputs(true));
  byId("riskYearSelect").addEventListener("input", () => fillRiskTimeInputs(false));
  byId("runRisk").addEventListener("click", calculateRisk);
  byId("downloadRiskWorksheet").addEventListener("click", downloadLatestRiskWorksheet);
  byId("potentialWpSelect").addEventListener("change", fillPotentialPeriodInputs);
  byId("runPotential").addEventListener("click", calculatePotential);
  byId("potentialMonthFilter").addEventListener("input", renderPotentialHistory);
  byId("potentialYearFilter").addEventListener("input", renderPotentialHistory);
  byId("nominatifYearFilter").addEventListener("input", renderNominatif);
  byId("generateNominatif").addEventListener("click", generateNominatif);
  byId("downloadAuditPdfAll").addEventListener("click", downloadAuditPdfAll);
  byId("checkCompliance").addEventListener("click", checkComplianceAutomatically);
  byId("updateCompliance").addEventListener("click", updateComplianceStatus);
  byId("viewComplianceDetail").addEventListener("click", viewComplianceDetail);
  byId("complianceCategoryFilter").addEventListener("input", renderCompliance);
  byId("importDataCenter").addEventListener("click", importDataCenterFile);
  byId("refreshImportedData").addEventListener("click", refreshImportedData);
  byId("detailYearFilter").addEventListener("input", renderWpDetailPage);
  byId("downloadDetailPdf").addEventListener("click", downloadDetailPdf);
  byId("backToDataCenter").addEventListener("click", () => switchView(activeDetailReturnView || "data"));
  byId("reportType").addEventListener("input", renderReports);
  byId("reportMonth").addEventListener("input", renderReports);
  byId("reportYear").addEventListener("input", renderReports);
  byId("downloadReportExcel").addEventListener("click", downloadReportExcel);
  byId("downloadReportPdf").addEventListener("click", downloadReportPdf);
  document.querySelectorAll("[data-close-modal]").forEach(item => item.addEventListener("click", closeModal));
  byId("clearLog").addEventListener("click", () => {
    state.log = [];
    saveState();
    renderLog();
    toast("Log dibersihkan");
  });
  byId("resetData").addEventListener("click", () => {
    state = structuredClone(seed);
    saveState();
    renderFilters();
    renderAll();
    toast("Data kembali ke contoh awal");
  });
}

function openInitialView() {
  const viewId = location.hash.replace("#", "");
  if (viewId && byId(viewId)) switchView(viewId);
  else updateGlobalFiltersForView("overview");
}

syncAnnualDebts();
saveState();
initAuth();
renderFilters();
bindEvents();
renderAll();
openInitialView();
