# Aset visual KopiKita

## 27 Desember 2026 · Menu dan galeri Teras Jogja

Seluruh foto katalog dan galeri adalah visual konsep AI dari Studio Image (Google Flow). Acuannya teras rumah limasan, meja jati, jendela hijau dan halaman rindang. Ganti dengan dokumentasi kedai aktual bila tersedia.

| Lokasi dalam app | Isi | Ukuran |
| --- | --- | --- |
| resources/images/koleksi.webp | Kopi Susu Aren, Matcha Susu, Kroisan Mentega dari kiri ke kanan | 3000 × 1000 px |
| public/kedai/americano.webp, latte.webp, vanila.webp, cokelat.webp, teh.webp, kayu-manis.webp, paket.webp, jeruk.webp, kukis.webp | Sembilan produk mengikuti urutan stock.json | 1000 × 1000 px per produk |
| public/kedai/teras-jogja.webp | Teras KopiKita dan login staf | 2720 × 1530 px |
| public/kedai/bar.webp, pastri.webp | Di balik bar serta Kopi dan kroisan | 2720 × 1530 px per gambar |

Foto produk dipotong dari komposisi 2048 × 2048 px tanpa pembesaran. Vite memberi URL berversi pada koleksi.webp untuk pelanggan dan staf. Jalankan npm run build dari app setelah menggantinya. Pertahankan rasio 3 banding 1 pada koleksi.webp karena kartu pelanggan dan thumbnail staf mengambil sepertiga gambar sesuai indeks. Gelas animasi beranda dan materi identitas merek tetap memakai aset terpisah.
