<?php
defined('ORVEX_ADMIN') or exit;
function page_head($title, $active = '') {
    $nav = ['index.php' => ['Dashboard', 'dashboard'], 'partners.php' => ['Partner logos', 'partners'], 'blog.php' => ['Blog posts', 'blog'], 'pricing.php' => ['Pricing packages', 'pricing']];
    ?><!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title><?= e($title) ?> | ORVEX Admin</title>
<link rel="stylesheet" href="admin.css">
</head><body>
<div class="shell">
<aside class="side">
  <div class="brand">ORVEX <span>Admin</span></div>
  <nav>
    <?php foreach ($nav as $file => [$label, $key]): ?>
      <a href="<?= $file ?>" class="<?= $active === $key ? 'on' : '' ?>"><?= e($label) ?></a>
    <?php endforeach; ?>
    <a href="../index.html" target="_blank" rel="noopener">View website &#8599;</a>
  </nav>
  <form method="post" action="logout.php" class="logout"><?= csrf_field() ?><button type="submit">Log out</button></form>
</aside>
<main class="main">
  <h1><?= e($title) ?></h1>
  <?php foreach (flashes() as [$type, $msg]): ?>
    <div class="flash <?= $type === 'err' ? 'err' : 'ok' ?>"><?= e($msg) ?></div>
  <?php endforeach;
}
function page_foot() { ?>
</main></div></body></html>
<?php }
