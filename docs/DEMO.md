# Demo KopiKita · dari meja ke bar

## Sebelum presentasi

Dari akar proyek, jalankan docker compose up -d. Jika aset berubah, jalankan npm.cmd run build di app. Buka pelanggan, kasir, barista dan admin di tab berbeda pada profil browser yang sama. Masuk dengan akun lokal sesuai peran di setiap tab /staf. Refresh mempertahankan akun tab tersebut. Membuka /staf lewat navigasi baru meminta login kembali. Jangan tampilkan file akun di proyektor. Transaksi manual pada layanan utama masuk laporan.

## Urutan demo web

1. Buka /staf sebagai admin. Tunjukkan Layanan dan akses sesuai peran. Setelah integrasi, buka satu layanan yang alamatnya telah dikonfigurasi dan uji aksesnya.
2. Kasir membuka shift di /staf. Buka /meja/3#menu sebagai pelanggan. Bila harga awal tetap dan diskon nol, pilih dua Kopi Susu Aren besar seharga Rp29.000 per gelas.
3. Periksa total Rp58.000, pilih tunai, lalu kirim. Pastikan pesanan belum muncul di layar barista.
4. Kasir menerima Rp100.000. Periksa kembalian Rp42.000. Barista memilih Mulai buat, Siap diambil, lalu Sudah diserahkan.
5. Buka Pesanan saya di perangkat pelanggan. Status akhir dan struk dapat ditampilkan. Admin memeriksa transaksi pada laporan.

## Bukti lab yang masih perlu disiapkan bersama tim

| Bagian slide | Bukti yang perlu direkam |
| --- | --- |
| 2–4 · jaringan | Topologi dua router MikroTik, IP dan DHCP staf, hotspot tamu, DMZ terpisah, DNS lokal, routing statis dan OSPF, login voucher RADIUS. |
| 4–5 · akses | Uji setiap sel matriks izin dan tolak pada jaringan lab. Simpan hasil pengukuran sebelum dan sesudah pembagian bandwidth serta akses admin melalui WireGuard. |
| 8 · layanan | Traefik sebagai pintu HTTPS, portal Laravel dan login staf, Nextcloud, daloRADIUS, Uptime Kuma serta koneksi layanan pendukung. Periksa bahwa basis data tidak dapat diakses langsung dari luar. |
| 9 · keamanan | Aturan MikroTik, firewall host, fail2ban, SSH berbasis kunci, pembaruan otomatis dan hasil audit Lynis. Untuk SSH server gunakan VPN sebagai pilihan paling ketat sambil menyelaraskan slide 2 dan 9. |
| 2–4 · pemantauan | Zabbix membaca dua router melalui SNMP dan rsyslog menerima log keduanya. |

Aplikasi lokal tidak menguji GNS3, VMware, VM Ubuntu, perangkat fisik, DNS atau sertifikat lab. Catat hasil aktual setiap bagian saat integrasi. Perbedaan Proxmox pada slide dengan VMware yang disiapkan tim perlu dicatat dalam laporan.
