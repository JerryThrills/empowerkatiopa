<?php
require_once __DIR__ . '/config.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $rows = $pdo->query("SELECT * FROM trade_enquiries ORDER BY id DESC")->fetchAll();
    echo json_encode(['success' => true, 'data' => $rows]);
    exit;
}

if ($method === 'POST') {
    $d = json_decode(file_get_contents('php://input'), true) ?: [];
    $targetName = trim($d['target_name'] ?? '');
    $buyerName = trim($d['buyer_name'] ?? '');
    $buyerEmail = trim($d['buyer_email'] ?? '');
    $message = trim($d['message'] ?? '');

    if ($targetName === '' || $buyerName === '' || !filter_var($buyerEmail, FILTER_VALIDATE_EMAIL) || $message === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Please provide your name, valid business email, target item, and message.']);
        exit;
    }

    $type = in_array($d['enquiry_type'] ?? '', ['product', 'company', 'investment'], true)
        ? $d['enquiry_type']
        : 'product';

    $stmt = $pdo->prepare("
        INSERT INTO trade_enquiries (
            enquiry_type, target_name, buyer_name, buyer_company, buyer_country,
            buyer_email, quantity_or_budget, message, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new')
    ");
    $stmt->execute([
        $type,
        $targetName,
        $buyerName,
        trim($d['buyer_company'] ?? ''),
        trim($d['buyer_country'] ?? ''),
        $buyerEmail,
        trim($d['quantity_or_budget'] ?? ''),
        $message
    ]);

    echo json_encode(['success' => true, 'id' => (int) $pdo->lastInsertId()]);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed']);