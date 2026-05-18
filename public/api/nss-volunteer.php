<?php
declare(strict_types=1);

require __DIR__ . '/nss-lib.php';

nss_cors_headers();

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    nss_json_response(['error' => 'Method not allowed'], 405);
    exit;
}

$raw = file_get_contents('php://input');
$payload = json_decode($raw ?: '', true);
if (!is_array($payload)) {
    nss_json_response(['error' => 'Invalid JSON body'], 400);
    exit;
}

$name = trim((string) ($payload['name'] ?? ''));
$email = trim((string) ($payload['email'] ?? ''));
$state = trim((string) ($payload['state'] ?? ''));
$district = trim((string) ($payload['district'] ?? ''));
$role = trim((string) ($payload['role'] ?? 'Volunteer'));
$message = trim((string) ($payload['message'] ?? ''));
$age = (int) ($payload['age'] ?? 0);

if ($name === '' || $email === '' || $state === '' || $district === '') {
    nss_json_response(
        ['error' => 'Name, email, state and district are required.'],
        400
    );
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    nss_json_response(['error' => 'Invalid email address.'], 400);
    exit;
}

$volunteer = [
    'id' => bin2hex(random_bytes(8)),
    'name' => $name,
    'email' => $email,
    'state' => $state,
    'district' => $district,
    'age' => $age,
    'role' => $role !== '' ? $role : 'Volunteer',
    'message' => $message,
    'createdAt' => gmdate('c'),
];

$volunteers = nss_read_volunteers();
$volunteers[] = $volunteer;

if (!nss_write_volunteers($volunteers)) {
    nss_json_response(
        ['error' => 'Could not save volunteer record. Check server data folder permissions.'],
        500
    );
    exit;
}

$stats = nss_compute_stats();
nss_json_response(['ok' => true, 'volunteer' => $volunteer, 'stats' => $stats], 201);
