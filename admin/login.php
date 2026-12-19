<?php
require __DIR__ . '/_lib.php';
send_headers(); start_session();
$cfg = config();
if (!$cfg) { header('Location: setup.php'); exit; }
if (is_logged_in()) { header('Location: index.php'); exit; }

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$af = DATA_DIR . '/login_attempts.php'; // PHP file with an exit guard, so the contents are never served as text
$attempts = is_file($af) ? (json_decode((string)substr((string)file_get_contents($af), strlen("<?php exit; ?>\n")), true) ?: []) : [];
function save_attempts($af, $a) { file_put_contents($af, "<?php exit; ?>\n" . json_encode($a), LOCK_EX); }
foreach ($attempts as $k => $a) if (($a['last'] ?? 0) < time() - 3600) unset($attempts[$k]); // forget after 1h
$locked = ($attempts[$ip]['until'] ?? 0) > time();
$err = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    if ($locked) {
        $err = 'Too many attempts. Try again in a few minutes.';
    } else {
        $okUser = hash_equals($cfg['user'], (string)($_POST['username'] ?? ''));
        $okPass = password_verify((string)($_POST['password'] ?? ''), $cfg['hash']);
        if ($okUser && $okPass) {
            unset($attempts[$ip]);
            save_attempts($af, $attempts);
            session_regenerate_id(true);
            $_SESSION['orvex_user'] = $cfg['user'];
            $_SESSION['last_seen'] = time();
            header('Location: index.php'); exit;
        }
        $n = ($attempts[$ip]['count'] ?? 0) + 1;
        $attempts[$ip] = ['count' => $n, 'last' => time(), 'until' => $n >= 5 ? time() + 900 : 0];
        save_attempts($af, $attempts);
        $err = $n >= 5 ? 'Too many attempts. Locked for 15 minutes.' : 'Wrong username or password.';
        usleep(400000);
    }
}
?><!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Log in | ORVEX Admin</title><link rel="stylesheet" href="admin.css"></head><body>
<div class="login"><div class="card">
<h2>ORVEX Admin</h2>
<?php foreach (flashes() as [$t, $m]): ?><div class="flash ok"><?= e($m) ?></div><?php endforeach; ?>
<?php if (!empty($_GET['expired'])): ?><div class="flash err">Session expired. Please log in again.</div><?php endif; ?>
<?php if ($err): ?><div class="flash err"><?= e($err) ?></div><?php endif; ?>
<form method="post"><?= csrf_field() ?>
<label>Username</label><input type="text" name="username" required autofocus autocomplete="username">
<label>Password</label><input type="password" name="password" required autocomplete="current-password">
<p style="margin-top:18px"><button type="submit">Log in</button></p>
</form></div></div></body></html>
