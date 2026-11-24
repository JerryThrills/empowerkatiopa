<?php
require_once __DIR__ . '/config.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $rows = $pdo->query("SELECT * FROM supplier_applications ORDER BY id DESC")->fetchAll();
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

    if ($companyName === '' || $country === '' || $sector === '' || $contactName === '' || !filter_var($contactEmail, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please complete all required supplier registration fields.']);
        exit;
    }

    $stmt = $pdo->prepare("
        INSERT INTO supplier_applications (
            company_name, country, sector, products_summary, capacity,
            contact_name, contact_email, contact_phone, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'submitted')
    ");
    $stmt->execute([
        $companyName,
        $country,
        $sector,
        trim($d['products_summary'] ?? ''),
        trim($d['capacity'] ?? ''),
        $contactName,
        $contactEmail,
        trim($d['contact_phone'] ?? '')
    ]);

    echo json_encode(['success' => true, 'id' => (int) $pdo->lastInsertId()]);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed']);