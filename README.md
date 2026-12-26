# KopiKita · Sistem pemesanan kedai

Aplikasi pemesanan satu kedai untuk tugas besar Manajemen Jaringan. Pelanggan memindai QR meja, kasir menerima pembayaran, lalu barista memperbarui status sampai pesanan diserahkan. Admin mengelola operasional dan menghubungkan layanan internal.

![Pratinjau beranda KopiKita V4](docs/preview.webp)

## Mulai di sini

**Tim server** dapat langsung mengikuti [panduan instalasi dan serah terima](docs/SERAH-TERIMA.md). **Asisten AI** mulai dari [AGENTS.md](AGENTS.md), [arsitektur dan keputusan](KOPIKITA.md), lalu [status terakhir](MEMORY.md). Buka folder yang berisi compose.yaml sebagai akar proyek.

| Kebutuhan | Rujukan |
| --- | --- |
| Rute, modul, peran dan batas tanggung jawab | [KOPIKITA.md](KOPIKITA.md) |
| Peta hubungan kode, dokumen dan materi tugas | [Laporan Graphify](graphify-out/GRAPH_REPORT.md) · [grafik JSON](graphify-out/graph.json) |
| Skenario presentasi dan bukti lab | [Demo](docs/DEMO.md) · [slide acuan](docs/slides/) |
| Tampilan pelanggan dan staf | [Desain V4](DESIGN.md) · [aset foto](docs/FOTO.md) |
| Tes integrasi browser dengan data sementara | [qa/browser.py](qa/browser.py) |

## Menjalankan hasil clone

Gunakan Docker Compose, Node 24 dan npm. Pada instalasi baru salin dua contoh konfigurasi sesuai panduan. Bangun frontend dari folder app sebelum membuka web. Git menyimpan kode dan lockfile. Vite menghasilkan app/public/build di mesin tujuan.

~~~sh
cd app
npm ci
npm run build
cd ..
docker compose up -d --build
docker compose logs -f app
~~~

Tunggu Composer selesai dan hentikan tampilan log dengan Ctrl+C. Ikuti langkah pembuatan kunci, migrasi dan akun pada [panduan](docs/SERAH-TERIMA.md). Pertahankan APP_KEY dan volume data bila instalasi sudah ada.

| Akses lokal | Fungsi |
| --- | --- |
| [Beranda](http://127.0.0.1:8088/) | Pesanan bawa pulang atau pilih meja |
| [Meja 3](http://127.0.0.1:8088/meja/3#menu) | Simulasi QR pelanggan |
| [Staf](http://127.0.0.1:8088/staf) | Login admin, kasir dan barista |

## Status serah terima

Frontend V4 sudah diuji di Chromium dengan API simulasi. Prioritas setelah clone adalah menjalankan tes Laravel dan Playwright langsung, lalu memeriksa integrasi PostgreSQL, Redis, HTTPS, akses staf dan QR pada HP. Domain lab masih usulan. QRIS hanya simulasi. Catat hasil aktual di MEMORY.md.

## Graphify

Grafik ada di Git. Setelah clone, buka graphify-out/graph.html secara lokal atau baca GRAPH_REPORT.md tanpa menginstal alat tambahan. Untuk kueri dari akar, gunakan Graphify CLI yang kompatibel dengan versi 0.9.132.

~~~sh
graphify query "KopiKita"
graphify query "StaffController"
~~~

Perbarui grafik mengikuti [AGENTS.md](AGENTS.md). Periksa git status sebelum commit. Jangan bagikan .env, file akun, tangkapan layar rapat, salinan database atau cache alat.
