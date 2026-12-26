# Graph Report - TUGAS BESAR  (2026-12-26)

## Corpus Check
- 80 files · ~44,163 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 9, .cmd 1, .xml 1)

## Summary
- 615 nodes · 939 edges · 51 communities (32 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Cafe.tsx / Staf.tsx
- Illuminate\Http\Request / StaffController.php
- dependencies
- Illuminate\Database\Schema\Blueprint / 2026_12_24_000001_create_cafe.php
- User / User.php
- environment / app
- db / redis
- CafeTest / Illuminate\Support\Str
- compose.yaml / volumes
- Identitas KopiKita dan aturan ukuran logo
- devDependencies
- browser.py
- CLAUDE.md
- app.tsx / @inertiajs/react
- package.json
- compilerOptions / tsconfig.json
- Cafe.tsx
- MikroTik R2 untuk DHCP, hotspot dan QoS
- composer.json / description
- require-dev / fakerphp/faker
- scripts / dev
- volumes
- Paket web dan integrasi HTTPS, akses staf melalui jaringan internal atau VPN
- config / allow-plugins
- KopiKita V4 satu cabang
- AppServiceProvider / AppServiceProvider.php
- require / inertiajs/inertia-laravel
- Tugas besar jaringan organisasi mini
- psr-4 / autoload
- Identitas.tsx
- ExampleTest / Unit/ExampleTest.php
- autoload-dev / psr-4
- extra / laravel
- scripts
- tailwindcss@^4.0.0
- @types/react@^19.3.4
- CLAUDE.md
- copilot-instructions.md
- PostgreSQL dan Redis
- GEMINI.md

## God Nodes (most connected - your core abstractions)
1. `Staf()` - 16 edges
2. `environment` - 16 edges
3. `rupiah()` - 15 edges
4. `Cart()` - 13 edges
5. `StaffController` - 12 edges
6. `CafeTest` - 12 edges
7. `useBasket()` - 12 edges
8. `place()` - 11 edges
9. `Kedai()` - 11 edges
10. `Overview()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Studi kasus per kelompok, termasuk kafe` --diterapkan pada--> `KopiKita V4 satu cabang`  [EXTRACTED]
  docs/slides/slide-2.png → KOPIKITA.md
- `PostgreSQL dan Redis` --checkout--> `Harga dan diskon dihitung server, pesanan per sesi`  [EXTRACTED]
  KOPIKITA.md → app/app/Http/Controllers/CafeController.php
- `Varian identik digabung, konfirmasi dan pelacakan per sesi` --verifikasi--> `Uji meja tiga dan tujuh tes Laravel`  [EXTRACTED]
  app/resources/js/Cafe.tsx → docs/REVIEW.md
- `Admin bisnis dan portal layanan` --fitur--> `Shift, status, QR meja, laporan, produk dan akses staf`  [EXTRACTED]
  KOPIKITA.md → app/app/Http/Controllers/StaffController.php
- `Parallax, zoom dan reduced motion` --terkait--> `Batas gerakan gelas dan foto produk V4`  [EXTRACTED]
  app/resources/css/motion.css → DESIGN.md

## Import Cycles
- None detected.

## Communities (51 total, 19 thin omitted)

### Community 0 - "Cafe.tsx / Staf.tsx"
Cohesion: 0.10
Nodes (41): Wordmark(), api(), Order, place(), printOrder(), Product, Receipt(), Review() (+33 more)

### Community 1 - "Illuminate\Http\Request / StaffController.php"
Cohesion: 0.08
Nodes (10): CafeController, {closure#1}(), Controller, {closure#2}(), {closure#5}(), {closure#6}(), StaffController, {closure#1}() (+2 more)

### Community 2 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @fontsource/anton@^5.3.1, @fontsource-variable/cormorant-garamond@^5.3.1, @fontsource-variable/manrope@^5.3.2, @fontsource-variable/outfit@^5.3.1, lucide-react@^1.96.0, qrcode.react@^4.2.0, react@^19.3.1 (+5 more)

### Community 3 - "Illuminate\Database\Schema\Blueprint / 2026_12_24_000001_create_cafe.php"
Cohesion: 0.09
Nodes (20): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+12 more)

### Community 4 - "User / User.php"
Cohesion: 0.09
Nodes (3): User, UserFactory, DatabaseSeeder

### Community 5 - "environment / app"
Cohesion: 0.08
Nodes (26): build, command, depends_on, environment, networks, volumes, condition, db (+18 more)

### Community 6 - "db / redis"
Cohesion: 0.09
Nodes (25): environment, healthcheck, image, networks, volumes, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER (+17 more)

### Community 7 - "CafeTest / Illuminate\Support\Str"
Cohesion: 0.17
Nodes (3): CafeTest, ExampleTest, TestCase

### Community 8 - "compose.yaml / volumes"
Cohesion: 0.17
Nodes (10): Audit Windows 24 Desember 2026, internal, name, networks, data, Docker Desktop keluar kode 1 pada 26 Desember, Buka-KopiKita.cmd untuk akses portal staf lokal menunggu verifikasi, Integrasi DNS dan HTTPS lab, Nginx 127.0.0.1:8088 (+2 more)

### Community 9 - "Identitas KopiKita dan aturan ukuran logo"
Cohesion: 0.06
Nodes (47): Parallax, zoom dan reduced motion, Monogram dua K dalam bingkai Art Deco, Identitas KopiKita dan aturan ukuran logo, Anton, Outfit, pinus, tinta dan jeruk, Pencarian dan detail menu pelanggan, Harga dan diskon dihitung server, pesanan per sesi, Dashboard admin, kasir dan barista responsif, Demo meja 3 dan bukti jaringan yang masih diperlukan (+39 more)

### Community 10 - "devDependencies"
Cohesion: 0.18
Nodes (13): devDependencies, concurrently@^10.0.3, laravel-vite-plugin@^3.1, @tailwindcss/vite@^4.0.0, @types/node@^26.6.12, vite@^8.0.0, @vitejs/plugin-react@^6.4.0, concurrently (+5 more)

### Community 11 - "browser.py"
Cohesion: 0.07
Nodes (20): KopiKita · aplikasi, Aplikasi KopiKita, Aset visual KopiKita, Batas verifikasi, Instalasi baru di lab, Integrasi dengan tim jaringan, KopiKita · paket web 26 Desember 2026, MEMORY.md dan Graphify lintas sesi (+12 more)

### Community 12 - "CLAUDE.md"
Cohesion: 0.07
Nodes (25): APIs & Eloquent Resources, Application Structure & Architecture, Artisan, Conventions, Database, Deployment, Do Things the Laravel Way, Documentation Files (+17 more)

### Community 13 - "app.tsx / @inertiajs/react"
Cohesion: 0.17
Nodes (5): @inertiajs/react@^3.12.0, react-dom@^19.3.1, pages, @inertiajs/react, react-dom

### Community 14 - "package.json"
Cohesion: 0.20
Nodes (10): @types/react-dom@^19.3.0, typescript@^7.1.2, optionalDependencies, @laravel/multiplex@^0.4.1, private, $schema, type, @laravel/multiplex (+2 more)

### Community 15 - "compilerOptions / tsconfig.json"
Cohesion: 0.18
Nodes (10): compilerOptions, jsx, module, moduleResolution, noEmit, skipLibCheck, strict, target (+2 more)

### Community 16 - "Cafe.tsx"
Cohesion: 0.07
Nodes (33): Burst(), Basket, Cart(), back(), close(), combine(), defaults(), describe() (+25 more)

### Community 17 - "MikroTik R2 untuk DHCP, hotspot dan QoS"
Cohesion: 0.18
Nodes (11): Admin bisnis dan portal layanan, kopikita.lan dan subdomain layanan, DMZ terpisah untuk svc-app dan svc-infra, DNS lokal untuk semua segmen, Traefik sebagai gerbang web, LAN staf, Portal buatan mahasiswa dengan beranda, menu layanan dan fitur studi kasus, MikroTik R1 untuk NAT, firewall dan WireGuard (+3 more)

### Community 18 - "composer.json / description"
Cohesion: 0.22
Nodes (8): description, keywords, license, minimum-stability, name, prefer-stable, $schema, type

### Community 19 - "require-dev / fakerphp/faker"
Cohesion: 0.22
Nodes (9): require-dev, fakerphp/faker, laravel/boost, laravel/pail, laravel/pao, laravel/pint, mockery/mockery, nunomaduro/collision (+1 more)

### Community 20 - "scripts / dev"
Cohesion: 0.22
Nodes (9): scripts, dev, post-autoload-dump, post-create-project-cmd, post-root-package-install, post-update-cmd, pre-package-uninstall, setup (+1 more)

### Community 21 - "volumes"
Cohesion: 0.33
Nodes (6): volumes, composer-cache, dependencies, pgdata, redisdata, runtime

### Community 22 - "Paket web dan integrasi HTTPS, akses staf melalui jaringan internal atau VPN"
Cohesion: 0.40
Nodes (6): Navigasi melayang, animasi judul dan galeri foto stok, Paket web dan integrasi HTTPS, akses staf melalui jaringan internal atau VPN, Tim web mengelola 12 menu, frontend, backend dan tautan layanan, Admin mencetak QR per meja atau semua meja, Satu penilaian per pesanan selesai, agregat publik anonim, Playwright simulasi lulus, migrasi dan PHPUnit terhambat Docker, foto Unsplash belum terverifikasi

### Community 23 - "config / allow-plugins"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 24 - "KopiKita V4 satu cabang"
Cohesion: 0.23
Nodes (16): Copilot membaca memori, arsitektur, Graphify dan panduan uji, Simpan grafik Graphify portabel di Git dan pisahkan cache lokal, Asisten di app kembali ke akar Compose dan menjalankan npm di app, Claude menjalankan PHP lewat Docker sesuai aturan proyek, Laravel 13, React, Inertia dan Vite di folder app, Claude membaca aturan, arsitektur dan memori KopiKita dari akar, Galeri konsep AI lokal dari salon.webp dan racikan.webp, Sumber visual konsep AI dan delapan foto Unsplash lokal (+8 more)

### Community 26 - "require / inertiajs/inertia-laravel"
Cohesion: 0.33
Nodes (6): require, inertiajs/inertia-laravel, laravel/framework, laravel/tinker, php, predis/predis

### Community 27 - "Tugas besar jaringan organisasi mini"
Cohesion: 0.20
Nodes (10): Bonus WAF dan Suricata, Tamu hanya mengakses DNS dan web di DMZ, akses ke staf ditolak, Studi kasus per kelompok, termasuk kafe, Wajib filter MikroTik, UFW atau nftables, fail2ban dan penguatan server, Matriks akses yang diuji per aturan, Enam modul MikroTik dan pemantauan jaringan, Zabbix melalui SNMP dan log terpusat rsyslog, Uji kecepatan iperf3 sebelum dan sesudah QoS (+2 more)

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

### Community 49 - "PostgreSQL dan Redis"
Cohesion: 0.40
Nodes (5): PostgreSQL dan Redis, PostgreSQL 18 dan Redis 8 internal, MariaDB, PostgreSQL dan Redis di jaringan internal Docker, Ubuntu Server 26.04 LTS dan Docker, Laravel 13 dan PHP 8.5

## Knowledge Gaps
- **33 isolated node(s):** `FreeRADIUS dan pengelolaan akun di daloRADIUS`, `LAN staf`, `Batas gerakan gelas dan foto produk V4`, `Modern Web Guidance, UI UX Pro Max, React dan Playwright`, `Galeri konsep AI lokal dari salon.webp dan racikan.webp` (+28 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 259 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `KopiKita V4 satu cabang` connect `KopiKita V4 satu cabang` to `compose.yaml / volumes`, `Identitas KopiKita dan aturan ukuran logo`, `browser.py`, `MikroTik R2 untuk DHCP, hotspot dan QoS`, `Paket web dan integrasi HTTPS, akses staf melalui jaringan internal atau VPN`, `Tugas besar jaringan organisasi mini`, `PostgreSQL dan Redis`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `FreeRADIUS dan pengelolaan akun di daloRADIUS`, `LAN staf`, `Batas gerakan gelas dan foto produk V4` to the rest of the system?**
  _33 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Cafe.tsx / Staf.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10412299091544375 - nodes in this community are weakly interconnected._
- **Why does `services` connect `db / redis` to `environment / app`, `compose.yaml / volumes`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `Illuminate\Http\Request / StaffController.php` be split into smaller, more focused modules?**
  _Cohesion score 0.07536231884057971 - nodes in this community are weakly interconnected._
- **Why does `User` connect `User / User.php` to `CLAUDE.md`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Illuminate\Database\Schema\Blueprint / 2026_12_24_000001_create_cafe.php` be split into smaller, more focused modules?**
  _Cohesion score 0.08771929824561403 - nodes in this community are weakly interconnected._