<?php
require __DIR__ . '/_lib.php'; require __DIR__ . '/_layout.php';
require_login();
$p = load_store('partners'); $b = load_store('posts'); $pr = load_store('pricing');
$pub = count(array_filter($b['items'], fn($x) => ($x['status'] ?? '') === 'published'));
$dr = count($b['items']) - $pub;
page_head('Dashboard', 'dashboard'); ?>
<div class="grid">
  <div class="card"><div class="stat"><?= count($p['items']) ?></div><div>Partner logos</div><p><a href="partners.php">Manage &rarr;</a></p></div>
  <div class="card"><div class="stat"><?= $pub ?></div><div>Published posts<?= $dr ? " &middot; $dr draft" . ($dr > 1 ? 's' : '') : '' ?></div><p><a href="blog.php">Manage &rarr;</a></p></div>
  <div class="card"><div class="stat"><?= count($pr['items']) ?></div><div>Pricing packages</div><p><a href="pricing.php">Edit &rarr;</a></p></div>
</div>
<div class="card">
  <h2>Quick actions</h2>
  <div class="actions">
    <a class="btn" href="partners.php">Add partner logo</a>
    <a class="btn" href="blog.php?edit=new">New blog post</a>
    <a class="btn" href="pricing.php">Edit pricing</a>
  </div>
  <p class="muted" style="margin-top:14px">Changes appear on your website straight away. Until you save something for the first time, the website keeps showing the placeholder content built into the pages.</p>
</div>
<?php page_foot();
