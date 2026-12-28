# KopiKita | Titik lanjut

## Mulai di sini · 28 Desember 2026

- Versi aktif V4. Katalog dan galeri Teras Jogja diperbarui, lihat docs/FOTO.md. Baca README.md untuk menjalankan hasil clone, KOPIKITA.md untuk arsitektur dan docs/SERAH-TERIMA.md untuk tahap verifikasi. Catatan lama di bawah adalah riwayat. Saat melanjutkan, perbarui ringkasan ini dan tambahkan catatan bertanggal.
- Web siap untuk integrasi tim. Login staf kini terpisah per tab. TypeScript, build Vite, 9 tes PHPUnit dengan SQLite dalam memori, dan Playwright Chromium dengan SQLite sementara lulus. Pemisahan tiga akun staf juga terverifikasi di Docker lokal dengan PostgreSQL dan Redis. HTTPS dan QR melalui HP perlu diverifikasi di lab. Jangan asumsikan akun atau container mesin lama ikut berpindah.
- Halaman meja 3 dan 7 aktif di https://kopikita.online. Generator QR bisa memakai KEDAI_QR_ORIGIN dari app/.env tanpa mengikuti alamat portal admin. Perubahan sudah berjalan di Docker lokal. Salin pembaruan dan setelan ke instalasi yang dipakai untuk mencetak jika berbeda.
- Penyiapan Git menambahkan petunjuk lintas asisten, peta modul, salinan slide tanpa panel peserta, serta aturan Git yang menyertakan Graphify. File lokal .env dan akun tidak boleh dikirim. Folder .git di akar tidak dapat dibuat dari sesi terbatas. Distribusi awal melalui Git bundle di dist, tanpa push dari asisten.
- Prioritas berikutnya adalah menjalankan stack dari clone bersih, mencatat hasil tes nyata, lalu mengintegrasikan layanan teman. Jangan memperluas fitur sebelum tahap ini selesai.

## 24 Desember 2026

Catatan historis V3. Spesifikasi ada di KOPIKITA.md. Salinan slide 1–5, 8 dan 9 untuk tim ada di docs/slides/. Kerangka Laravel dan Compose sudah berjalan. Belum ada repositori Git, domain berbayar atau transaksi nyata.

Ikuti AGENTS.md. Graphify 0.9.132 tersedia melalui uv. Grafik dibuat dari catatan dan slide, bukan bukti fitur telah diimplementasikan.

Windows 16 GiB RAM, 16 prosesor logis. Ruang kosong saat audit sekitar 37 GiB C dan 27 GiB D. Git 2.54, Node 24.15, npm 11.12, Python 3.12.10. Docker Desktop dinyalakan, Engine 29.8.1 dan Compose 5.5.1. Uji hello-world dan mount folder baca-saja berhasil. WSL2 Ubuntu 26.04.1 lokal berbeda dari VM teman.

Laragon di D:/laragon memiliki PHP 8.3.13 tanpa pdo_pgsql aktif dan Composer 2.4.1 di luar PATH. PostgreSQL lokal merespons pada 5432, 8080 dipakai Steam saat audit. Jangan ubah instalasi atau database tersebut. Gunakan Docker terpisah untuk PHP 8.5 dengan pdo_pgsql, Composer 2, PostgreSQL dan Redis. Jangan publikasikan port database ke host kecuali perlu. Stack inti teruji melalui Docker. Periksa kembali port saat startup.

## Lingkungan lokal aktif

Dari akar jalankan docker compose up -d --build lalu docker compose exec app php artisan test. Gunakan docker compose stop untuk berhenti. Beranda aktif di http://127.0.0.1:8088. PHP 8.5.14, Composer 2.11.4, Laravel 13.49.0 di app/, PostgreSQL 18.7, Redis 8.12.2 via Predis 3.8.2, Nginx 1.31.11. Docker mengatur koneksi via environment. Simpan .env akar dan app/.env secara lokal. Jangan hapus volume data. Storage memakai volume runtime untuk izin tulis PHP-FPM. Mount Windows lambat saat instalasi.

Verifikasi HTTP 200 pada / dan /up, empat migrasi, enam tes dan baca-tulis database serta cache berhasil. Predis mengembalikan angka cache sebagai string. Layanan lain seperti Traefik, Reverb, worker dan HTTPS lab belum disiapkan. Baca DESIGN.md sebelum mengubah UI. Gunakan Docker untuk semua perintah PHP, termasuk saat membaca panduan bawaan Laravel.

## 24 Desember 2026 · V3 aktif

Pengguna lebih menyukai foto kopi awal. Gunakan aren.webp, monogram dua K versi kedua dan warna pinus, porselen, madu serta kuningan. Jangan ganti hero dengan interior. Lihat DESIGN.md dan docs/REVIEW.md. Aset gambar konsep dan harga contoh. Panduan /identitas, PDF di docs, master dan ZIP di app/public/brand. Skill yang sebelumnya diminta dihapus tetap dinonaktifkan.

React, Inertia, Vite, Tailwind. Jalankan npx.cmd tsc --noEmit dan npm.cmd run build di app. Docker memakai volume dependencies untuk vendor. PostgreSQL termigrasi. Laravel auth sesi staf, locale waktu Asia/Jakarta. Tiga akun demo dibuat lewat php artisan kedai:akun dalam container lokal. Simpan berkas app/.env.akun-lokal secara privat. Jangan cetak isi atau masukkan ke Git atau Graphify. PHPUnit memakai SQLite :memory: terisolasi.

Aktif di / dan /meja/3#menu. Menu DB, keranjang per tab, checkout, struk, pantau 10 pesanan per sesi. /staf untuk kasir, barista dan admin. Shift, pembayaran manual tunai dan QRIS simulasi, antrean dan penyerahan, laporan harian dan bulanan, CSV dan cetak, log, pengaturan kedai, produk, diskon, akun dan QR. Pembaruan dengan polling sekitar 5 detik. Tautan HTTPS portal staf dapat disetel lewat variabel KEDAI_*_URL di app/.env.example. Layanan eksternal belum dipasang.

Uji 6 tes Laravel, 39 pemeriksaan. Playwright dua kali dari pemesanan sampai laporan dalam container sementara terpisah. Login admin PostgreSQL juga lolos. Selanjutnya integrasi lab bersama tim, HTTPS, DNS dan server layanan. Saat ini loopback saja. QR produksi harus dicetak ulang dari origin HTTPS yang dapat diakses HP. Foto menu, kategori dan opsi minuman masih terbatas pada pilihan bawaan. Data alamat, kontak dan jam buka menunggu pemilik. Belum PWA, Reverb, ekspor XLSX, kontrol akses berbasis jaringan atau pembayaran nyata.


## 24 Desember 2026 · Dashboard staf

Fokus permintaan terakhir pada desain /staf. Hero dan merek V3 tetap. Admin membuka Ringkasan hari ini dengan penjualan 7 hari, menu terlaris, pesanan terbaru. Kasir memiliki pencarian, filter dan pembayaran berdampingan dengan antrean. Barista memakai tiga kolom berdasarkan waktu bayar, pintasan seluler, waktu tunggu berwarna setelah 15 menit, jam WIB dan layar penuh. Kode di app/resources/js/Pages/Staf.tsx, app/resources/css/dashboard.css dan StaffController.php. Riwayat, cetak, pengelolaan menu dan akun tetap ada. Pengaturan dan laporan bisa dibuka sebagai admin. Pembaruan data sekitar 4,5 detik.

Vite dan tsc lulus. PHPUnit kini 6 tes 42 pemeriksaan termasuk agregasi mingguan. Playwright menguji peran dan perpindahan tahap pesanan di container SQLite sementara, cek tambahan halaman admin dengan PostgreSQL. Kedua container uji telah dihapus. Data contoh pada pratinjau bukan data operasional. Lihat docs/REVIEW.md. Tahap lain seperti integrasi lab dan katalog tetap menunggu.

## 24 Desember 2026 · Katalog dan pesanan pelanggan

Pengguna menginginkan latar putih, teks netral dan tiket sejajar tanpa banyak warna. Pertahankan foto hero dan monogram. Ikuti aturan terbaru di DESIGN.md dan app/resources/css/orders.css. /meja/3#menu menampilkan katalog dari DB dengan pencarian dan kategori. Foto atau tombol tambah membuka detail. Varian ukuran, gula, es, ekstra susu, dan jumlah dipilih sebelum masuk keranjang. Pilihan identik digabung di React dan Laravel, beda varian tetap terpisah. Keranjang bisa diubah sebelum konfirmasi. Pembayaran dilakukan di kasir, QRIS simulasi. Pelacakan di Pesanan saya dengan interval sekitar 4,5 detik saat dibuka dan riwayat per sesi. Tampilan barista memakai CSS subgrid di atas 850 px untuk menyejajarkan tombol dan kartu. Di HP setiap tahap punya daftar dan pintasan.

Uji ulang TypeScript, Vite, 7 tes Laravel dengan 47 pemeriksaan, Playwright Chromium meja 3 hingga selesai termasuk varian berbeda total Rp86.000 dan kasir menerima Rp100.000. Data demo di dua container SQLite sementara sudah dibuang. Lihat docs/REVIEW.md. Menu tetap tiga produk contoh, belum ada stok bahan atau foto unggahan. Jaringan lab serta pembayaran nyata tetap di luar perubahan ini.

## 25 Desember 2026 · Versi aktif V4

Instruksi terkini menyederhanakan lingkup untuk tugas sambil mempertahankan fitur dan mengganti seluruh arah frontend. Utamakan KOPIKITA.md, bagian V4 DESIGN.md, dan docs/DEMO.md. Tidak perlu memperluas fitur komersial. Aplikasi tetap Laravel + React/Inertia dengan pemuatan per halaman dan modul staff terpisah. Portal Layanan selalu terlihat setelah login. Empat layanan untuk admin, dua untuk peran lain. Tampilkan status belum dikonfigurasi sampai URL HTTPS tersedia. GNS3 dan jaringan VM belum diuji. Tidak ada perubahan skema atau data produksi dari pengujian.

Aset utama baru kopi-susu.webp hasil ImageGen, Anton dan Outfit lokal. Tampilan web memakai monogram dan nama tebal. Paket logo klasik dipertahankan. Empat container lokal aktif di 127.0.0.1:8088. Uji Chromium pada basis data sementara berhasil dan container tes dihapus. 7 tes, 47 pemeriksaan, TypeScript dan Vite lulus. Langkah berikutnya integrasi lab bersama tim sesuai docs/DEMO.md. Jangan memakai ulang pratinjau atau arahan hero V3 sebagai versi aktif.

## Interaksi pelanggan V4
Gelas utama mengikuti kursor dan guliran secara halus serta membuka detail produk Kopi Susu Aren jika tersedia di kategori Kopi. Nama harus cocok persis. Jika menu berganti nama, periksa kembali tautannya. Gerakan dibatasi pada halaman pelanggan dan mengikuti preferensi minim gerakan. TypeScript, Vite, 7 tes Laravel (47 pemeriksaan) dan Playwright Chromium 320–1440 px lulus. URL HTTPS layanan belum dikonfigurasi. Langkah berikutnya tetap integrasi VM sesuai docs/DEMO.md.

## 26 Desember 2026 · Orientasi
Rute dan interaksi gelas V4 sesuai catatan. Graphify menemukan KopiKita. Saat diperiksa Docker Desktop Linux Engine tidak terhubung dan port lokal 8088 tertutup. Belum mengulang tes. Tidak ada perubahan aplikasi. Nyalakan Docker sebelum demo lokal, lalu lanjutkan integrasi lab sesuai docs/DEMO.md.

## 26 Desember 2026 · Akses portal
Lingkup pengguna frontend dan backend. Portal staf menampilkan tautan sesuai peran. Koordinasikan alamat HTTPS dan akses layanan dengan pengelola server. Docker Desktop keluar dengan kode 1 di sesi terbatas, engine dan localhost belum siap. Buka-KopiKita.cmd disiapkan untuk menjalankan Compose dari Windows dan membuka beranda serta /staf setelah merespons. Belum teruji penuh. Pratinjau sebelumnya ada di docs/layanan.png.

## 26 Desember 2026 · Beranda, meja dan serah terima
Navigasi melayang, interaksi judul dan tombol, panduan memesan, galeri stok, sembilan tambahan menu dan penilaian agregat dari sesi pemilik pesanan selesai. Tautan staf dihapus dari footer, login /staf langsung. Admin memilih satu atau semua QR. Keranjang terpisah per nomor. Panduan docs/SERAH-TERIMA.md. Buka-KopiKita.cmd menjalankan migrasi dan pengunduh foto. TypeScript, build, sintaks PHP tree-sitter, Compose config dan Playwright Chromium 320–1440 dengan respons simulasi lulus termasuk QR meja 3, tampilan cetak, filter, detail, keranjang, konfirmasi, galeri, nilai dan hero. Docker API permission denied, migrasi dan PHPUnit belum berjalan. DNS Unsplash ENOTFOUND, foto stok belum tersimpan atau terverifikasi. Siapkan foto lalu cek di jaringan lab dengan HP dan HTTPS. Jangan membagikan .env aktif atau data lokal.

## 26 Desember 2026 · QA paket web kedua
Pengguna mengizinkan AI. Generator tidak tersedia, gunakan galeri konsep AI lokal dan delapan potongan stok Unsplash yang tersedia. Lihat docs/FOTO.md. Galeri tidak lagi bergantung pada internet. Migrasi kedua hanya menyesuaikan produk sampel Roti Pisang yang belum diubah menjadi Paket Kopi & Kroisan. Validasi keranjang, ID pembaruan staf, peran saat login, kiriman ganda dan identitas percobaan ulang checkout diperketat. TypeScript, Vite, konfigurasi Compose dan parsing 30 berkas PHP lulus. Dua skrip Playwright simulasi di .playwright-cli lulus termasuk 12 produk, 3 galeri, checkout, peran, tunai dan QRIS, staf, laporan, ulasan, navigasi dan cetak. API Docker menolak akses pada PHPUnit dan qa/browser.py. Paket dist/KopiKita-Web.zip ditujukan untuk uji integrasi. Berikutnya jalankan tahap verifikasi docs/SERAH-TERIMA.md serta pengujian fisik di lab.

## 26 Desember 2026 · Penyiapan Git dan konteks lintas asisten
Panduan awal untuk Codex, Claude dan Copilot, README untuk hasil clone, peta modul, serta tujuh slide materi yang dipotong sudah disiapkan. Pemeriksaan daftar file Git menyertakan grafik, laporan, penampil, manifest dan sumber slide. File akun, rahasia aktif, build, cache Graphify, screenshot rapat dan dependensi tidak masuk daftar. Inisialisasi .git di akar ditolak oleh izin sesi. Gunakan bundle lokal untuk clone awal di folder baru lalu tambahkan remote GitHub sendiri. Setelah clone, verifikasi graphify query "KopiKita" dan ikuti docs/SERAH-TERIMA.md. Belum ada push oleh asisten.
## 26 Desember 2026 · Auto-context untuk agent
README.md, AGENTS.md, CLAUDE.md, GEMINI.md, .cursor/rules/kopikita.mdc dan .github/copilot-instructions.md menjadi pintu konteks otomatis untuk agent yang mendukung masing-masing file. graphify-out/README.md menjelaskan artefak yang sengaja dilacak. Inti Graphify tetap terlacak, cache mesin dan path lokal tetap dikecualikan. Repositori bundle perlu diperbarui setelah commit ini.

## 27 Desember 2026 · Verifikasi lokal dan akun demo
Graphify terbaru setelah penyiapan konteks agent berisi 615 nodes, 939 edges, 51 communities dan `graphify query "KopiKita"` berhasil. Dokumen arsitektur, README, AGENTS, CLAUDE, GEMINI, Cursor rules dan Copilot instructions tersedia di repository. Docker lokal kini aktif, `/up`, `/`, `/staf` dan `/meja/3#menu` merespons HTTP 200. Migrasi terbaru `2026_12_26_000002_cafe_pair` sudah dijalankan ke volume lokal. Akun demo tetap privat di app/.env.akun-lokal. PHPUnit lokal berjalan 6 lulus dari 9 dan 3 gagal pada ekspektasi test lama terkait ID transaksi, tipe agregasi nominal PostgreSQL dan throttle review. Playwright dengan API simulasi sebelumnya lulus. Jangan menganggap kegagalan test tersebut sebagai hasil uji final sampai diperbaiki atau disesuaikan. Password tidak dicatat di MEMORY atau Graphify.

## 27 Desember 2026 · Perbaikan akun demo
Docker lokal memperlihatkan tabel users kosong walau app/.env.akun-lokal sudah ada. Penyebabnya perintah kedai:akun sebelumnya berhenti hanya karena file kredensial ada. Console command diperbaiki agar memeriksa database dan memulihkan akun yang hilang dengan password dari file lokal. Setelah dijalankan, admin, kasir dan barista aktif. Playwright Chromium login nyata ke http://127.0.0.1:8088/staf lulus untuk ketiga peran. Jangan kirim file app/.env.akun-lokal ke GitHub.

## 27 Desember 2026 · Teras KopiKita

Teras Jogja dari Studio Image menggantikan salon pada galeri dan login. Panel kasir sejajar, dropdown QR dan tombol cetak dirapikan. TypeScript, Vite dan Playwright Chromium lokal lulus untuk login admin dan kasir, panel kosong, kontrol QR 320–1440 px, pilih meja 3, media cetak serta navigasi galeri. Belum uji cetak fisik atau Safari. Tidak mengubah backend. Selanjutnya cek integrasi lab dan isolasi database uji.

## 27 Desember 2026 · Katalog Teras Jogja

Dua belas foto menu 1000 × 1000 px serta galeri bar dan pastri 2720 × 1530 px memakai visual konsep AI Studio Image mengikuti teras. Playwright Chromium lokal lulus pada 390 dan 1440 px untuk 12 kartu, dialog produk dan tiga slide. Aset statis saja, tanpa perubahan kode. Safari dan perangkat fisik belum diuji. Saat demo periksa cache foto di HP.

## 27 Desember 2026 · Tiga foto utama

Kopi Susu Aren, Matcha Susu dan Kroisan Mentega dibuat ulang dengan Studio Image. Pelanggan dan staf memakai app/resources/images/koleksi.webp melalui URL berversi Vite. TypeScript dan build lulus. Playwright Chromium 390 dan 1440 px lulus untuk 12 kartu, detail dan galeri. Thumbnail staf belum diuji langsung. Bangun ulang Vite saat deploy.

## 28 Desember 2026 - Akses staf lokal
Ketiga akun demo aktif dan sandi di berkas lokal cocok dengan hash PostgreSQL lokal. Tidak ada perubahan akun. Sesi browser belum diuji ulang. Gunakan /staf untuk masuk sesuai peran.

## 28 Desember 2026 · Pemisahan login staf antar-tab

Cookie Laravel sebelumnya membuat /staf di tab baru langsung membuka panel akun yang sama. Login sekarang mengeluarkan pengenal per tab yang tersimpan di sessionStorage. Guard mencocokkannya dengan sesi Laravel dan akun aktif. Keluar menghapus login tab tersebut di cache server. Refresh mempertahankan login, dan navigasi baru ke /staf menampilkan formulir. Pengguna yang masih memakai sesi sebelum pembaruan perlu login kembali.

TypeScript dan build Vite lulus. PHPUnit lulus 9 tes dengan 80 asersi memakai SQLite dalam memori. qa/browser.py lulus di Chromium dengan SQLite sementara. Alurnya mencakup tiga peran dalam satu profil browser, refresh, tab baru, penolakan login tanpa sesi browser yang sesuai, logout, pesanan pelanggan, QR dan laporan. Di Docker lokal, ketiga peran terverifikasi bersama dengan PostgreSQL dan Redis. Lanjutkan verifikasi HTTPS dan QR fisik di lab.

## 28 Desember 2026 · QR meja di domain publik

Generator memakai KEDAI_QR_ORIGIN bila diisi dengan URL HTTPS yang valid. QR dari portal lokal atau internal bisa mengarah ke domain pelanggan. Tautan tiap meja tetap memakai /meja/{nomor}#menu. Pengaturan lokal menunjuk ke https://kopikita.online.

TypeScript, build Vite, 9 tes PHPUnit di SQLite dalam memori dan qa/browser.py di Chromium dengan SQLite sementara lulus. QR meja 3 dan 7 dibaca dari pratinjau cetak portal lokal dan menghasilkan URL publik yang tepat. Chromium ukuran HP membuka URL tersebut dan menampilkan meja yang benar sampai formulir pembayaran. Build server publik berbeda dari build lokal. Setelah pembaruan pada instalasi admin yang dipakai, cetak ulang QR dengan alamat lama dan uji pemindaian di HP fisik.

## 28 Desember 2026 · Desain kartu QR meja

Kartu QR di menu Kedai mengikuti desain cetak dengan logo, nomor meja dan alamat. Cetak semua QR menghasilkan enam kartu per lembar A4. Tingkat koreksi QR naik ke Q. Alamat tujuan tetap /meja/{nomor}#menu.

TypeScript dan build Vite lulus. Dengan SQLite sementara, 12 QR pada hasil PDF Chromium terbaca, berbeda satu sama lain dan mengarah ke meja yang tepat. Tampilan 1366 px dan 390 px tidak melebar. Cetak dari Firefox dan pemindaian kertas belum diuji. Graphify belum diperbarui karena CLI tidak tersedia.
