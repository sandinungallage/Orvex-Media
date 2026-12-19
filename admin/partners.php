<?php
require __DIR__ . '/_lib.php'; require __DIR__ . '/_layout.php';
require_login();
$store = load_store('partners'); $items = $store['items'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $action = $_POST['action'] ?? '';
    if ($action === 'add') {
        $name = clean_text($_POST['name'] ?? '', 80);
        $url = clean_url($_POST['url'] ?? '');
        if ($name === '') flash('Please enter the partner or client name.', 'err');
        elseif (($_POST['url'] ?? '') !== '' && $url === '') flash('That link is not valid. Use a full address starting with https://', 'err');
        else {
            [$path, $err] = save_image('logo', 'partner', 2 * 1048576);
            if ($err) flash($err, 'err');
            elseif (!$path) flash('Please choose a logo image.', 'err');
            else {
                $items[] = ['id' => bin2hex(random_bytes(6)), 'name' => $name, 'url' => $url, 'image' => $path];
                save_store('partners', $items) ? flash('Logo added.') : flash('Could not save. Check that the data folder is writable.', 'err');
            }
        }
    } elseif ($action === 'delete' || $action === 'up' || $action === 'down') {
        $id = $_POST['id'] ?? '';
        foreach ($items as $i => $it) {
            if ($it['id'] !== $id) continue;
            if ($action === 'delete') {
                delete_upload($it['image']); array_splice($items, $i, 1); flash('Logo removed.');
            } else {
                $j = $action === 'up' ? $i - 1 : $i + 1;
                if (isset($items[$j])) { [$items[$i], $items[$j]] = [$items[$j], $items[$i]]; }
            }
            save_store('partners', $items);
            break;
        }
    }
    header('Location: partners.php'); exit;
}

page_head('Partner logos', 'partners'); ?>
<div class="card">
  <h2>Add a new logo</h2>
  <form method="post" enctype="multipart/form-data"><?= csrf_field() ?><input type="hidden" name="action" value="add">
    <div class="row">
      <div><label>Partner / client name</label><input type="text" name="name" maxlength="80" required></div>
      <div><label>Website link (optional)</label><input type="url" name="url" placeholder="https://"></div>
    </div>
    <label>Logo image</label><input type="file" name="logo" accept="image/png,image/jpeg,image/webp,image/gif" required>
    <p class="hint">JPG, PNG, WebP or GIF, up to 2 MB. A PNG with a transparent background looks best.</p>
    <p style="margin-top:16px"><button type="submit">Add logo</button></p>
  </form>
</div>
<div class="card">
  <h2>Current logos</h2>
  <?php if (!$store['configured']): ?><p class="muted">Your website is still showing the template's sample logos. Add your first logo to replace them.</p><?php endif; ?>
  <?php if (!$items): ?><p class="muted">No logos yet.<?= $store['configured'] ? ' The partner section is hidden on the website until you add one.' : '' ?></p>
  <?php else: ?>
  <table><thead><tr><th>Logo</th><th>Name</th><th>Link</th><th></th></tr></thead><tbody>
  <?php foreach ($items as $i => $it): ?>
    <tr>
      <td><img class="logo-thumb" src="../<?= e($it['image']) ?>" alt=""></td>
      <td><?= e($it['name']) ?></td>
      <td class="muted"><?= e($it['url'] ?: '-') ?></td>
      <td><div class="actions">
        <?php if ($i > 0): ?><form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= e($it['id']) ?>"><button class="ghost small" name="action" value="up" title="Move earlier">&uarr;</button></form><?php endif; ?>
        <?php if ($i < count($items) - 1): ?><form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= e($it['id']) ?>"><button class="ghost small" name="action" value="down" title="Move later">&darr;</button></form><?php endif; ?>
        <form method="post" onsubmit="return confirm('Remove this logo?')"><?= csrf_field() ?><input type="hidden" name="id" value="<?= e($it['id']) ?>"><button class="danger small" name="action" value="delete">Remove</button></form>
      </div></td>
    </tr>
  <?php endforeach; ?>
  </tbody></table>
  <?php endif; ?>
</div>
<?php page_foot();
