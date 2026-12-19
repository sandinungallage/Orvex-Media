<?php
require __DIR__ . '/_lib.php';
send_headers(); start_session();
if ($_SERVER['REQUEST_METHOD'] === 'POST') { csrf_check(); $_SESSION = []; session_destroy(); }
header('Location: login.php'); exit;
