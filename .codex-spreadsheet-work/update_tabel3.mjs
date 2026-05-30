import fs from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const inputPath = "/Users/gamer/Documents/school/rpl/tubes-uas/test_plan.xlsx";
const previewPath = "/Users/gamer/Documents/school/rpl/tubes-uas/.codex-spreadsheet-work/tabel3-preview.png";

const groupedRows = [
  {
    kelas: "01 - Autentikasi Pelanggan",
    jenis: "Black Box",
    items: [
      ["Registrasi, login, dan logout pelanggan", "NFLUX-F-01"],
    ],
  },
  {
    kelas: "02 - Katalog Film dan Jadwal",
    jenis: "Black Box",
    items: [
      ["Menampilkan daftar dan detail film tayang", "NFLUX-F-02"],
      ["Menampilkan detail film dan jadwal tayang", "NFLUX-F-03"],
      ["Memilih studio, tanggal, dan jam tayang", "NFLUX-F-04"],
    ],
  },
  {
    kelas: "03 - Kursi dan Pemesanan",
    jenis: "Black Box",
    items: [
      ["Menampilkan denah kursi dan status ketersediaan", "NFLUX-F-05"],
      ["Memilih kursi yang masih tersedia", "NFLUX-F-06"],
      ["Membuat pemesanan tiket", "NFLUX-F-07"],
    ],
  },
  {
    kelas: "04 - Pembayaran dan E-Ticket",
    jenis: "Black Box",
    items: [
      ["Memproses pembayaran tiket secara online", "NFLUX-F-08"],
      ["Memperbarui status pemesanan setelah transaksi", "NFLUX-F-09"],
      ["Menerbitkan e-ticket setelah pembayaran berhasil", "NFLUX-F-10"],
    ],
  },
  {
    kelas: "05 - Riwayat Pemesanan",
    jenis: "Black Box",
    items: [
      ["Menampilkan riwayat pemesanan pelanggan", "NFLUX-F-11"],
    ],
  },
  {
    kelas: "06 - Autentikasi Admin",
    jenis: "Black Box",
    items: [
      ["Login admin bioskop", "NFLUX-F-12"],
    ],
  },
  {
    kelas: "07 - Master Data Bioskop",
    jenis: "Black Box",
    items: [
      ["Mengelola data film dan harga tiket", "NFLUX-F-13"],
      ["Mengelola data studio", "NFLUX-F-14"],
      ["Mengelola data kursi pada studio", "NFLUX-F-15"],
    ],
  },
  {
    kelas: "08 - Jadwal Tayang Admin",
    jenis: "Black Box",
    items: [
      ["Menjadwalkan film pada studio dan waktu tertentu", "NFLUX-F-16"],
    ],
  },
  {
    kelas: "09 - Monitoring dan Laporan Admin",
    jenis: "Black Box",
    items: [
      ["Menampilkan data pengguna aplikasi", "NFLUX-F-17"],
      ["Menampilkan data transaksi pemesanan tiket", "NFLUX-F-18"],
      ["Menghasilkan laporan transaksi penjualan", "NFLUX-F-19"],
      ["Memfilter laporan transaksi", "NFLUX-F-20"],
      ["Mengekspor laporan penjualan", "NFLUX-F-21"],
    ],
  },
  {
    kelas: "10 - Akses Petugas",
    jenis: "Black Box",
    items: [
      ["Login petugas bioskop", "NFLUX-F-22"],
      ["Menampilkan halaman mobile validasi e-ticket", "NFLUX-F-23"],
    ],
  },
  {
    kelas: "11 - Validasi QR E-Ticket",
    jenis: "Black Box",
    items: [
      ["Memvalidasi e-ticket melalui QR code", "NFLUX-F-24"],
      ["Menolak e-ticket yang tidak valid", "NFLUX-F-25"],
      ["Memperbarui status tiket setelah validasi", "NFLUX-F-26"],
    ],
  },
  {
    kelas: "12 - Kinerja dan Keandalan",
    jenis: "Kinerja",
    items: [
      ["Cold boot aplikasi kurang dari 2 detik", "NFLUX-NF-01"],
      ["Response time daftar/detail/jadwal film maksimal 2 detik", "NFLUX-NF-02"],
      ["Response time pemilihan kursi dan booking maksimal 3 detik pada 500 pengguna aktif", "NFLUX-NF-03"],
      ["Validasi QR code selesai maksimal 2 detik", "NFLUX-NF-04"],
      ["Uptime sistem minimal 99,9% per bulan", "NFLUX-NF-05", "Keandalan"],
    ],
  },
  {
    kelas: "13 - Keamanan Sistem",
    jenis: "Keamanan",
    items: [
      ["Penerapan role-based access control untuk setiap role", "NFLUX-NF-06"],
      ["Penyimpanan password menggunakan hashing sesuai OWASP", "NFLUX-NF-07"],
      ["Penggunaan payment gateway yang memenuhi PCI DSS", "NFLUX-NF-08"],
      ["Seluruh komunikasi client-server menggunakan HTTPS/TLS", "NFLUX-NF-09"],
    ],
  },
  {
    kelas: "14 - Platform, Aksesibilitas, dan Responsivitas",
    jenis: "Kompatibilitas/Usability",
    items: [
      ["Arsitektur sistem terdiri dari aplikasi pelanggan mobile dan web admin bioskop", "NFLUX-NF-10", "Kompatibilitas"],
      ["Petugas menggunakan web admin mode mobile tanpa aplikasi terpisah", "NFLUX-NF-11", "Kompatibilitas"],
      ["Web admin dapat diakses pada Chrome dan Firefox terbaru", "NFLUX-NF-12", "Kompatibilitas"],
      ["Aplikasi pelanggan berjalan pada Android dan/atau iOS", "NFLUX-NF-13", "Kompatibilitas"],
      ["Fitur petugas dapat diakses melalui web mobile responsif Android/iOS", "NFLUX-NF-14", "Kompatibilitas"],
      ["Alur pemesanan tiket tidak lebih dari 6 langkah utama", "NFLUX-NF-15", "Usability"],
      ["Halaman utama pelanggan memenuhi WCAG 2.2 Level AA", "NFLUX-NF-16", "Usability"],
      ["Aplikasi pelanggan responsif pada perangkat mobile dan tablet", "NFLUX-NF-17", "Kompatibilitas"],
      ["Halaman petugas dioptimalkan untuk mobile camera-first dan tablet", "NFLUX-NF-18", "Kompatibilitas"],
      ["Halaman admin responsif pada perangkat desktop dan tablet", "NFLUX-NF-19", "Kompatibilitas"],
    ],
  },
];

const rows = [];
for (const group of groupedRows) {
  const kelasCode = group.kelas.slice(0, 2);
  group.items.forEach(([butir, skpl, jenis], index) => {
    rows.push([
      group.kelas,
      butir,
      skpl,
      `DUPL-${kelasCode}-${String(index + 1).padStart(2, "0")}`,
      "Sistem",
      jenis ?? group.jenis,
      "QA",
    ]);
  });
}

if (rows.length !== 45) {
  throw new Error(`Expected 45 rows, got ${rows.length}`);
}

const input = await FileBlob.load(inputPath);
const workbook = await SpreadsheetFile.importXlsx(input);
const sheet = workbook.worksheets.items.find((ws) => ws.name === "Tabel 3");

sheet.getRange("B5:H49").values = rows;

const check = await workbook.inspect({
  kind: "table",
  range: "Tabel 3!B3:I49",
  include: "values",
  tableMaxRows: 47,
  tableMaxCols: 8,
});
console.log(check.ndjson);

const preview = await workbook.render({
  sheetName: "Tabel 3",
  range: "B2:I49",
  scale: 1.5,
});
await fs.writeFile(previewPath, Buffer.from(await preview.arrayBuffer()));

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(inputPath);
