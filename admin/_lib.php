<?php
// ORVEX Media admin - shared helpers. Not meant to be opened directly.
define('ORVEX_ADMIN', true);
define('ROOT', dirname(__DIR__));
define('DATA_DIR', ROOT . '/data');
define('CONFIG_FILE', __DIR__ . '/config.php');

function send_headers() {
    header('X-Frame-Options: DENY');
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: same-origin');
    header('Cache-Control: no-store');
}

function start_session() {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    session_name('orvex_admin');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'httponly' => true, 'secure' => $secure, 'samesite' => 'Lax']);
    session_start();
}

function e($s) { return htmlspecialchars((string)$s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }

function config() {
    return is_file(CONFIG_FILE) ? include CONFIG_FILE : null;
}

function is_logged_in() {
    return !empty($_SESSION['orvex_user']);
}

function require_login() {
    send_headers();
    start_session();
    if (!config()) { header('Location: setup.php'); exit; }
    if (!is_logged_in()) { header('Location: login.php'); exit; }
    // 2-hour idle timeout
    if (!empty($_SESSION['last_seen']) && time() - $_SESSION['last_seen'] > 7200) {
        $_SESSION = []; session_destroy(); header('Location: login.php?expired=1'); exit;
    }
    $_SESSION['last_seen'] = time();
}

/* ---------- CSRF ---------- */
function csrf_token() {
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
    return $_SESSION['csrf'];
}
function csrf_field() { return '<input type="hidden" name="csrf" value="' . e(csrf_token()) . '">'; }
function csrf_check() {
    $t = $_POST['csrf'] ?? '';
    if (!is_string($t) || !hash_equals($_SESSION['csrf'] ?? '', $t)) {
        http_response_code(400);
        exit('Security check failed. Go back, reload the page and try again.');
    }
}

/* ---------- flash messages ---------- */
function flash($msg, $type = 'ok') { $_SESSION['flash'][] = [$type, $msg]; }
function flashes() {
    $out = $_SESSION['flash'] ?? [];
    unset($_SESSION['flash']);
    return $out;
}

/* ---------- JSON stores ---------- */
function store_path($name) { return DATA_DIR . '/' . $name . '.json'; }

function load_store($name) {
    $f = store_path($name);
    $d = is_file($f) ? json_decode((string)file_get_contents($f), true) : null;
    if (!is_array($d) || !isset($d['items']) || !is_array($d['items'])) $d = ['configured' => false, 'items' => []];
    return $d;
}

function save_store($name, array $items) {
    $f = store_path($name);
    $lock = fopen(DATA_DIR . '/.lock', 'c');
    if (!$lock) return false;
    flock($lock, LOCK_EX);
    $tmp = $f . '.tmp' . bin2hex(random_bytes(4));
    $ok = file_put_contents($tmp, json_encode(['configured' => true, 'items' => array_values($items)], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)) !== false
          && rename($tmp, $f);
    if (!$ok && is_file($tmp)) unlink($tmp);
    flock($lock, LOCK_UN); fclose($lock);
    return $ok;
}

/* ---------- validation helpers ---------- */
function clean_text($s, $max = 200) {
    $s = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', (string)$s));
    return mb_substr($s, 0, $max);
}

// Allows http(s), mailto, tel and site-relative links. Returns '' if not allowed.
function clean_url($u) {
    $u = trim((string)$u);
    if ($u === '' || $u === '#') return $u;
    if (preg_match('~^(https?://[^\s<>"\']+|mailto:[^\s<>"\']+|tel:[+0-9 ()-]+|[A-Za-z0-9_./-]+\.html?(\?[^\s<>"\']*)?|/[A-Za-z0-9_./?=&%-]*)$~i', $u)) return $u;
    return '';
}

function slugify($s) {
    $s = strtolower(trim(preg_replace('/[^A-Za-z0-9]+/', '-', $s), '-'));
    return $s !== '' ? mb_substr($s, 0, 80) : 'post';
}

/* ---------- image upload ---------- */
// $field: name in $_FILES; $subdir e.g. 'partner'. Returns [path|null, error|null].
function save_image($field, $subdir, $maxBytes) {
    if (empty($_FILES[$field]) || $_FILES[$field]['error'] === UPLOAD_ERR_NO_FILE) return [null, null];
    $f = $_FILES[$field];
    if ($f['error'] !== UPLOAD_ERR_OK) return [null, 'Upload failed (error ' . (int)$f['error'] . '). The file may be too large for the server.'];
    if ($f['size'] > $maxBytes) return [null, 'Image is too large (max ' . round($maxBytes / 1048576, 1) . ' MB).'];
    if (!is_uploaded_file($f['tmp_name'])) return [null, 'Invalid upload.'];
    $allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
    if (!isset($allowed[$mime]) || @getimagesize($f['tmp_name']) === false) return [null, 'Only JPG, PNG, WebP or GIF images are allowed.'];
    $dir = ROOT . '/assets/img/' . $subdir . '/uploads';
    if (!is_dir($dir) && !mkdir($dir, 0755, true)) return [null, 'Could not create the uploads folder.'];
    $name = bin2hex(random_bytes(8)) . '.' . $allowed[$mime];
    if (!move_uploaded_file($f['tmp_name'], $dir . '/' . $name)) return [null, 'Could not save the image. Check folder permissions on assets/img/' . $subdir . '/uploads.'];
    @chmod($dir . '/' . $name, 0644);
    return ['assets/img/' . $subdir . '/uploads/' . $name, null];
}

// Deletes an uploaded file, only if it lives inside an uploads folder.
function delete_upload($path) {
    if (!preg_match('~^assets/img/(partner|blog)/uploads/[a-f0-9]{16}\.(jpg|png|webp|gif)$~', (string)$path)) return;
    $f = ROOT . '/' . $path;
    if (is_file($f)) @unlink($f);
}

/* ---------- blog body: plain text -> safe HTML ---------- */
function render_body($text) {
    $text = str_replace(["\r\n", "\r"], "\n", (string)$text);
    $blocks = preg_split('/\n{2,}/', trim($text));
    $html = '';
    foreach ($blocks as $b) {
        $b = trim($b);
        if ($b === '') continue;
        $heading = false;
        if (strpos($b, '## ') === 0) { $heading = true; $b = substr($b, 3); }
        $b = e($b);
        $b = preg_replace('/\*\*(.+?)\*\*/s', '<strong>$1</strong>', $b);
        $b = preg_replace_callback('/\[([^\]]+)\]\(([^)\s]+)\)/', function ($m) {
            $url = clean_url(html_entity_decode($m[2], ENT_QUOTES));
            if ($url === '' || $url === '#') return $m[1];
            $ext = preg_match('~^https?://~i', $url) ? ' target="_blank" rel="noopener"' : '';
            return '<a href="' . e($url) . '"' . $ext . '>' . $m[1] . '</a>';
        }, $b);
        $b = nl2br($b, false);
        $html .= $heading ? "<h3>$b</h3>\n" : "<p>$b</p>\n";
    }
    return $html;
}
