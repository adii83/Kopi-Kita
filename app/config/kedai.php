<?php

return [
    'qr_origin' => env('KEDAI_QR_ORIGIN'),
    'services' => [
        'Nextcloud' => env('KEDAI_CLOUD_URL'),
        'Status layanan' => env('KEDAI_STATUS_URL'),
        'WiFi tamu' => env('KEDAI_WIFI_URL'),
        'Zabbix' => env('KEDAI_MONITOR_URL'),
    ],
];
