import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const inputPath = "/Users/gamer/Documents/school/rpl/tubes-uas/test_plan.xlsx";

const criteria = [
  "DITERIMA jika registrasi, login, dan logout berjalan sesuai alur tanpa error. DITOLAK jika salah satu proses gagal atau hasilnya tidak sesuai alur yang diharapkan.",
  "DITERIMA jika daftar film tayang dan informasi ringkasnya tampil lengkap. DITOLAK jika daftar film tidak tampil atau informasi penting tidak tersedia.",
  "DITERIMA jika detail film dan jadwal tayang tampil sesuai film yang dipilih. DITOLAK jika detail atau jadwal tidak tampil atau tidak sesuai.",
  "DITERIMA jika pilihan studio, tanggal, dan jam tayang dapat dipilih dan tersimpan. DITOLAK jika pilihan tidak dapat dipilih atau tidak tersimpan.",
  "DITERIMA jika denah kursi dan status ketersediaan tampil dengan jelas. DITOLAK jika denah kursi tidak tampil atau status kursi tidak sesuai.",
  "DITERIMA jika kursi tersedia dapat dipilih dan masuk ke ringkasan pemesanan. DITOLAK jika kursi tersedia tidak dapat dipilih atau tidak tercatat.",
  "DITERIMA jika sistem berhasil membuat data pemesanan dan menampilkan ringkasan booking. DITOLAK jika booking tidak terbentuk atau ringkasan tidak tampil.",
  "DITERIMA jika instruksi pembayaran berhasil dibuat dan pelanggan dapat lanjut ke kanal pembayaran. DITOLAK jika pembayaran tidak dapat diinisiasi atau instruksi tidak muncul.",
  "DITERIMA jika status pemesanan berubah sesuai hasil transaksi pembayaran. DITOLAK jika status tidak berubah atau berubah tidak sesuai hasil transaksi.",
  "DITERIMA jika e-ticket terbit setelah pembayaran sukses dan dapat ditampilkan. DITOLAK jika e-ticket tidak terbit atau tidak dapat diakses.",
  "DITERIMA jika riwayat pemesanan pelanggan tampil beserta status tiap pemesanan. DITOLAK jika riwayat tidak tampil atau datanya tidak sesuai.",
  "DITERIMA jika admin berhasil masuk ke dashboard dengan kredensial valid. DITOLAK jika login admin gagal atau tidak diarahkan ke dashboard.",
  "DITERIMA jika perubahan data film dan harga tiket tersimpan dan tampil pada daftar film. DITOLAK jika data tidak tersimpan atau tidak diperbarui.",
  "DITERIMA jika perubahan data studio tersimpan dan tampil pada daftar studio. DITOLAK jika data studio tidak tersimpan atau tidak diperbarui.",
  "DITERIMA jika konfigurasi kursi studio berhasil disimpan dan diperbarui. DITOLAK jika data kursi tidak tersimpan atau tidak berubah.",
  "DITERIMA jika jadwal tayang baru tersimpan dan muncul pada daftar jadwal. DITOLAK jika jadwal gagal disimpan atau tidak tampil.",
  "DITERIMA jika daftar pengguna aplikasi tampil dan dapat diakses admin. DITOLAK jika data pengguna tidak tampil atau gagal diakses.",
  "DITERIMA jika data transaksi pemesanan tiket tampil lengkap beserta statusnya. DITOLAK jika data transaksi tidak tampil atau informasinya tidak lengkap.",
  "DITERIMA jika laporan transaksi penjualan berhasil dihasilkan dan ditampilkan. DITOLAK jika laporan tidak terbentuk atau tidak tampil.",
  "DITERIMA jika hasil laporan berubah sesuai filter yang dipilih. DITOLAK jika filter tidak bekerja atau hasil laporan tidak sesuai kriteria.",
  "DITERIMA jika file laporan berhasil dibuat dan dapat diunduh. DITOLAK jika file ekspor tidak terbentuk atau tidak dapat diunduh.",
  "DITERIMA jika petugas berhasil masuk ke halaman validasi e-ticket. DITOLAK jika login petugas gagal atau halaman validasi tidak terbuka.",
  "DITERIMA jika halaman mobile validasi e-ticket tampil dan dapat digunakan. DITOLAK jika halaman tidak tampil dengan benar atau tidak dapat digunakan.",
  "DITERIMA jika QR code valid dikenali dan sistem menyatakan tiket valid. DITOLAK jika QR valid ditolak atau hasil validasi tidak sesuai.",
  "DITERIMA jika QR code tidak valid ditolak oleh sistem dengan informasi yang sesuai. DITOLAK jika QR tidak valid justru diterima atau tidak ada penolakan yang jelas.",
  "DITERIMA jika status tiket berubah menjadi tervalidasi atau telah digunakan setelah scan berhasil. DITOLAK jika status tiket tidak berubah atau berubah tidak sesuai.",
  "DITERIMA jika waktu cold boot aplikasi kurang dari 2 detik. DITOLAK jika waktu cold boot sama dengan atau melebihi 2 detik.",
  "DITERIMA jika response time daftar film, detail film, dan jadwal tayang masing-masing maksimal 2 detik. DITOLAK jika salah satu melebihi 2 detik.",
  "DITERIMA jika response time pilih kursi dan pembuatan booking maksimal 3 detik pada 500 pengguna aktif. DITOLAK jika melebihi 3 detik atau sistem tidak stabil.",
  "DITERIMA jika hasil validasi QR muncul dalam waktu maksimal 2 detik setelah pemindaian. DITOLAK jika hasil validasi melebihi 2 detik.",
  "DITERIMA jika uptime sistem tercatat minimal 99,9% per bulan di luar maintenance. DITOLAK jika uptime berada di bawah 99,9%.",
  "DITERIMA jika setiap role hanya dapat mengakses fitur sesuai hak aksesnya. DITOLAK jika ada role yang bisa mengakses fitur di luar kewenangannya.",
  "DITERIMA jika password tersimpan dalam bentuk hash aman dan bukan plaintext. DITOLAK jika password tersimpan sebagai teks biasa atau hashing tidak sesuai.",
  "DITERIMA jika payment gateway yang dipakai terbukti memenuhi PCI DSS. DITOLAK jika tidak ada bukti kepatuhan PCI DSS.",
  "DITERIMA jika seluruh komunikasi client-server menggunakan HTTPS/TLS. DITOLAK jika masih ada komunikasi yang menggunakan protokol tidak aman.",
  "DITERIMA jika tersedia dua aplikasi utama, yaitu aplikasi pelanggan mobile dan web admin bioskop. DITOLAK jika salah satu aplikasi utama tidak tersedia.",
  "DITERIMA jika fitur petugas tersedia pada web admin mode mobile tanpa aplikasi terpisah. DITOLAK jika petugas memerlukan aplikasi lain atau fitur tidak tersedia di web admin mobile.",
  "DITERIMA jika web admin dapat diakses dan berfungsi pada Chrome dan Firefox terbaru. DITOLAK jika ada browser target yang tidak dapat menjalankan web admin dengan benar.",
  "DITERIMA jika aplikasi pelanggan dapat berjalan pada Android dan/atau iOS sesuai target platform. DITOLAK jika aplikasi tidak dapat berjalan pada platform yang ditargetkan.",
  "DITERIMA jika fitur petugas dapat diakses melalui web mobile responsif pada Android/iOS. DITOLAK jika fitur tidak dapat diakses atau tampilan tidak mendukung perangkat tersebut.",
  "DITERIMA jika alur pemesanan dari pilih film sampai e-ticket terbit tidak lebih dari 6 langkah utama. DITOLAK jika membutuhkan lebih dari 6 langkah utama.",
  "DITERIMA jika halaman yang diuji memenuhi persyaratan WCAG 2.2 Level AA. DITOLAK jika ditemukan pelanggaran yang membuatnya tidak memenuhi Level AA.",
  "DITERIMA jika tampilan aplikasi pelanggan menyesuaikan layar mobile dan tablet tanpa kerusakan layout utama. DITOLAK jika layout rusak atau tidak responsif.",
  "DITERIMA jika halaman petugas nyaman digunakan pada mobile camera-first dan tetap berfungsi baik pada tablet. DITOLAK jika akses kamera, scan, atau layout bermasalah pada perangkat target.",
  "DITERIMA jika halaman admin tetap usable dan responsif pada desktop serta tablet. DITOLAK jika layout atau fungsi utama bermasalah pada salah satu perangkat.",
];

if (criteria.length !== 45) {
  throw new Error(`Expected 45 criteria rows, got ${criteria.length}`);
}

const input = await FileBlob.load(inputPath);
const workbook = await SpreadsheetFile.importXlsx(input);
const sheet = workbook.worksheets.items.find((ws) => ws.name === "Tabel 4");

sheet.getRange("G4:G48").values = criteria.map((text) => [text]);

const check = await workbook.inspect({
  kind: "table",
  range: "Tabel 4!B3:J12",
  include: "values",
  tableMaxRows: 10,
  tableMaxCols: 9,
});
console.log(check.ndjson);

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(inputPath);
