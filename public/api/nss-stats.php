<?php
declare(strict_types=1);

require __DIR__ . '/nss-lib.php';

nss_cors_headers();

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    nss_json_response(['error' => 'Method not allowed'], 405);
    exit;
}

nss_json_response(nss_compute_stats());
