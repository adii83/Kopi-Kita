# KopiKita · Rumah kopi

Arah V3 mengembalikan foto Kopi Susu Aren di atas meja kayu sebagai fokus utama. Gunakan monogram dua K pada gelas. Judul “Satu meja, banyak cerita.” dan tombol Lihat menu di kiri. Pada HP letakkan foto di bawah teks. Simpan interior untuk galeri, panduan dan login staf.

## Sistem logo

Dua huruf K berbagi satu batang. Kiri dan kanan saling mencerminkan seperti dua kursi di meja yang sama. Bingkai meminjam profil lengkung jendela. Nama kedai memakai Cormorant Garamond 600 dengan jarak tiap huruf diatur pada berkas vektor. Gunakan master di app/public/brand, tanpa mengetik ulang nama di samping simbol.

- Logo lengkap kopikita.svg untuk latar terang, kopikita-emas.svg pada hijau pinus, kopikita-krem.svg untuk cetakan satu warna terang. Lebar minimal 144 px.
- Monogram simbol.svg mulai 40 px, ikon tanpa bingkai ikon.svg untuk ruang lebih kecil. Ruang bebas minimal setengah lebar monogram. Jangan meregangkan logo, menambah bayangan atau memakai warna madu di atas porselen.
- Huruf tanpa simbol tersedia sebagai huruf.svg dan varian warna. Bunga.svg merupakan ornamen terpisah. Paket kopikita.zip berisi SVG dan PNG transparan. Panduan digital ada di /identitas.

## Bahan dan warna

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| --coffee | #123F32 | Pinus untuk logo dan tombol |
| --ink | #162F27 | Tinta untuk teks |
| --paper | #FBF6EA | Porselen pada latar menu |
| --cream | #FFF7E8 | Huruf terang di atas bidang gelap |
| --gold | #EFCA88 | Madu pada monogram dan aksi utama |
| --brass | #825826 | Kuningan untuk kontras judul di atas porselen |

Cormorant Garamond 500 untuk judul dan huruf miring, 600 untuk nama produk. Manrope untuk navigasi, deskripsi dan harga. Font lokal lewat Vite. Angka harga tabular. Definisi token di app/resources/css/tokens.css, komponen di app.css dan panduan di guide.css.

## Interaksi

Gunakan tombol berujung bulat untuk aksi utama, lingkaran untuk kontrol ikon. Sasaran tekan minimal 44 px. Fokus dua warna. Di bawah 791 px gunakan navigasi lipat dan daftar mendatar untuk setiap produk. Foto utama tetap. Galeri mendukung tombol arah, Escape, dan prefers-reduced-motion. Foto dibuat untuk konsep. Sebelum publikasi, ganti dengan foto kedai dan data produk yang disetujui.

## Layar staf

POS menekankan total dan metode pembayaran. Kitchen mengutamakan antrean, waktu dan tindakan. Admin memakai angka tabular, label status dan tabel. Gunakan Manrope pada layar kerja, batasi serif untuk judul. Belum ada transaksi nyata.



## Dashboard staf

Gunakan navigasi samping hijau pinus di desktop admin, pilihan halaman ringkas di HP, serta bilah atas pada layar kasir dan barista. Judul utama Cormorant, nilai numerik dan detail pesanan Manrope. Gunakan warna bersama label untuk status. Kasir memiliki daftar gulir dan panel transaksi sendiri. Barista memakai urutan waktu pembayaran dari yang paling awal. Pada layar sempit sediakan pintasan antartahap. Pertahankan ruang baca dan tombol minimal 44 px.

## Pembaruan tampilan pesanan

Prioritas terbaru untuk katalog, dialog, formulir dan ruang staf ialah putih dengan teks arang. Pakai hijau pinus untuk identitas, tindakan utama dan progres. Warna merah menandai peringatan durasi atau kesalahan. Hindari blok warna per tahap barista. Pada desktop tiap baris tiket mengikuti tiket tertinggi dan tombol berada di bawah. Pada HP setiap kolom menjadi satu bagian penuh. Pertahankan foto kopi utama yang telah dipilih pengguna. Aturan terbaru dimuat dari orders.css.

## 25 Desember 2026 · V4 menggantikan arahan visual sebelumnya

Sampul baru berlatar kertas #FAF7F0, foto gelas bermerk kopi-susu.webp, judul Anton, teks dan nama kedai Outfit. Monogram dua K tetap dipakai. Palet baru pinus #123F32, tinta #20241F dan jeruk #FF7846. Pertahankan putih pada halaman kerja dan dialog. JPEG atau PNG awal dari generator berada di luar proyek. Aset klasik termasuk aren.webp dan paket unduhan lama tetap tersedia. Font dimuat lokal. Aturan penampilan bersama di resources/css/kedai.css, sumber di bawah app. Rujukan visual Cova, Brewora dan Coffeelo diamati melalui browser. Foto dan desain KopiKita dibuat khusus. Pertahankan tiket barista sejajar per baris dan kontrol yang jelas untuk layar sentuh.

### Gerakan V4
Gelas mengikuti mouse hingga 9 px horizontal dan 7 px vertikal. Zoom 3,2% saat disorot dan paralaks saat digulir bila browser mendukungnya. Ketuk untuk memilih Kopi Susu Aren saat tersedia. Tombol dan foto produk memberi umpan balik singkat. Hormati prefers-reduced-motion dan pertahankan kestabilan layar staf.

### 26 Desember · beranda
Navigasi putih melayang saat gulir. Pertahankan Anton, Outfit, warna V4, monogram dan gelas. Gerak judul dan tombol menghormati preferensi minim gerakan. Bagian Cara pesan dan Ulasan melengkapi Cerita kami. Pengguna mengizinkan visual AI untuk galeri dan menu. Galeri berlabel visual konsep memakai teras-jogja.webp bersama bar.webp dan pastri.webp. Dua belas foto produk persegi 1000 × 1000 px memakai meja jati, jendela hijau dan cahaya sore Teras Jogja. Tampilkan keadaan kosong untuk penilaian yang belum ada.

## 27 Desember 2026 · Teras KopiKita

Teras rumah limasan dengan halaman rindang menjadi visual utama galeri dan login staf. Panel antrean dan detail sejajar saat berdampingan. Label Nomor meja berdampingan dengan pemilih, tinggi kontrol dan tombol cetak 46 px.

## 28 Desember 2026 · Kartu QR meja

Kartu QR di menu Kedai memakai logo kopikita.svg, QR hitam di atas putih, nomor meja Anton, ajakan memindai dan alamat meja. Garis putus-putus menjadi garis potong. Satu lembar A4 memuat enam kartu, dua kolom dan tiga baris, dengan QR selebar 50 mm. Aturan layar dan cetak ada di resources/css/kedai.css.
