<?php
require __DIR__ . '/_lib.php'; require __DIR__ . '/_layout.php';
require_login();
$store = load_store('pricing'); $items = $store['items'];

function plan_from_post(array $p, $id) {
    $features = array_values(array_filter(array_map(fn($l) => clean_text($l, 120), preg_split('/\R/', (string)($p['features'] ?? '')))));
    $url = clean_url($p['button_url'] ?? '');
    return [
        'id' => $id,
        'name' => clean_text($p['name'] ?? '', 60) ?: 'Plan',
        'currency' => clean_text($p['currency'] ?? '', 12),
        'price' => clean_text($p['price'] ?? '', 20),
        'period' => clean_text($p['period'] ?? '', 20),
        'features' => array_slice($features, 0, 15),
        'button_text' => clean_text($p['button_text'] ?? '', 30) ?: 'Get a Quote',
        'button_url' => $url !== '' ? $url : 'contact.html',
        'active' => !empty($p['active']),
        'pos' => (int)($p['pos'] ?? 0),
    ];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $action = $_POST['action'] ?? '';
    if ($action === 'save') {
        $new = [];
        foreach ((array)($_POST['plans'] ?? []) as $id => $p) {
            if (!is_array($p) || !empty($p['delete'])) continue;
            $new[] = plan_from_post($p, clean_text($id, 20));
        }
        usort($new, fn($a, $b) => $a['pos'] <=> $b['pos']);
        foreach ($new as $i => &$n) $n['pos'] = $i + 1; unset($n);
        save_store('pricing', $new) ? flash('Pricing saved. It is live on your website now.') : flash('Could not save. Check that the data folder is writable.', 'err');
    } elseif ($action === 'add') {
        $items[] = ['id' => bin2hex(random_bytes(4)), 'name' => 'New plan', 'currency' => '', 'price' => '', 'period' => '', 'features' => [], 'button_text' => 'Get a Quote', 'button_url' => 'contact.html', 'active' => false, 'pos' => count($items) + 1];
        save_store('pricing', $items); flash('New plan added (hidden until you tick "Show on website").');
    }
    header('Location: pricing.php'); exit;
}

page_head('Pricing packages', 'pricing'); ?>
<?php if (!$store['configured']): ?><div class="flash ok">Your website is still showing the placeholder plans built into the pages. Fill in your real details below and press <b>Save all</b> to take over.</div><?php endif; ?>
<form method="post"><?= csrf_field() ?><input type="hidden" name="action" value="save">
<?php foreach ($items as $i => $pl): $k = e($pl['id']); ?>
  <div class="plan">
    <h2><span>Plan <?= $i + 1 ?></span><span class="badge <?= !empty($pl['active']) ? 'live' : '' ?>"><?= !empty($pl['active']) ? 'Visible' : 'Hidden' ?></span></h2>
    <div class="row">
      <div><label>Plan name</label><input type="text" name="plans[<?= $k ?>][name]" value="<?= e($pl['name']) ?>" maxlength="60"></div>
      <div><label>Position</label><input type="number" name="plans[<?= $k ?>][pos]" value="<?= (int)$pl['pos'] ?>" min="1"></div>
    </div>
    <div class="row" style="grid-template-columns:1fr 1fr 1fr">
      <div><label>Currency</label><input type="text" name="plans[<?= $k ?>][currency]" value="<?= e($pl['currency']) ?>" placeholder="LKR, $ ..." maxlength="12"></div>
      <div><label>Price</label><input type="text" name="plans[<?= $k ?>][price]" value="<?= e($pl['price']) ?>" placeholder="e.g. 25,000" maxlength="20"></div>
      <div><label>Per</label><input type="text" name="plans[<?= $k ?>][period]" value="<?= e($pl['period']) ?>" placeholder="month, project" maxlength="20"></div>
    </div>
    <label>What's included (one item per line)</label>
    <textarea name="plans[<?= $k ?>][features]"><?= e(implode("\n", $pl['features'])) ?></textarea>
    <div class="row">
      <div><label>Button text</label><input type="text" name="plans[<?= $k ?>][button_text]" value="<?= e($pl['button_text']) ?>" maxlength="30"></div>
      <div><label>Button link</label><input type="text" name="plans[<?= $k ?>][button_url]" value="<?= e($pl['button_url']) ?>" placeholder="contact.html"></div>
    </div>
    <label class="check"><input type="checkbox" name="plans[<?= $k ?>][active]" value="1" <?= !empty($pl['active']) ? 'checked' : '' ?>> Show on website</label>
    <label class="check"><input type="checkbox" name="plans[<?= $k ?>][delete]" value="1"> Delete this plan when I save</label>
  </div>
<?php endforeach; ?>
<?php if ($items): ?><p><button type="submit">Save all</button></p><?php endif; ?>
</form>
<form method="post"><?= csrf_field() ?><input type="hidden" name="action" value="add"><button class="ghost" type="submit">+ Add another plan</button></form>
<?php page_foot();
