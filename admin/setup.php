<?php
require __DIR__ . '/_lib.php';
send_headers(); start_session();
if (config()) { header('Location: login.php'); exit; }
$codeFile = __DIR__ . '/setup-code.php';
$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $code = (string)($_POST['code'] ?? '');
    $user = clean_text($_POST['username'] ?? '', 40);
    $pw = (string)($_POST['password'] ?? '');
    $pw2 = (string)($_POST['password2'] ?? '');
    $real = is_file($codeFile) ? (string)include $codeFile : null;
    if ($real === null || !hash_equals($real, trim($code))) $err = 'Wrong setup code.';
    elseif (!preg_match('/^[A-Za-z0-9._-]{3,40}$/', $user)) $err = 'Username: 3-40 letters, numbers, dot, dash or underscore.';
    elseif (strlen($pw) < 10) $err = 'Password must be at least 10 characters.';
    elseif ($pw !== $pw2) $err = 'Passwords do not match.';
    else {
        $cfg = "<?php\n// Created by setup.php. Do not share this file.\nreturn " . var_export(['user' => $user, 'hash' => password_hash($pw, PASSWORD_DEFAULT)], true) . ";\n";
        if (file_put_contents(CONFIG_FILE, $cfg, LOCK_EX) === false) $err = 'Could not write admin/config.php. Make the admin folder writable and try again.';
        else {
            @chmod(CONFIG_FILE, 0640);
            @unlink($codeFile);
            flash('Admin account created. Please log in.');
            header('Location: login.php'); exit;
        }
    }
}
?><!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Setup | ORVEX Admin</title><link rel="stylesheet" href="admin.css"></head><body>
<div class="login"><div class="card">
<h2>Create your admin account</h2>
<?php if ($err): ?><div class="flash err"><?= e($err) ?></div><?php endif; ?>
<form method="post" autocomplete="off"><?= csrf_field() ?>
<label>Setup code</label><input type="text" name="code" required>
<p class="hint">The code is inside <b>admin/setup-code.php</b> on your server.</p>
<label>Username</label><input type="text" name="username" required>
<label>Password (10+ characters)</label><input type="password" name="password" required>
<label>Repeat password</label><input type="password" name="password2" required>
<p style="margin-top:18px"><button type="submit">Create account</button></p>
</form></div></div></body></html>
