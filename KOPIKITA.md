# KopiKita · Proyek Manajemen Jaringan

Keputusan 25 Desember 2026. Satu kedai, satu aplikasi, satu fitur utama untuk demo. Pertahankan pekerjaan yang sudah jadi. Batasi penambahan fitur sampai integrasi lab selesai. Petunjuk menjalankan dan hasil uji ada di MEMORY.md.

## Batas proyek

Pelanggan memesan dari QR meja atau memilih bawa pulang. Kasir membuka shift dan mengonfirmasi pembayaran. Barista menyiapkan pesanan. Pelanggan memantau status di sesi yang sama. Staf masuk melalui /staf untuk memakai portal aplikasi. Admin dapat mengelola menu, akun, meja, laporan dan pengaturan. Fitur pendukung ini tetap tersedia dan tidak perlu semuanya didemokan.

## Arsitektur

```text
Ponsel / PC
    │
    ├── Lokal 127.0.0.1:8088
    └── Lab HTTPS portal.kopikita.lan → Traefik (rencana)
                │
              Nginx → Laravel 13 / PHP-FPM 8.5
                          ├── PostgreSQL · data kedai
                          └── Redis · sesi dan cache
```

- Satu proyek Compose lokal dengan empat kontainer. Satu origin aplikasi untuk /, /meja/{nomor}, /staf, /identitas dan endpoint JSON. Sesi pelanggan memakai cookie Laravel. Login staf berlaku per tab. Browser menyimpan pengenal login di sessionStorage, lalu guard staf memeriksa pengenal dan sesi Laravel di server. React dan Inertia memuat modul halaman sesuai rute. Font dan gambar dilayani lokal.
- app/resources/js/Pages berisi titik masuk. Cafe.tsx mengelola keranjang, pelacakan dan komponen transaksi bersama. staff/Admin.tsx mengelola tampilan bisnis, staff/Orders.tsx untuk kasir dan barista, staff/shared.tsx untuk komponen serta tipe bersama. Services.tsx merender portal staf. CafeController memvalidasi pesanan dan menghitung ulang harga. StaffController menangani autentikasi, panel dan perubahan status.
- Ambil status setiap 4,5 detik saat layar terkait dibuka. Gunakan PHP dan basis data yang ada. Reverb, Echo, worker tambahan, PWA, stok bahan, banyak cabang dan pembayaran sungguhan ditunda. QRIS hanya simulasi.
- Halaman pelanggan publik tersedia di https://kopikita.online. Setel KEDAI_QR_ORIGIN di app/.env ke origin publik agar QR /meja/{nomor}#menu bisa dicetak dari portal internal. Jika pengaturan kosong, QR mengikuti alamat portal. Di VM gunakan gateway HTTPS tepercaya. Setel KEDAI_CLOUD_URL, KEDAI_STATUS_URL, KEDAI_WIFI_URL dan KEDAI_MONITOR_URL di app/.env setelah layanan siap. Tautan kosong ditandai belum dikonfigurasi. Admin melihat keempat layanan. Staf lain mendapat Nextcloud dan status layanan. Masing-masing layanan memerlukan kontrol akses sendiri.
- Ruang lingkup tugas dosen mencakup jaringan, server dan pengujian. Lihat docs/DEMO.md untuk langkah presentasi dan bagian lab yang belum selesai.

## 26 Desember · lingkup tim web
Tim web mengurus frontend, backend dan integrasi tautan. Tim jaringan menangani gateway dan server eksternal. /staf dibuka langsung tanpa tautan footer. Admin memilih satu atau semua QR lewat Kedai. Pindai /meja/{nomor}#menu untuk mengisi meja secara otomatis. Distribusi lewat paket web mengikuti docs/SERAH-TERIMA.md. Katalog awal 12 item termasuk 9 tambahan. Satu penilaian anonim per transaksi selesai dari sesi pemesan. Ringkasan publik hanya memuat agregat.

## Persiapan paket uji 26 Desember
Galeri dan katalog berjalan tanpa CDN foto. Sampel roti pisang awal yang belum disunting diganti paket kopi dan kroisan. Harga contoh perlu dikonfirmasi tim. Tes Playwright API simulasi terpisah dari qa/browser.py yang memerlukan Docker dan menjalankan transaksi pada salinan SQLite sementara. Uji PHP dan integrasi langsung wajib lulus sebelum demo.

## Peta implementasi untuk tim penerima

| Fitur | Titik masuk | Data dan aturan |
| --- | --- | --- |
| Beranda, menu dan QR | app/resources/js/Pages/Kedai.tsx, app/resources/js/Cafe.tsx | GET /meja/{nomor}, POST /pesanan, GET /pesanan. CafeController memeriksa batas meja, varian dan total di server. |
| Status dan ulasan | app/app/Http/Controllers/CafeController.php | pending → paid → making → ready → done. Pembatalan hanya dari pending. POST /pesanan/{id}/ulasan memerlukan sesi pemilik dan status done. |
| Staf dan transaksi | app/resources/js/Pages/Staf.tsx, app/resources/js/staff/Orders.tsx, app/app/StaffSession.php | /panel, /shift dan /proses/{id} memakai login tab yang dicatat di cache server. Guard memeriksa akun aktif dan StaffController memeriksa hak akses sesuai peran. |
| Administrasi dan portal | app/resources/js/staff/Admin.tsx, app/resources/js/Services.tsx | /kelola/{section} untuk admin. URL HTTPS layanan di app/config/kedai.php. Layanan eksternal menangani autentikasinya sendiri. |
| Infrastruktur | compose.yaml, docker/default.conf, docker/Dockerfile | web → app → db dan redis. Empat layanan lokal. Traefik dan DNS milik tim jaringan. |

Rute aktual ada di app/routes/web.php. Perubahan skema ada di app/database/migrations. Tes fitur Laravel ada di app/tests/Feature. Test browser terisolasi ada di qa/browser.py. Git membawa grafik dan sumber aplikasi. Jalankan build Vite setelah clone.
## Auto-context lintas alat
Repository menyediakan AGENTS.md untuk Codex, CLAUDE.md untuk Claude, GEMINI.md untuk Gemini CLI, .cursor/rules/kopikita.mdc untuk Cursor dan .github/copilot-instructions.md untuk GitHub Copilot. Tidak ada prompt tambahan yang diperlukan pada alat yang mendukung konvensi tersebut. Graphify portable tetap di Git.
