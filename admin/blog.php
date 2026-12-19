<?php
require __DIR__ . '/_lib.php'; require __DIR__ . '/_layout.php';
require_login();
$store = load_store('posts'); $items = $store['items'];

function find_post(array $items, $id) { foreach ($items as $i => $p) if ($p['id'] === $id) return $i; return -1; }

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $action = $_POST['action'] ?? '';
    if ($action === 'delete') {
        $i = find_post($items, $_POST['id'] ?? '');
        if ($i >= 0) { if (!empty($items[$i]['image'])) delete_upload($items[$i]['image']); array_splice($items, $i, 1); save_store('posts', $items); flash('Post deleted.'); }
        header('Location: blog.php'); exit;
    }
    if ($action === 'save') {
        $id = $_POST['id'] ?? '';
        $i = $id !== '' ? find_post($items, $id) : -1;
        $title = clean_text($_POST['title'] ?? '', 150);
        $date = preg_match('/^\d{4}-\d{2}-\d{2}$/', $_POST['date'] ?? '') ? $_POST['date'] : date('Y-m-d');
        $category = clean_text($_POST['category'] ?? '', 40) ?: 'General';
        $excerpt = clean_text($_POST['excerpt'] ?? '', 300);
        $body = mb_substr(str_replace("\r", '', (string)($_POST['body'] ?? '')), 0, 50000);
        $status = ($_POST['status'] ?? '') === 'published' ? 'published' : 'draft';
        $back = 'blog.php?edit=' . ($i >= 0 ? urlencode($id) : 'new');
        if ($title === '') { flash('A title is required.', 'err'); $_SESSION['old'] = $_POST; header("Location: $back"); exit; }
        [$img, $err] = save_image('image', 'blog', 4 * 1048576);
        if ($err) { flash($err, 'err'); $_SESSION['old'] = $_POST; header("Location: $back"); exit; }
        if ($i >= 0) {
            $post = $items[$i];
            if ($img) { if (!empty($post['image'])) delete_upload($post['image']); $post['image'] = $img; }
        } else {
            $slugs = array_column($items, 'slug'); $base = slugify($title); $slug = $base; $n = 2;
            while (in_array($slug, $slugs, true)) $slug = $base . '-' . $n++;
            $post = ['id' => bin2hex(random_bytes(6)), 'slug' => $slug, 'image' => $img ?: ''];
        }
        $post = array_merge($post, ['title' => $title, 'date' => $date, 'category' => $category, 'excerpt' => $excerpt, 'body' => $body, 'body_html' => render_body($body), 'status' => $status]);
        if ($i >= 0) $items[$i] = $post; else $items[] = $post;
        usort($items, fn($a, $b) => strcmp($b['date'], $a['date']));
        save_store('posts', $items) ? flash($status === 'published' ? 'Post saved and live.' : 'Draft saved (not visible on the website).') : flash('Could not save. Check that the data folder is writable.', 'err');
        header('Location: blog.php'); exit;
    }
    header('Location: blog.php'); exit;
}

$edit = $_GET['edit'] ?? null;
if ($edit !== null) {
    $idx = $edit === 'new' ? -1 : find_post($items, $edit);
    $old = $_SESSION['old'] ?? null; unset($_SESSION['old']);
    $p = $old ? ['id' => $old['id'] ?? '', 'title' => $old['title'] ?? '', 'date' => $old['date'] ?? date('Y-m-d'), 'category' => $old['category'] ?? '', 'excerpt' => $old['excerpt'] ?? '', 'body' => $old['body'] ?? '', 'status' => $old['status'] ?? 'draft', 'image' => '']
         : ($idx >= 0 ? $items[$idx] : ['id' => '', 'title' => '', 'date' => date('Y-m-d'), 'category' => '', 'excerpt' => '', 'body' => '', 'status' => 'published', 'image' => '']);
    page_head($idx >= 0 ? 'Edit post' : 'New blog post', 'blog'); ?>
<div class="card">
<form method="post" enctype="multipart/form-data"><?= csrf_field() ?><input type="hidden" name="action" value="save"><input type="hidden" name="id" value="<?= e($idx >= 0 ? $p['id'] : '') ?>">
  <label>Title</label><input type="text" name="title" value="<?= e($p['title']) ?>" maxlength="150" required>
  <div class="row">
    <div><label>Date</label><input type="date" name="date" value="<?= e($p['date']) ?>" required></div>
    <div><label>Category</label><input type="text" name="category" value="<?= e($p['category']) ?>" list="cats" maxlength="40" placeholder="e.g. Marketing">
      <datalist id="cats"><?php foreach (array_unique(array_merge(['Social Media', 'Video', 'Web Design', 'Branding', 'Marketing', 'SEO'], array_column($items, 'category'))) as $c): ?><option value="<?= e($c) ?>"><?php endforeach; ?></datalist></div>
  </div>
  <label>Short summary (shown on the blog list)</label><textarea name="excerpt" maxlength="300" style="min-height:70px"><?= e($p['excerpt']) ?></textarea>
  <label>Cover image</label>
  <?php if (!empty($p['image'])): ?><p><img class="logo-thumb" style="width:160px;height:90px;object-fit:cover" src="../<?= e($p['image']) ?>" alt=""></p><?php endif; ?>
  <input type="file" name="image" accept="image/png,image/jpeg,image/webp,image/gif">
  <p class="hint">JPG, PNG or WebP, up to 4 MB. Leave empty to keep the current image<?= empty($p['image']) ? ' (posts without an image show no picture)' : '' ?>.</p>
  <label>Article text</label><textarea class="tall" name="body"><?= e($p['body']) ?></textarea>
  <p class="hint">Leave a blank line between paragraphs. Start a line with <b>## </b> for a sub-heading. Use <b>**bold**</b> for bold text and <b>[link text](https://example.com)</b> for links.</p>
  <label>Status</label>
  <select name="status"><option value="published" <?= $p['status'] === 'published' ? 'selected' : '' ?>>Published (visible on website)</option><option value="draft" <?= $p['status'] !== 'published' ? 'selected' : '' ?>>Draft (hidden)</option></select>
  <p style="margin-top:18px" class="actions"><button type="submit">Save post</button><a class="btn ghost" href="blog.php">Cancel</a></p>
</form></div>
<?php page_foot(); exit; }

page_head('Blog posts', 'blog'); ?>
<p><a class="btn" href="blog.php?edit=new">+ New post</a></p>
<div class="card">
<?php if (!$store['configured']): ?><p class="muted">The posts below are the sample posts from your template pages. Once you save any change here, the website's blog pages start showing this list instead.</p><?php endif; ?>
<?php if (!$items): ?><p class="muted">No posts yet.</p><?php else: ?>
<table><thead><tr><th>Title</th><th>Date</th><th>Category</th><th>Status</th><th></th></tr></thead><tbody>
<?php foreach ($items as $it): ?>
<tr>
  <td><?= e($it['title']) ?></td><td class="muted"><?= e($it['date']) ?></td><td><?= e($it['category']) ?></td>
  <td><span class="badge <?= $it['status'] === 'published' ? 'live' : '' ?>"><?= $it['status'] === 'published' ? 'Published' : 'Draft' ?></span></td>
  <td><div class="actions">
    <a class="btn ghost small" href="blog.php?edit=<?= urlencode($it['id']) ?>">Edit</a>
    <?php if ($it['status'] === 'published'): ?><a class="btn ghost small" href="../blog_single.html?slug=<?= urlencode($it['slug']) ?>" target="_blank" rel="noopener">View</a><?php endif; ?>
    <form method="post" onsubmit="return confirm('Delete this post permanently?')"><?= csrf_field() ?><input type="hidden" name="id" value="<?= e($it['id']) ?>"><button class="danger small" name="action" value="delete">Delete</button></form>
  </div></td>
</tr>
<?php endforeach; ?></tbody></table><?php endif; ?>
</div>
<?php page_foot();
