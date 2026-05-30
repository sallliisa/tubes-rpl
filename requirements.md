# Functional Requirements
## Pelanggan
- Sistem dapat menyediakan fitur registrasi, login, dan logout akun pelanggan.
- Sistem dapat memungkinkan pelanggan melihat daftar dan detail film yang sedang tayang.
- Sistem dapat menampilkan informasi detail film dan jadwal tayangnya di bioskop.
- Sistem dapat memungkinkan pelanggan memilih lokasi studio, tanggal, dan jam tayang.
- Sistem dapat menampilkan denah kursi beserta status ketersediaannya.
- Sistem dapat memungkinkan pelanggan memilih kursi yang masih tersedia.
- Sistem dapat memungkinkan pelanggan melakukan pemesanan tiket.
- Sistem dapat menyediakan fitur pembayaran tiket secara online.
- Sistem dapat memperbarui status pemesanan dari tiket yang dipesan.
- Sistem dapat menghasilkan e-ticket setelah pembayaran berhasil.
- Sistem dapat memungkinkan pelanggan melihat riwayat pemesanan tiket.

## Admin Bioskop
- Sistem dapat memungkinkan admin login ke dalam sistem.
- Sistem dapat memungkinkan admin mengelola data film dan harga tiketnya.
- Sistem dapat memungkinkan admin mengelola data studio.
- Sistem dapat memungkinkan admin mengelola data kursi pada setiap studio.
- Sistem dapat memungkinkan admin menjadwalkan film di studio pada waktu tertentu.
- Sistem dapat memungkinkan admin melihat data pengguna aplikasi.
- Sistem dapat memungkinkan admin melihat data transaksi pemesanan tiket.
- Sistem dapat menghasilkan laporan transaksi penjualan tiket.
- Sistem dapat memungkinkan admin memfilter laporan berdasarkan tanggal, film, studio, atau status pembayaran.
- Sistem dapat memungkinkan admin melakukan export laporan penjualan.

## Petugas Bioskop
- Sistem dapat memungkinkan petugas login ke dalam sistem.
- Sistem menyediakan halaman web mobile untuk petugas melakukan validasi e-ticket melalui QR code.
- Sistem dapat menyediakan fitur validasi e-ticket pelanggan melalui QR code.
- Sistem dapat menolak e-ticket yang tidak valid.
- Sistem dapat memperbarui status tiket setelah berhasil divalidasi.

# Nonfunctional Requirements
## Performance
- Sistem harus dapat melakukan cold boot aplikasi dalam waktu kurang dari 2 detik
- Sistem harus dapat menampilkan daftar film, detail film, dan jadwal tayang dengan response time maksimal 2 detik pada kondisi normal.
- Sistem harus dapat memproses pemilihan kursi dan pembuatan pemesanan dengan response time maksimal 3 detik pada kondisi maksimal 500 pengguna aktif secara bersamaan.
- Sistem harus dapat memvalidasi QR code e-ticket dalam waktu maksimal 2 detik setelah QR code berhasil dipindai.

## Availability
- Sistem harus memiliki uptime minimal 99.9% per bulan, di luar jadwal maintenance yang diumumkan.

## Security
- Sistem harus menerapkan role-based access control untuk masing-masing role pada aplikasi
- Password pengguna harus disimpan menggunakan algoritma hashing sesuai dengan standar OWASP
- Sistem harus menggunakan payment gateway yang memenuhi standar PCI DSS untuk pemrosesan pembayaran dengan kartu.
- Seluruh komunikasi antara client dan server harus menggunakan HTTPS/TLS.

## Accessibility
- Sistem memiliki 2 aplikasi utama: (1) aplikasi pelanggan (mobile) dan (2) web admin bioskop.
- Petugas bioskop menggunakan web admin bioskop (mode/halaman mobile) khusus untuk validasi e-ticket; tidak ada aplikasi petugas terpisah.
- Sistem admin bioskop harus dapat diakses melalui web browser modern, minimal Google Chrome dan Mozilla Firefox versi terbaru.
- Aplikasi pelanggan harus dapat berjalan pada perangkat Android dan/atau iOS.
- Fitur petugas bioskop (validasi e-ticket) harus dapat diakses melalui web mobile responsif pada perangkat Android dan/atau iOS.
- Alur pemesanan tiket dari memilih film sampai e-ticket terbit tidak boleh lebih dari 6 langkah utama.
- Aplikasi pelanggan dan web admin bioskop harus memenuhi minimal standar WCAG 2.2 Level AA untuk halaman utama pelanggan, terutama halaman daftar film, pemilihan kursi, pembayaran, dan e-ticket.
- Aplikasi pelanggan harus memiliki tampilan responsif pada perangkat mobile dan tablet.
- Halaman/fitur petugas bioskop untuk validasi e-ticket harus dioptimalkan untuk tampilan mobile (camera-first) dan tablet.
- Halaman admin bioskop harus memiliki tampilan responsif pada perangkat desktop dan tablet.
