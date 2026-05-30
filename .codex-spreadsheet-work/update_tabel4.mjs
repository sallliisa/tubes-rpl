import fs from "node:fs/promises";
import { FileBlob, SpreadsheetFile } from "@oai/artifact-tool";

const inputPath = "/Users/gamer/Documents/school/rpl/tubes-uas/test_plan.xlsx";
const previewPath = "/Users/gamer/Documents/school/rpl/tubes-uas/.codex-spreadsheet-work/tabel4-preview.png";

const testCases = [
  {
    id: "DUPL-01-01",
    desc: "Verifikasi fitur registrasi, login, dan logout pelanggan.",
    procedure: "Lakukan registrasi akun baru, login dengan akun tersebut, lalu logout dari aplikasi pelanggan.",
    input: "<Tekan> menu daftar; isi nama, email, dan password valid; <Klik> tombol daftar; <Tekan> menu login; isi email dan password valid; <Klik> tombol login; <Klik> tombol logout",
    expected: "Akun baru berhasil dibuat, pelanggan berhasil masuk ke aplikasi, lalu sesi berakhir setelah logout.",
  },
  {
    id: "DUPL-02-01",
    desc: "Verifikasi daftar film tayang dan detail ringkas film dapat ditampilkan.",
    procedure: "Buka halaman daftar film dan amati film yang sedang tayang beserta informasi ringkasnya.",
    input: "<Klik> menu daftar film",
    expected: "Sistem menampilkan daftar film yang sedang tayang berikut poster, judul, rating, dan informasi ringkas lain yang tersedia.",
  },
  {
    id: "DUPL-02-02",
    desc: "Verifikasi detail film dan jadwal tayang dapat ditampilkan.",
    procedure: "Pilih salah satu film yang sedang tayang dan buka halaman detail film.",
    input: "<Klik> salah satu kartu film pada daftar film",
    expected: "Sistem menampilkan detail film beserta jadwal tayang yang tersedia untuk film tersebut.",
  },
  {
    id: "DUPL-02-03",
    desc: "Verifikasi pelanggan dapat memilih studio, tanggal, dan jam tayang.",
    procedure: "Dari halaman detail film, pilih kombinasi studio, tanggal, dan jam tayang yang tersedia.",
    input: "<Klik> pilihan studio; <Klik> pilihan tanggal tayang; <Klik> pilihan jam tayang",
    expected: "Pilihan studio, tanggal, dan jam tayang tersimpan dan sistem melanjutkan ke proses pemilihan kursi.",
  },
  {
    id: "DUPL-03-01",
    desc: "Verifikasi denah kursi dan status ketersediaan kursi ditampilkan.",
    procedure: "Buka halaman pemilihan kursi untuk jadwal tayang yang valid dan amati denah kursi yang ditampilkan.",
    input: "<Klik> lanjut ke halaman pilih kursi dari jadwal tayang yang dipilih",
    expected: "Sistem menampilkan denah kursi lengkap dengan penanda kursi tersedia, terisi, atau tidak dapat dipilih.",
  },
  {
    id: "DUPL-03-02",
    desc: "Verifikasi pelanggan dapat memilih kursi yang masih tersedia.",
    procedure: "Pilih satu atau lebih kursi yang berstatus tersedia pada denah kursi.",
    input: "<Klik> kursi dengan status tersedia",
    expected: "Kursi yang dipilih ditandai sebagai kursi terpilih dan masuk ke ringkasan pemesanan.",
  },
  {
    id: "DUPL-03-03",
    desc: "Verifikasi sistem dapat membuat pemesanan tiket.",
    procedure: "Setelah kursi dipilih, lanjutkan proses pemesanan hingga draft booking dibuat.",
    input: "<Klik> tombol lanjutkan pemesanan setelah memilih kursi",
    expected: "Sistem membuat data pemesanan tiket dan menampilkan ringkasan booking untuk dilanjutkan ke pembayaran.",
  },
  {
    id: "DUPL-04-01",
    desc: "Verifikasi pembayaran tiket online dapat diproses.",
    procedure: "Lakukan inisiasi pembayaran untuk booking yang masih valid dengan metode pembayaran yang tersedia.",
    input: "<Klik> tombol bayar; <Klik> pilih metode pembayaran online; <Klik> konfirmasi pembayaran",
    expected: "Sistem membuat instruksi pembayaran dan meneruskan pelanggan ke kanal pembayaran yang dipilih.",
  },
  {
    id: "DUPL-04-02",
    desc: "Verifikasi status pemesanan diperbarui setelah transaksi pembayaran.",
    procedure: "Selesaikan pembayaran untuk booking yang valid dan amati status pemesanan setelah notifikasi pembayaran diterima.",
    input: "Booking valid dengan status menunggu pembayaran; notifikasi pembayaran sukses dari gateway",
    expected: "Status pemesanan berubah sesuai hasil transaksi dan ditandai telah dibayar saat pembayaran berhasil.",
  },
  {
    id: "DUPL-04-03",
    desc: "Verifikasi e-ticket diterbitkan setelah pembayaran berhasil.",
    procedure: "Gunakan booking yang telah dibayar sukses dan buka detail pemesanan atau halaman e-ticket.",
    input: "Booking dengan pembayaran sukses",
    expected: "Sistem menghasilkan e-ticket yang terhubung dengan pemesanan dan dapat ditampilkan kepada pelanggan.",
  },
  {
    id: "DUPL-05-01",
    desc: "Verifikasi riwayat pemesanan pelanggan dapat ditampilkan.",
    procedure: "Masuk sebagai pelanggan yang memiliki data pemesanan dan buka menu riwayat pemesanan.",
    input: "<Klik> menu riwayat pemesanan",
    expected: "Sistem menampilkan daftar riwayat pemesanan pelanggan beserta status tiap pemesanan.",
  },
  {
    id: "DUPL-06-01",
    desc: "Verifikasi admin dapat login ke sistem.",
    procedure: "Buka halaman login admin lalu masukkan kredensial admin yang valid.",
    input: "<Tekan> halaman login admin; isi email/username admin dan password valid; <Klik> tombol login",
    expected: "Admin berhasil masuk ke dashboard admin bioskop.",
  },
  {
    id: "DUPL-07-01",
    desc: "Verifikasi admin dapat mengelola data film dan harga tiket.",
    procedure: "Tambahkan atau ubah data film pada modul manajemen film kemudian simpan perubahan.",
    input: "<Klik> menu film; <Klik> tambah/ubah film; isi data film dan harga tiket; <Klik> simpan",
    expected: "Perubahan data film dan harga tiket tersimpan dan tampil pada daftar film admin.",
  },
  {
    id: "DUPL-07-02",
    desc: "Verifikasi admin dapat mengelola data studio.",
    procedure: "Tambahkan atau ubah data studio pada modul studio lalu simpan perubahan.",
    input: "<Klik> menu studio; <Klik> tambah/ubah studio; isi data studio; <Klik> simpan",
    expected: "Perubahan data studio tersimpan dan tampil pada daftar studio.",
  },
  {
    id: "DUPL-07-03",
    desc: "Verifikasi admin dapat mengelola data kursi pada studio.",
    procedure: "Buka detail salah satu studio kemudian tambahkan atau ubah konfigurasi kursi pada studio tersebut.",
    input: "<Klik> menu studio; <Klik> detail studio; <Klik> tambah/ubah kursi; isi konfigurasi kursi; <Klik> simpan",
    expected: "Data kursi pada studio tersimpan dan konfigurasi kursi studio diperbarui.",
  },
  {
    id: "DUPL-08-01",
    desc: "Verifikasi admin dapat menjadwalkan film pada studio dan waktu tertentu.",
    procedure: "Buka modul jadwal tayang, buat jadwal baru untuk film dan studio tertentu, lalu simpan.",
    input: "<Klik> menu jadwal tayang; <Klik> tambah jadwal; <Klik> pilih film, studio, tanggal, dan jam; <Klik> simpan",
    expected: "Jadwal tayang baru tersimpan dan muncul pada daftar jadwal admin.",
  },
  {
    id: "DUPL-09-01",
    desc: "Verifikasi admin dapat melihat data pengguna aplikasi.",
    procedure: "Masuk ke dashboard admin lalu buka modul data pengguna.",
    input: "<Klik> menu data pengguna",
    expected: "Sistem menampilkan daftar pengguna aplikasi yang terdaftar.",
  },
  {
    id: "DUPL-09-02",
    desc: "Verifikasi admin dapat melihat data transaksi pemesanan tiket.",
    procedure: "Masuk ke dashboard admin lalu buka modul transaksi pemesanan tiket.",
    input: "<Klik> menu transaksi",
    expected: "Sistem menampilkan data transaksi pemesanan tiket beserta informasi statusnya.",
  },
  {
    id: "DUPL-09-03",
    desc: "Verifikasi sistem dapat menghasilkan laporan transaksi penjualan.",
    procedure: "Buka modul laporan dan lakukan generate laporan transaksi tanpa atau dengan filter dasar.",
    input: "<Klik> menu laporan; <Klik> tombol tampilkan/generate laporan",
    expected: "Sistem menampilkan laporan transaksi penjualan sesuai data yang tersedia.",
  },
  {
    id: "DUPL-09-04",
    desc: "Verifikasi admin dapat memfilter laporan transaksi.",
    procedure: "Terapkan filter laporan berdasarkan tanggal, film, studio, atau status pembayaran lalu tampilkan hasilnya.",
    input: "<Klik> menu laporan; <Klik> pilih filter tanggal/film/studio/status pembayaran; <Klik> terapkan filter",
    expected: "Sistem menampilkan laporan transaksi yang sudah tersaring sesuai kriteria filter yang dipilih.",
  },
  {
    id: "DUPL-09-05",
    desc: "Verifikasi admin dapat mengekspor laporan penjualan.",
    procedure: "Setelah laporan transaksi ditampilkan, lakukan proses ekspor laporan ke format yang disediakan.",
    input: "<Klik> menu laporan; <Klik> tombol export; <Klik> pilih format file",
    expected: "Sistem menghasilkan file ekspor laporan penjualan yang dapat diunduh admin.",
  },
  {
    id: "DUPL-10-01",
    desc: "Verifikasi petugas bioskop dapat login ke sistem.",
    procedure: "Buka halaman login petugas atau mode petugas pada web admin dan masukkan kredensial petugas yang valid.",
    input: "<Tekan> halaman login petugas; isi akun petugas dan password valid; <Klik> tombol login",
    expected: "Petugas berhasil masuk ke halaman validasi e-ticket.",
  },
  {
    id: "DUPL-10-02",
    desc: "Verifikasi halaman mobile untuk validasi e-ticket dapat ditampilkan.",
    procedure: "Akses halaman petugas melalui perangkat atau viewport mobile setelah login.",
    input: "<Klik> menu validasi e-ticket pada tampilan mobile",
    expected: "Sistem menampilkan halaman web mobile validasi e-ticket yang siap digunakan petugas.",
  },
  {
    id: "DUPL-11-01",
    desc: "Verifikasi e-ticket dapat divalidasi melalui QR code.",
    procedure: "Pindai QR code dari e-ticket yang masih valid menggunakan fitur validasi petugas.",
    input: "<Klik> tombol scan/validasi; arahkan kamera ke QR code e-ticket valid",
    expected: "Sistem menerima QR code valid dan menampilkan hasil bahwa tiket valid untuk masuk.",
  },
  {
    id: "DUPL-11-02",
    desc: "Verifikasi sistem menolak e-ticket yang tidak valid.",
    procedure: "Pindai QR code yang salah format, tidak terdaftar, atau tiket yang sudah tidak berlaku.",
    input: "<Klik> tombol scan/validasi; arahkan kamera ke QR code tidak valid",
    expected: "Sistem menolak e-ticket dan menampilkan informasi bahwa tiket tidak valid atau tidak dapat digunakan.",
  },
  {
    id: "DUPL-11-03",
    desc: "Verifikasi status tiket diperbarui setelah validasi berhasil.",
    procedure: "Lakukan validasi terhadap e-ticket yang valid lalu periksa status tiket sesudah proses berhasil.",
    input: "QR code e-ticket valid yang belum pernah digunakan",
    expected: "Status tiket diperbarui menjadi telah digunakan atau tervalidasi setelah proses validasi berhasil.",
  },
  {
    id: "DUPL-12-01",
    desc: "Verifikasi waktu cold boot aplikasi kurang dari 2 detik.",
    procedure: "Jalankan aplikasi dari kondisi belum aktif lalu ukur waktu hingga aplikasi siap digunakan.",
    input: "<Tekan> jalankan aplikasi dari kondisi cold start",
    expected: "Aplikasi siap digunakan dalam waktu kurang dari 2 detik.",
  },
  {
    id: "DUPL-12-02",
    desc: "Verifikasi response time daftar film, detail film, dan jadwal tayang maksimal 2 detik.",
    procedure: "Akses halaman daftar film, detail film, dan jadwal tayang pada kondisi normal lalu ukur waktu responsnya.",
    input: "<Klik> halaman daftar film; <Klik> detail film; <Klik> jadwal tayang",
    expected: "Setiap permintaan daftar film, detail film, dan jadwal tayang selesai dengan response time maksimal 2 detik.",
  },
  {
    id: "DUPL-12-03",
    desc: "Verifikasi response time pemilihan kursi dan pembuatan booking maksimal 3 detik pada 500 pengguna aktif.",
    procedure: "Lakukan uji beban dengan 500 pengguna aktif yang melakukan pemilihan kursi dan pembuatan booking lalu ukur waktu respons sistem.",
    input: "Skenario uji beban 500 pengguna aktif simultan pada fitur pilih kursi dan booking",
    expected: "Sistem memproses pemilihan kursi dan pembuatan booking dengan response time maksimal 3 detik.",
  },
  {
    id: "DUPL-12-04",
    desc: "Verifikasi validasi QR code selesai maksimal 2 detik.",
    procedure: "Pindai QR code e-ticket yang valid dan ukur waktu sejak QR code dipindai hingga hasil validasi muncul.",
    input: "<Klik> tombol scan; arahkan kamera ke QR code valid",
    expected: "Hasil validasi e-ticket tampil dalam waktu maksimal 2 detik setelah QR code berhasil dipindai.",
  },
  {
    id: "DUPL-12-05",
    desc: "Verifikasi uptime sistem minimal 99,9% per bulan.",
    procedure: "Pantau ketersediaan layanan selama periode satu bulan di luar jadwal maintenance yang diumumkan.",
    input: "Data monitoring uptime layanan selama satu bulan",
    expected: "Persentase uptime sistem tercatat minimal 99,9% per bulan di luar maintenance terjadwal.",
  },
  {
    id: "DUPL-13-01",
    desc: "Verifikasi role-based access control diterapkan untuk setiap role.",
    procedure: "Uji akses fitur menggunakan akun pelanggan, admin, dan petugas sesuai hak akses masing-masing.",
    input: "Akun pelanggan, akun admin, dan akun petugas dengan role aktif",
    expected: "Setiap role hanya dapat mengakses fitur yang sesuai dengan hak aksesnya dan ditolak dari fitur yang tidak berwenang.",
  },
  {
    id: "DUPL-13-02",
    desc: "Verifikasi password disimpan menggunakan hashing sesuai standar OWASP.",
    procedure: "Periksa data penyimpanan password pada basis data atau log sistem dan validasi bahwa password tidak tersimpan dalam bentuk plaintext.",
    input: "Data akun pengguna yang tersimpan pada basis data",
    expected: "Password tersimpan dalam bentuk hash yang sesuai praktik aman dan tidak tersimpan sebagai teks biasa.",
  },
  {
    id: "DUPL-13-03",
    desc: "Verifikasi payment gateway yang digunakan memenuhi PCI DSS.",
    procedure: "Periksa konfigurasi integrasi payment gateway dan dokumen kepatuhan penyedia layanan pembayaran.",
    input: "Konfigurasi payment gateway dan bukti kepatuhan penyedia",
    expected: "Sistem menggunakan payment gateway yang memiliki kepatuhan PCI DSS untuk pemrosesan pembayaran kartu.",
  },
  {
    id: "DUPL-13-04",
    desc: "Verifikasi seluruh komunikasi client-server menggunakan HTTPS/TLS.",
    procedure: "Akses aplikasi pelanggan, web admin, dan endpoint terkait lalu periksa protokol komunikasi yang digunakan.",
    input: "<Klik> akses aplikasi pelanggan; <Klik> akses web admin; kirim permintaan ke endpoint sistem",
    expected: "Seluruh komunikasi antara client dan server berlangsung melalui HTTPS/TLS.",
  },
  {
    id: "DUPL-14-01",
    desc: "Verifikasi sistem terdiri dari aplikasi pelanggan mobile dan web admin bioskop.",
    procedure: "Identifikasi komponen aplikasi yang tersedia untuk pelanggan dan admin pada implementasi sistem.",
    input: "Aplikasi pelanggan mobile dan web admin bioskop yang telah dideploy",
    expected: "Tersedia dua aplikasi utama yaitu aplikasi pelanggan mobile dan web admin bioskop.",
  },
  {
    id: "DUPL-14-02",
    desc: "Verifikasi petugas menggunakan web admin mode mobile tanpa aplikasi terpisah.",
    procedure: "Akses fitur petugas dan pastikan fitur tersebut tersedia pada web admin dalam mode atau halaman mobile.",
    input: "<Klik> akses web admin melalui perangkat mobile; <Klik> buka fitur validasi petugas",
    expected: "Fitur petugas tersedia pada web admin mode mobile dan tidak membutuhkan aplikasi petugas terpisah.",
  },
  {
    id: "DUPL-14-03",
    desc: "Verifikasi web admin dapat diakses melalui Google Chrome dan Mozilla Firefox terbaru.",
    procedure: "Buka web admin menggunakan browser Chrome dan Firefox versi terbaru lalu uji akses halaman utama dan modul utama.",
    input: "<Klik> buka web admin di Google Chrome terbaru; <Klik> buka web admin di Mozilla Firefox terbaru",
    expected: "Web admin dapat diakses dan berfungsi pada Google Chrome serta Mozilla Firefox versi terbaru.",
  },
  {
    id: "DUPL-14-04",
    desc: "Verifikasi aplikasi pelanggan berjalan pada Android dan/atau iOS.",
    procedure: "Instal atau akses aplikasi pelanggan pada perangkat Android dan/atau iOS kemudian jalankan fungsi utamanya.",
    input: "<Tekan> jalankan aplikasi pelanggan pada perangkat Android dan/atau iOS",
    expected: "Aplikasi pelanggan dapat dijalankan dan digunakan pada perangkat Android dan/atau iOS.",
  },
  {
    id: "DUPL-14-05",
    desc: "Verifikasi fitur petugas dapat diakses melalui web mobile responsif pada Android/iOS.",
    procedure: "Buka fitur validasi petugas melalui browser mobile pada perangkat Android atau iOS dan uji tampilan serta aksesnya.",
    input: "<Klik> buka fitur validasi petugas pada browser mobile Android/iOS",
    expected: "Fitur petugas dapat diakses dengan baik melalui web mobile responsif pada perangkat Android atau iOS.",
  },
  {
    id: "DUPL-14-06",
    desc: "Verifikasi alur pemesanan tiket tidak lebih dari 6 langkah utama.",
    procedure: "Hitung langkah utama yang diperlukan pelanggan sejak memilih film sampai e-ticket diterbitkan.",
    input: "<Klik> pilih film; <Klik> pilih jadwal; <Klik> pilih kursi; <Klik> buat pemesanan; <Klik> lakukan pembayaran; <Klik> buka e-ticket",
    expected: "Alur pemesanan tiket dari memilih film sampai e-ticket terbit selesai dalam paling banyak 6 langkah utama.",
  },
  {
    id: "DUPL-14-07",
    desc: "Verifikasi halaman utama pelanggan memenuhi WCAG 2.2 Level AA.",
    procedure: "Lakukan pengujian aksesibilitas pada halaman utama pelanggan dan halaman penting yang ditentukan terhadap kriteria WCAG 2.2 Level AA.",
    input: "Halaman daftar film, pemilihan kursi, pembayaran, dan e-ticket pada aplikasi pelanggan",
    expected: "Halaman yang diuji memenuhi persyaratan minimum WCAG 2.2 Level AA.",
  },
  {
    id: "DUPL-14-08",
    desc: "Verifikasi aplikasi pelanggan responsif pada perangkat mobile dan tablet.",
    procedure: "Uji tampilan aplikasi pelanggan pada beberapa ukuran layar mobile dan tablet lalu periksa penyesuaian layout.",
    input: "<Klik> buka aplikasi pelanggan pada viewport mobile dan tablet",
    expected: "Tampilan aplikasi pelanggan menyesuaikan ukuran layar mobile dan tablet tanpa kerusakan layout utama.",
  },
  {
    id: "DUPL-14-09",
    desc: "Verifikasi halaman petugas dioptimalkan untuk mobile camera-first dan tablet.",
    procedure: "Uji halaman validasi petugas pada perangkat mobile dan tablet dengan fokus pada akses kamera dan tampilan proses scan QR.",
    input: "<Klik> buka halaman validasi petugas pada mobile dan tablet; <Klik> aktifkan kamera untuk scan QR",
    expected: "Halaman petugas nyaman digunakan pada mobile camera-first dan tetap berfungsi baik pada tablet.",
  },
  {
    id: "DUPL-14-10",
    desc: "Verifikasi halaman admin responsif pada perangkat desktop dan tablet.",
    procedure: "Buka halaman admin pada viewport desktop dan tablet lalu periksa navigasi, tabel, dan form utama.",
    input: "<Klik> buka web admin pada viewport desktop; <Klik> buka web admin pada viewport tablet",
    expected: "Halaman admin tetap dapat digunakan dengan layout responsif pada perangkat desktop dan tablet.",
  },
];

if (testCases.length !== 45) {
  throw new Error(`Expected 45 test cases, got ${testCases.length}`);
}

const rows = testCases.map((tc) => [
  tc.id,
  tc.desc,
  tc.procedure,
  tc.input,
  tc.expected,
  "DITERIMA / DITOLAK",
  null,
  null,
  false,
]);

const input = await FileBlob.load(inputPath);
const workbook = await SpreadsheetFile.importXlsx(input);
const sheet = workbook.worksheets.items.find((ws) => ws.name === "Tabel 4");

sheet.getRange("B4:J48").values = rows;

const check = await workbook.inspect({
  kind: "table",
  range: "Tabel 4!B2:J20",
  include: "values",
  tableMaxRows: 19,
  tableMaxCols: 9,
});
console.log(check.ndjson);

const preview = await workbook.render({
  sheetName: "Tabel 4",
  range: "B2:J20",
  scale: 1.5,
});
await fs.writeFile(previewPath, Buffer.from(await preview.arrayBuffer()));

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(inputPath);
