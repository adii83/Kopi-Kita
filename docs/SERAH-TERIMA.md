# KopiKita · paket web 26 Desember 2026

Repositori memuat kode Laravel, React, Compose, Nginx, contoh konfigurasi dan panduan. Paket ZIP terpisah juga menyertakan aset hasil build. Jangan menyertakan file akun, .env aktif atau volume database saat berbagi.

## Instalasi baru di lab

1. Clone repositori atau ekstrak ZIP. Dari akar, salin .env.example ke .env dan app/.env.example ke app/.env hanya untuk instalasi baru. Buat DB_PASSWORD unik di .env. Biarkan APP_ENV=local untuk inisialisasi akun demo dalam jaringan tertutup. Setel APP_DEBUG=false.
2. Untuk hasil clone Git, masuk ke app lalu jalankan npm ci dan npm run build. Pastikan app/public/build/manifest.json terbentuk. Kembali ke akar. Jalankan perintah berikut di akar dengan Docker Compose, internet dan Node 24. Tunggu instalasi Composer selesai di log app. Hentikan tampilan log dengan Ctrl+C.

    docker compose up -d --build
    docker compose logs -f app
    docker compose exec app php artisan key:generate
    docker compose exec app php artisan migrate
    docker compose exec app php artisan kedai:akun
    docker compose exec app php artisan test

3. Simpan akun uji dari app/.env.akun-lokal secara privat. Buka http://127.0.0.1:8088 dan /staf. Periksa 12 produk contoh, harga dan foto. Semua gambar yang tampil dimuat lokal. Foto produk tambahan di app/public/kedai sudah dipotong dan diselaraskan warnanya. Sumber stok Unsplash dan aset konsep AI KopiKita dicatat di docs/FOTO.md. Periksa kecocokan dengan produk asli sebelum publikasi.
4. Untuk instalasi lama, cadangkan database dan pertahankan .env, APP_KEY dan volume. Jalankan docker compose up -d --build lalu docker compose exec app php artisan migrate. Migrasi menambahkan kolom penilaian dan produk contoh yang namanya belum ada. Rollback menghapus penilaian dan mempertahankan produk. Jangan menjalankan migrate:fresh atau menghapus volume.
5. Jika mengubah frontend, jalankan npm ci dan npm run build dari app. ZIP sudah memuat app/public/build. Pada Windows lokal yang sudah dikonfigurasi, Buka-KopiKita.cmd menjalankan Compose, migrasi tertunda tanpa perlu unduhan foto. Migrasi kedua mengganti sampel Roti Pisang yang belum diedit dengan Paket Kopi & Kroisan Rp42.000. Periksa pemetaan foto nomor 9 jika menu pernah disunting.

## Integrasi dengan tim jaringan

- Isikan KOPIKITA_URL di .env akar dengan origin HTTPS tepercaya yang bisa diakses HP. Terapkan dengan docker compose up -d. Jika memakai Traefik, hubungkan gateway ke layanan web port 80 pada jaringan Compose yang sesuai. Port 8088 hanya loopback host. Jangan publikasikan PostgreSQL atau Redis.
- Konfigurasikan TLS, DNS dan penerusan host dan protokol HTTPS di gateway, serta proxy tepercaya di Laravel sesuai alamat proxy yang benar. Aktifkan SESSION_SECURE_COOKIE=true setelah HTTPS siap. Verifikasi sesi dan CSRF melalui domain lab. Ganti akun uji dan gunakan APP_ENV=production sebelum pemakaian nyata.
- Isi KEDAI_CLOUD_URL, KEDAI_STATUS_URL, KEDAI_WIFI_URL dan KEDAI_MONITOR_URL di app/.env dengan URL HTTPS aktual. Masing-masing layanan perlu autentikasi dan aturan jaringan sendiri.
- /staf adalah halaman login langsung. Batasi /staf, /masuk, /keluar, /panel, /shift, /proses dan /kelola ke jaringan staf atau VPN di gateway. Izinkan aset bersama, /, /meja/{nomor}, /pesanan serta /pesanan/{id}/ulasan untuk pelanggan. Uji izin dengan akun admin, kasir, barista dan tamu.
- Setel `KEDAI_QR_ORIGIN=https://kopikita.online` di `app/.env` pada instalasi yang dipakai untuk mencetak. Terapkan perubahan kode, bangun aset dengan `npm run build` dari `app/`, lalu jalankan `docker compose exec app php artisan config:clear` dari akar. Portal internal dapat mencetak QR yang mengarah ke halaman pelanggan publik.
- Masuk melalui portal admin yang biasa digunakan. Di Kedai, pastikan jumlah meja sesuai dengan instalasi publik. Pilih satu atau semua meja dan periksa alamat tujuan sebelum mencetak. QR `https://kopikita.online/meja/3#menu` mengisi Meja 3 di tampilan dan formulir. Cetak ulang kode yang masih menyimpan alamat lama. Kasir tetap memverifikasi sebelum memproses pembayaran.
- Uji dua HP dan dua meja, pemisahan keranjang, checkout, shift, pembayaran, barista, status selesai, satu penilaian per pesanan milik sesi, dan laporan sesuai docs/DEMO.md. Gunakan data uji. QRIS tetap simulasi.

## Batas verifikasi

TypeScript, build, pemeriksaan sintaks PHP dan Playwright dengan respons simulasi sudah dijalankan. Docker API tidak mengizinkan sesi pengembang, sehingga migrasi dan tes Laravel terbaru perlu dijalankan di mesin tujuan. Semua gambar produk dan galeri berhasil dibaca Chromium. TLS, pemindaian fisik dan layanan tim belum diverifikasi.

## Uji ulang sebelum menerima paket

Pastikan Compose aktif dengan dependensi Composer terpasang. Gunakan Python 3.12 dengan paket playwright dan Chromium. Jalankan dari akar proyek.

    docker compose exec app php artisan test
    python -m pip install playwright
    python -m playwright install chromium
    python qa/browser.py

Skrip terakhir membuat container sementara dari layanan app, menggunakan port loopback 18089 dan database SQLite baru di /tmp. Skrip menguji transaksi tunai hingga laporan serta ulasan lewat browser, kemudian menghapus container uji. Jalankan di komputer uji. Hasil sukses tetap perlu dilengkapi uji PostgreSQL, Redis dan akses HP pada domain final. Jangan menyertakan akun uji di laporan.
