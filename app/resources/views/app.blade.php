<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#162F27">
    <meta name="csrf-token" content="{{ csrf_token() }}">
<title>{{ request()->routeIs('brand') ? 'Identitas KopiKita' : 'KopiKita | Kedai Kopi & Roti' }}</title>
    <link rel="icon" href="/brand/ikon.svg" type="image/svg+xml">
    @if (request()->routeIs('home') || request()->route('seat'))
        <link rel="preload" as="image" href="/brand/kopi-susu.webp" fetchpriority="high">
    @endif
    @viteReactRefresh
    @vite('resources/js/app.tsx')
    @inertiaHead
</head>
<body>
    @inertia
    <noscript>Aktifkan JavaScript untuk melihat menu KopiKita.</noscript>
</body>
</html>
