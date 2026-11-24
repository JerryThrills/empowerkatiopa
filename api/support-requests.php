<?php
require_once __DIR__ . '/config.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $rows = $pdo->query("SELECT * FROM support_requests ORDER BY id DESC")->fetchAll();
    foreach ($rows as &$r) {
        $decoded = json_decode($r['service_areas'], true);
        $r['service_areas'] = is_array($decoded) ? $decoded : [];
    }
    echo json_encode(['success' => true, 'data' => $rows]);
    exit;
}

if ($method === 'POST') {
    $d = json_decode(file_get_contents('php://input'), true) ?: [];
    $companyName = trim($d['company_name'] ?? '');
    $country = trim($d['country'] ?? '');
    $sector = trim($d['sector'] ?? '');
    $contactName = trim($d['contact_name'] ?? '');
    $contactEmail = trim($d['contact_email'] ?? '');
    $areas = is_array($d['service_areas'] ?? null) ? $d['service_areas'] : [];

    if ($companyName === '' || $country === '' || $sector === '' || $contactName === '' || !filter_var($contactEmail, FILTER_VALIDATE_EMAIL) || empty($areas)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please complete all required fields and select at least one service area.']);
        exit;
    }

    $stmt = $pdo->prepare("
        INSERT INTO support_requests (
            company_name, country, sector, service_areas, contact_name, contact_email, contact_phone, message, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'submitted')
    ");
    $stmt->execute([
        $companyName,
        $country,
        $sector,
        json_encode(array_values($areas), JSON_UNESCAPED_UNICODE),
        $contactName,
        $contactEmail,
        trim($d['contact_phone'] ?? ''),
        trim($d['message'] ?? '')
    ]);

    echo json_encode(['success' => true, 'id' => (int) $pdo->lastInsertId()]);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed']);