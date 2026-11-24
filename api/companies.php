<?php
require_once __DIR__ . '/config.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM companies WHERE status = 'published' ORDER BY id DESC");
    $companies = $stmt->fetchAll();

    foreach ($companies as &$co) {
        $pStmt = $pdo->prepare("SELECT * FROM products WHERE company_id = ? AND status = 'published' ORDER BY id DESC");
        $pStmt->execute([$co['id']]);
        $co['products'] = $pStmt->fetchAll();
    }

    echo json_encode(['success' => true, 'data' => $companies]);
    exit;
}

if ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true) ?: [];
    $name = trim($data['name'] ?? '');
    $sector = trim($data['sector'] ?? '');

    if ($name === '' || $sector === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Company name and sector are required.']);
        exit;
    }

    $baseSlug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $name), '-'));
    $slug = ($baseSlug ?: 'company') . '-' . time();

    $stmt = $pdo->prepare("
        INSERT INTO companies (
            slug, name, country, city, sector, overview_en, overview_fr,
            production_capacity, certifications, logo, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");
    $stmt->execute([
        $slug,
        $name,
        trim($data['country'] ?? 'Burkina Faso'),
        trim($data['city'] ?? 'Ouagadougou'),
        $sector,
        trim($data['overview_en'] ?? ''),
        trim($data['overview_fr'] ?? ''),
        trim($data['capacity'] ?? ''),
        trim($data['certifications'] ?? ''),
        trim($data['logo'] ?? 'assets/img/trade/1.png'),
        in_array($data['status'] ?? '', ['draft', 'submitted', 'under_review', 'approved', 'published', 'archived'], true)
            ? $data['status']
            : 'published'
    ]);

    $companyId = (int) $pdo->lastInsertId();

    if (!empty($data['products']) && is_array($data['products'])) {
        $prod = $data['products'][0];
        $pStmt = $pdo->prepare("
            INSERT INTO products (
                company_id, title_en, title_fr, category, specs_en, specs_fr, packaging, image, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'published')
        ");
        $pStmt->execute([
            $companyId,
            trim($prod['title_en'] ?? $name),
            trim($prod['title_fr'] ?? ($prod['title_en'] ?? $name)),
            trim($prod['category'] ?? $sector),
            trim($prod['specs_en'] ?? ''),
            trim($prod['specs_fr'] ?? ''),
            trim($prod['packaging'] ?? 'Standard Export Packaging'),
            trim($prod['image'] ?? 'assets/img/trade/1.png')
        ]);
    }

    echo json_encode(['success' => true, 'id' => $companyId, 'slug' => $slug]);
    exit;
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Method not allowed']);