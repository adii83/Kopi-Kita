# KopiKita V3 · Uji lokal

Buka http://127.0.0.1:8088/meja/3#menu untuk mencoba sebagai tamu dan /staf di profil browser berbeda untuk setiap peran. Gunakan akun lokal privat. Transaksi di aplikasi utama akan masuk laporan.

1. Tambahkan Kopi Susu Aren. Pilih ukuran besar, masukkan nama, cek meja 3 lalu kirim pesanan Rp29.000.
2. Kasir membuka shift. Terima Rp50.000, cek kembalian Rp21.000.
3. Barista melihat pesanan setelah dibayar. Mulai buat, tandai siap, lalu serahkan. Pelanggan melihat perkembangan dalam dialog Pesanan saya.
4. Tutup shift. Periksa laporan admin, menu, aktivitas, staf, pengaturan dan QR.
5. Untuk demo melalui jaringan, siapkan HTTPS lab dan buka admin dari domain yang bisa dijangkau telepon sebelum mencetak QR.

## Hasil

Playwright Chromium menguji alur tunai dua kali pada SQLite sementara. Panel admin lokal PostgreSQL lolos cek login, laporan dan jumlah QR. Tangkapan layar home.png, mobile-hero.png, desktop.png, hp.png, keranjang.png, barista.png, galeri.png dan brand.png. Tidak ditemukan luapan horizontal halaman utama dan panduan merek pada 12 lebar 320–1920 px. Keranjang juga diperiksa di 320 px.

TypeScript dan Vite lulus. PHPUnit 6 tes, 39 pemeriksaan termasuk batas meja, stok, diskon, duplikasi, isolasi sesi, hak peran, urutan status, simulasi QRIS dan pembatalan. Belum menguji pemindaian dengan HP fisik, printer atau layanan lab.


## Dashboard staf · Desember 2026

Pratinjau data simulasi di admin1280.png, kasir1280.png, barista1280.png. Lebar HP di admin390.png, kasir390.png dan barista390.png. Data sintetis dibuat hanya di SQLite sementara. Uji Chromium pada 320, 390, 768, 1024, 1280, dan 1440 px. Cek halaman ringkasan, daftar, pencarian, nominal cepat, navigasi admin, editor menu dan akun, alur pembayaran sampai penyerahan. Uji terpisah di PostgreSQL lokal untuk ringkasan tujuh hari dan editor akun seluler. TypeScript, Vite dan PHPUnit 6 tes dengan 42 pemeriksaan lulus.

## Pemesanan pelanggan dan antrean putih

Cuplikan katalog.png, detail.png, detail-hp.png, keranjang.png, konfirmasi.png, status.png, selesai.png, barista1280.png dan barista390.png memakai data contoh. Keranjang direkam sebelum ekstra susu ditambahkan pada langkah edit. Chromium menguji pencarian, filter roti, detail, gabung dan ubah varian, checkout, kasir dan tiga tahap produksi hingga pelacakan selesai. Uji pelanggan 320–1280 px, beranda 12 lebar hingga 1920 px. Pada layar barista 860, 1024, 1280 dan 1440 px posisi tombol dan tinggi tiket per baris sama. Cek tampilan satu kolom di 320, 390, dan 768 px. Uji Laravel akhir 7 tes dan 47 pemeriksaan.

## 25 Desember 2026 · Versi presentasi

Beranda V4 diuji pada 13 lebar antara 320 dan 1920 px. Tidak ada luapan horizontal di halaman dan judul. Filter pita kategori, navigasi kecil dan galeri dibuka melalui Chromium. Alur QR meja 3 sampai status selesai dengan dua minuman besar di SQLite sementara, dilanjutkan cek admin dan empat entri portal layanan. Tiga peran diuji pada 320, 390, 768, 860, 1024 dan 1280 px. TypeScript, Vite dan 7 tes PHP dengan 47 pemeriksaan lulus. Cuplikan saat ini diambil dari data simulasi baru, terpisah dari demo versi sebelumnya. Lihat DEMO.md untuk batas pengujian.

### Interaksi V4
Playwright Chromium 320–1440 px, mouse dan simulasi sentuh. Zoom gelas 1,032 dan produk 1,06, perpindahan saat gulir, detail dari gelas, keranjang Matcha serta mode minim gerakan lulus. Pengujian ini belum mencakup ponsel fisik atau VM jaringan.
