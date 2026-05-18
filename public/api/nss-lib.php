<?php
declare(strict_types=1);

function nss_data_dir(): string
{
    return dirname(__DIR__) . '/data';
}

function nss_volunteers_file(): string
{
    return nss_data_dir() . '/volunteers.json';
}

function nss_stats_override_file(): string
{
    return nss_data_dir() . '/stats.json';
}

function nss_ensure_data_dir(): void
{
    $dir = nss_data_dir();
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
}

function nss_read_volunteers(): array
{
    nss_ensure_data_dir();
    $file = nss_volunteers_file();
    if (!is_file($file)) {
        file_put_contents($file, "[]\n");
        return [];
    }
    $raw = file_get_contents($file);
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $parsed = json_decode($raw, true);
    return is_array($parsed) ? $parsed : [];
}

function nss_write_volunteers(array $volunteers): bool
{
    nss_ensure_data_dir();
    $json = json_encode($volunteers, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    if ($json === false) {
        return false;
    }
    return file_put_contents(nss_volunteers_file(), $json . "\n", LOCK_EX) !== false;
}

function nss_read_stats_override(): array
{
    nss_ensure_data_dir();
    $file = nss_stats_override_file();
    if (!is_file($file)) {
        file_put_contents($file, "{\"programmes\":0}\n");
        return ['programmes' => 0];
    }
    $raw = file_get_contents($file);
    if ($raw === false) {
        return ['programmes' => 0];
    }
    $parsed = json_decode($raw, true);
    if (!is_array($parsed)) {
        return ['programmes' => 0];
    }
    return [
        'programmes' => (int) ($parsed['programmes'] ?? 0),
    ];
}

function nss_compute_stats(): array
{
    $volunteers = nss_read_volunteers();
    $override = nss_read_stats_override();

    $districts = [];
    $youthLeaders = 0;

    foreach ($volunteers as $v) {
        if (!is_array($v)) {
            continue;
        }
        $state = strtolower(trim((string) ($v['state'] ?? '')));
        $district = strtolower(trim((string) ($v['district'] ?? '')));
        if ($district !== '') {
            $districts[$state !== '' ? $state . '::' . $district : $district] = true;
        }

        $role = strtolower((string) ($v['role'] ?? ''));
        $age = (int) ($v['age'] ?? 0);
        if (str_contains($role, 'youth') || ($age > 0 && $age < 30)) {
            $youthLeaders++;
        }
    }

    return [
        'volunteers' => count($volunteers),
        'districts' => count($districts),
        'youthLeaders' => $youthLeaders,
        'programmes' => $override['programmes'],
    ];
}

function nss_json_response(array $data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
}

function nss_cors_headers(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $host = $_SERVER['HTTP_HOST'] ?? '';
    if ($origin !== '' && $host !== '' && str_contains($origin, $host)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
    }
}
