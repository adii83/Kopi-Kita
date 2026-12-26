# KopiKita

## Mulai dari akar repositori

- Sebelum mengubah kode, baca README.md, ringkasan aktif di awal MEMORY.md dan KOPIKITA.md. Kode aktual dan instruksi pengguna terbaru menjadi acuan saat catatan lama berbeda.
- Untuk instalasi, jaringan atau akses server, buka docs/SERAH-TERIMA.md. Untuk demo dan tugas dosen, buka docs/DEMO.md dan docs/slides/. Untuk UI, baca bagian V4 dan pembaruan terakhir DESIGN.md.
- Gunakan Docker untuk PHP, Composer dan Artisan. Jalankan npm dari app/. Saat menguji, bedakan API simulasi, SQLite sementara dan PostgreSQL lab. Jangan jalankan migrate:fresh pada data tim atau menghapus volume.
- Pertahankan graphify-out/graph.json, graph.html, GRAPH_REPORT.md, manifest.json, slides.json dan metadata portabel di Git. Periksa perubahan sebelum commit. Jangan unggah salinan lokal, kredensial, cache atau path absolut.
- Jika CLI Graphify tidak tersedia, baca laporan dan graph.json dari Git dan laporkan bahwa kueri atau pembaruan belum dijalankan. Jangan menganggap relasi hasil ekstraksi sebagai bukti uji.

## Lintas sesi

- Mulai setiap sesi dengan membaca MEMORY.md dan KOPIKITA.md. Periksa graphify-out/GRAPH_REPORT.md dan gunakan graphify query untuk menelusuri hubungan. Utamakan instruksi terbaru pengguna dan kondisi file aktual.
- Setiap selesai mengerjakan tugas, catat perubahan, hasil verifikasi, batasan dan langkah berikutnya di MEMORY.md. Perbarui KOPIKITA.md jika keputusan berubah. Jangan simpan kredensial atau data pribadi.
- Setelah catatan tersimpan, gunakan skill graphify dengan /graphify . --update dari akar proyek. Sertakan dokumen yang berubah secara semantik dan kode aplikasi via AST. Verifikasi graphify query "KopiKita". Jika gagal, laporkan kendalanya. Jangan masukkan .agents, dependensi, rahasia, atau keluaran build ke grafik.

## Pengembangan

- Sebelum mengubah HTML, CSS, atau perilaku browser, gunakan modern-web-guidance. Gunakan ui-ux-pro-max untuk keputusan desain, vercel-react-best-practices untuk React, serta playwright untuk menguji alur pengguna dan tampilan responsif.
- Ikuti keputusan desain KopiKita yang sudah disepakati. Bedakan kebutuhan pelanggan di HP, kasir di layar sentuh, barista di layar dapur, dan admin di desktop.
