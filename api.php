<?php
// Public, read-only content feed for the website (partners, pricing, published blog posts).
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache');
header('X-Content-Type-Options: nosniff');
$dir = __DIR__ . '/data/';
function load($n) {
    global $dir;
    $f = $dir . $n . '.json';
    $d = is_file($f) ? json_decode((string)file_get_contents($f), true) : null;
    return (is_array($d) && isset($d['items'])) ? $d : ['configured' => false, 'items' => []];
}
$type = $_GET['type'] ?? '';
if ($type === 'partners') {
    $d = load('partners');
    echo json_encode(['configured' => !empty($d['configured']), 'items' => array_map(fn($x) => ['name' => $x['name'], 'url' => $x['url'] ?? '', 'image' => $x['image']], $d['items'])]);
} elseif ($type === 'pricing') {
    $d = load('pricing');
    $items = array_values(array_filter($d['items'], fn($x) => !empty($x['active'])));
    echo json_encode(['configured' => !empty($d['configured']), 'items' => $items]);
} elseif ($type === 'posts' || $type === 'post') {
    $d = load('posts');
    $pub = array_values(array_filter($d['items'], fn($x) => ($x['status'] ?? '') === 'published'));
    usort($pub, fn($a, $b) => strcmp($b['date'], $a['date']));
    if ($type === 'post') {
        $slug = (string)($_GET['slug'] ?? '');
        foreach ($pub as $p) if ($p['slug'] === $slug) { echo json_encode(['found' => true, 'post' => $p]); exit; }
        http_response_code(404); echo json_encode(['found' => false]); exit;
    }
    $limit = isset($_GET['limit']) ? max(1, min(50, (int)$_GET['limit'])) : 50;
    $out = array_map(fn($p) => ['slug' => $p['slug'], 'title' => $p['title'], 'date' => $p['date'], 'category' => $p['category'], 'excerpt' => $p['excerpt'], 'image' => $p['image']], array_slice($pub, 0, $limit));
    echo json_encode(['configured' => !empty($d['configured']), 'items' => $out]);
} else {
    http_response_code(400); echo json_encode(['error' => 'unknown type']);
}
