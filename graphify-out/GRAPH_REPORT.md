# Graph Report - TUGAS BESAR  (2026-12-28)

## Corpus Check
- Corpus is ~45,609 words - fits in a single context window. You may not need a graph.

## Summary
- 639 nodes · 985 edges · 52 communities (33 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Cafe.tsx / Staf.tsx
- Illuminate\Http\Request / StaffController.php
- AppServiceProvider / AppServiceProvider.php
- ExampleTest / Unit/ExampleTest.php
- User / User.php
- CafeTest / Illuminate\Support\Str
- browser.py
- CLAUDE.md
- app.tsx / @inertiajs/react
- Order QR meja tanpa akun
- Illuminate\Database\Schema\Blueprint / 2026_12_24_000001_create_cafe.php
- Identitas.tsx
- devDependencies
- package.json
- compilerOptions / tsconfig.json
- composer.json / description
- require-dev / fakerphp/faker
- dependencies
- scripts / dev
- config / allow-plugins
- require / inertiajs/inertia-laravel
- psr-4 / autoload
- autoload-dev / psr-4
- extra / laravel
- scripts
- tailwindcss@^4.0.0
- @types/react@^19.3.4
- CLAUDE.md
- copilot-instructions.md
- environment / app
- GEMINI.md
- db / redis
- compose.yaml
- KopiKita V4 satu cabang
- MikroTik R2 untuk DHCP, hotspot dan QoS
- Web monolit modular Laravel dengan pemuatan per halaman
- Demo meja 3 dan bukti jaringan yang masih diperlukan
- Tugas besar jaringan organisasi mini
- PostgreSQL dan Redis
- Paket web dan integrasi HTTPS, akses staf melalui jaringan internal atau VPN
- Identitas KopiKita dan aturan ukuran logo

## God Nodes (most connected - your core abstractions)
1. `Staf()` - 17 edges
2. `environment` - 16 edges
3. `rupiah()` - 15 edges
4. `StaffController` - 13 edges
5. `Cart()` - 13 edges
6. `CafeTest` - 12 edges
7. `useBasket()` - 12 edges
8. `place()` - 11 edges
9. `Kedai()` - 11 edges
10. `Overview()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Tiga peran dalam satu profil lolos uji Chromium, dan 9 tes PHPUnit lulus di SQLite` --references--> `test()`  [EXTRACTED]
  MEMORY.md → qa/browser.py
- `Studi kasus per kelompok, termasuk kafe` --diterapkan pada--> `KopiKita V4 satu cabang`  [EXTRACTED]
  docs/slides/slide-2.png → KOPIKITA.md
- `Identitas KopiKita dan aturan ukuran logo` --desain--> `Navigasi, panel pembayaran, tiga tahap produksi`  [EXTRACTED]
  DESIGN.md → app/resources/css/dashboard.css
- `Verifikasi lokal 28 Desember 2026 untuk tiga peran staf aktif di PostgreSQL` --references--> `StaffController`  [EXTRACTED]
  MEMORY.md → app/app/Http/Controllers/StaffController.php
- `Portal buatan mahasiswa dengan beranda, menu layanan dan fitur studi kasus` --diterapkan pada--> `KopiKita V4 satu cabang`  [EXTRACTED]
  docs/slides/slide-8.png → KOPIKITA.md

## Import Cycles
- None detected.

## Communities (52 total, 19 thin omitted)

### Community 0 - "Cafe.tsx / Staf.tsx"
Cohesion: 0.05
Nodes (75): Store, Panel, ReviewProps, Basket, Line, Order, Product, Reviews (+67 more)

### Community 1 - "Illuminate\Http\Request / StaffController.php"
Cohesion: 0.06
Nodes (14): CafeController, Controller, StaffController, StaffSession, {closure#1}(), {closure#2}(), {closure#5}(), {closure#6}() (+6 more)

### Community 4 - "User / User.php"
Cohesion: 0.07
Nodes (3): User, UserFactory, DatabaseSeeder

### Community 7 - "CafeTest / Illuminate\Support\Str"
Cohesion: 0.17
Nodes (3): CafeTest, ExampleTest, TestCase

### Community 11 - "browser.py"
Cohesion: 0.07
Nodes (20): click(), main(), test(), new(), staff(), KopiKita · aplikasi, Aplikasi KopiKita, Aset visual KopiKita (+12 more)

### Community 12 - "CLAUDE.md"
Cohesion: 0.07
Nodes (25): APIs & Eloquent Resources, Application Structure & Architecture, Artisan, Conventions, Database, Deployment, Do Things the Laravel Way, Documentation Files (+17 more)

### Community 13 - "app.tsx / @inertiajs/react"
Cohesion: 0.17
Nodes (5): @inertiajs/react@^3.12.0, react-dom@^19.3.1, pages, @inertiajs/react, react-dom

### Community 27 - "Order QR meja tanpa akun"
Cohesion: 0.16
Nodes (18): endLogin(), restoreLogin(), Harga dan diskon dihitung server, pesanan per sesi, Dashboard admin, kasir dan barista responsif, Uji alur meja sampai laporan, Panduan merek /identitas, Beranda, galeri foto dan checkout berbasis sesi, Antrean barista polling (+10 more)

### Community 3 - "Illuminate\Database\Schema\Blueprint / 2026_12_24_000001_create_cafe.php"
Cohesion: 0.09
Nodes (20): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+12 more)

### Community 10 - "devDependencies"
Cohesion: 0.18
Nodes (13): devDependencies, concurrently@^10.0.3, laravel-vite-plugin@^3.1, @tailwindcss/vite@^4.0.0, @types/node@^26.6.12, vite@^8.0.0, @vitejs/plugin-react@^6.4.0, concurrently (+5 more)

### Community 14 - "package.json"
Cohesion: 0.20
Nodes (10): @types/react-dom@^19.3.0, typescript@^7.1.2, optionalDependencies, @laravel/multiplex@^0.4.1, private, $schema, type, @laravel/multiplex (+2 more)

### Community 15 - "compilerOptions / tsconfig.json"
Cohesion: 0.18
Nodes (10): compilerOptions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict, target (+2 more)

### Community 18 - "composer.json / description"
Cohesion: 0.22
Nodes (8): description, keywords, license, minimum-stability, name, prefer-stable, $schema, type

### Community 19 - "require-dev / fakerphp/faker"
Cohesion: 0.22
Nodes (9): require-dev, fakerphp/faker, laravel/boost, laravel/pail, laravel/pao, laravel/pint, mockery/mockery, nunomaduro/collision (+1 more)

### Community 2 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource/anton@^5.3.1, @fontsource-variable/cormorant-garamond@^5.3.1, @fontsource-variable/manrope@^5.3.2, @fontsource-variable/outfit@^5.3.1, lucide-react@^1.96.0, qrcode.react@^4.2.0, react@^19.3.1 (+5 more)

### Community 20 - "scripts / dev"
Cohesion: 0.22
Nodes (9): scripts, dev, post-autoload-dump, post-create-project-cmd, post-root-package-install, post-update-cmd, pre-package-uninstall, setup (+1 more)

### Community 23 - "config / allow-plugins"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 26 - "require / inertiajs/inertia-laravel"
Cohesion: 0.33
Nodes (6): require, inertiajs/inertia-laravel, laravel/framework, laravel/tinker, php, predis/predis

### Community 28 - "psr-4 / autoload"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 33 - "autoload-dev / psr-4"
Cohesion: 0.67
Nodes (3): autoload-dev, psr-4, Tests\\

### Community 34 - "extra / laravel"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

### Community 35 - "scripts"
Cohesion: 0.67
Nodes (3): scripts, build, dev

### Community 5 - "environment / app"
Cohesion: 0.08
Nodes (26): build, command, depends_on, environment, networks, volumes, condition, db (+18 more)

### Community 6 - "db / redis"
Cohesion: 0.09
Nodes (25): environment, healthcheck, image, networks, volumes, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER (+17 more)

### Community 8 - "compose.yaml"
Cohesion: 0.11
Nodes (16): internal, name, networks, data, volumes, composer-cache, dependencies, pgdata (+8 more)

### Community 16 - "KopiKita V4 satu cabang"
Cohesion: 0.16
Nodes (20): Copilot membaca memori, arsitektur, Graphify dan panduan uji, Simpan grafik Graphify portabel di Git dan pisahkan cache lokal, Asisten di app kembali ke akar Compose dan menjalankan npm di app, Claude menjalankan PHP lewat Docker sesuai aturan proyek, Laravel 13, React, Inertia dan Vite di folder app, Claude membaca aturan, arsitektur dan memori KopiKita dari akar, Teras limasan rindang, panel kasir sejajar, pemilih meja dan tombol cetak 46 px, Teras Jogja untuk galeri dan login staf, visual AI Studio Image 2720 × 1530 di app/public/kedai/teras-jogja.webp (+12 more)

### Community 17 - "MikroTik R2 untuk DHCP, hotspot dan QoS"
Cohesion: 0.29
Nodes (7): kopikita.lan dan subdomain layanan, DNS lokal untuk semua segmen, LAN staf, MikroTik R1 untuk NAT, firewall dan WireGuard, MikroTik R2 untuk DHCP, hotspot dan QoS, FreeRADIUS dan pengelolaan akun di daloRADIUS, Hotspot tamu dengan voucher

### Community 21 - "Web monolit modular Laravel dengan pemuatan per halaman"
Cohesion: 0.20
Nodes (12): Parallax, zoom dan reduced motion, Pencarian dan detail menu pelanggan, Foto kopi susu berlatar kertas, Monogram klasik, judul Anton, nama Outfit, Batas gerakan gelas dan foto produk V4, Interaksi pelanggan V4 dan integrasi VM berikutnya, Verifikasi sentuh, mouse dan minim gerakan, Portal staf, 4 layanan admin dan 2 layanan staf (+4 more)

### Community 22 - "Demo meja 3 dan bukti jaringan yang masih diperlukan"
Cohesion: 0.25
Nodes (8): Admin bisnis dan portal layanan, Demo meja 3 dan bukti jaringan yang masih diperlukan, Demo pelanggan dan tiga peran staf di tab berbeda pada satu profil browser, Agregasi tujuh hari transaksi lunas, DMZ terpisah untuk svc-app dan svc-infra, Traefik sebagai gerbang web, Portal buatan mahasiswa dengan beranda, menu layanan dan fitur studi kasus, Nextcloud, daloRADIUS dan Uptime Kuma

### Community 24 - "Tugas besar jaringan organisasi mini"
Cohesion: 0.20
Nodes (10): Bonus WAF dan Suricata, Tamu hanya mengakses DNS dan web di DMZ, akses ke staf ditolak, Studi kasus per kelompok, termasuk kafe, Wajib filter MikroTik, UFW atau nftables, fail2ban dan penguatan server, Matriks akses yang diuji per aturan, Enam modul MikroTik dan pemantauan jaringan, Zabbix melalui SNMP dan log terpusat rsyslog, Uji kecepatan iperf3 sebelum dan sesudah QoS (+2 more)

### Community 49 - "PostgreSQL dan Redis"
Cohesion: 0.40
Nodes (5): PostgreSQL dan Redis, PostgreSQL 18 dan Redis 8 internal, Laravel 13 dan PHP 8.5, MariaDB, PostgreSQL dan Redis di jaringan internal Docker, Ubuntu Server 26.04 LTS dan Docker

### Community 51 - "Paket web dan integrasi HTTPS, akses staf melalui jaringan internal atau VPN"
Cohesion: 0.40
Nodes (6): Navigasi melayang dan 12 foto produk persegi dalam cahaya sore Teras Jogja, Paket web dan integrasi HTTPS, akses staf melalui jaringan internal atau VPN, Tim web mengelola 12 menu, frontend, backend dan tautan layanan, Admin mencetak QR per meja atau semua meja, Satu penilaian per pesanan selesai, agregat publik anonim, Playwright simulasi lulus, migrasi dan PHPUnit terhambat Docker, foto Unsplash belum terverifikasi

### Community 9 - "Identitas KopiKita dan aturan ukuran logo"
Cohesion: 0.12
Nodes (16): Monogram dua K dalam bingkai Art Deco, Identitas KopiKita dan aturan ukuran logo, Anton, Outfit, pinus, tinta dan jeruk, Paket monogram, nama, logo lengkap, ikon dan ornamen SVG dan PNG, Satu meja, banyak cerita., KopiKita bunga, KopiKita huruf, KopiKita huruf-emas (+8 more)

## Knowledge Gaps
- **38 isolated node(s):** `Teras limasan rindang, panel kasir sejajar, pemilih meja dan tombol cetak 46 px`, `Teras Jogja untuk galeri dan login staf, visual AI Studio Image 2720 × 1530 di app/public/kedai/teras-jogja.webp`, `Tiga foto utama melalui Vite untuk pelanggan dan staf. Playwright Chromium 390 dan 1440 px lulus untuk 12 kartu, detail dan galeri.`, `TypeScript, Vite dan Chromium lulus untuk login, galeri dan QR 320–1440 px. Safari dan cetak fisik belum diuji.`, `Verifikasi lokal 28 Desember 2026 untuk tiga peran staf aktif di PostgreSQL` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 268 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `KopiKita V4 satu cabang` connect `KopiKita V4 satu cabang` to `Illuminate\Http\Request / StaffController.php`, `compose.yaml`, `Identitas KopiKita dan aturan ukuran logo`, `browser.py`, `MikroTik R2 untuk DHCP, hotspot dan QoS`, `Web monolit modular Laravel dengan pemuatan per halaman`, `Demo meja 3 dan bukti jaringan yang masih diperlukan`, `Tugas besar jaringan organisasi mini`, `Order QR meja tanpa akun`, `PostgreSQL dan Redis`, `Paket web dan integrasi HTTPS, akses staf melalui jaringan internal atau VPN`?**
  _High betweenness centrality (0.244) - this node is a cross-community bridge._
- **What connects `Teras limasan rindang, panel kasir sejajar, pemilih meja dan tombol cetak 46 px`, `Teras Jogja untuk galeri dan login staf, visual AI Studio Image 2720 × 1530 di app/public/kedai/teras-jogja.webp`, `Tiga foto utama melalui Vite untuk pelanggan dan staf. Playwright Chromium 390 dan 1440 px lulus untuk 12 kartu, detail dan galeri.` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Cafe.tsx / Staf.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05191919191919192 - nodes in this community are weakly interconnected._
- **Why does `StaffSession` connect `Illuminate\Http\Request / StaffController.php` to `AppServiceProvider / AppServiceProvider.php`?**
  _High betweenness centrality (0.186) - this node is a cross-community bridge._
- **Should `Illuminate\Http\Request / StaffController.php` be split into smaller, more focused modules?**
  _Cohesion score 0.06464646464646465 - nodes in this community are weakly interconnected._
- **Why does `Login staf per tab menggunakan sessionStorage, sesi Laravel dan cache server` connect `Illuminate\Http\Request / StaffController.php` to `KopiKita V4 satu cabang`, `Demo meja 3 dan bukti jaringan yang masih diperlukan`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Should `User / User.php` be split into smaller, more focused modules?**
  _Cohesion score 0.07058823529411765 - nodes in this community are weakly interconnected._