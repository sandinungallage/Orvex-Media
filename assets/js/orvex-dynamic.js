/* ORVEX Media - fills partner logos, pricing and blog sections from the admin panel (api.php).
   If the admin has not saved anything yet, the static placeholder markup in the page is left untouched. */
(function () {
  'use strict';
  var API = 'api.php';

  function get(params) {
    return fetch(API + '?' + params, { cache: 'no-store' }).then(function (r) {
      if (!r.ok && r.status !== 404) throw new Error('bad status');
      return r.json();
    });
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function safeUrl(u) {
    return /^(https?:\/\/|mailto:|tel:|[A-Za-z0-9_.\/-]+\.html?(\?.*)?$|\/)/i.test(u || '') ? u : '#';
  }
  function fmtDate(d) {
    var t = new Date(d + 'T00:00:00Z');
    return isNaN(t) ? d : t.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  }
  function postUrl(slug) { return 'blog_single.html?slug=' + encodeURIComponent(slug); }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  /* ---------- partners ---------- */
  function partners() {
    var nodes = document.querySelectorAll('[data-orvex="partners"]');
    if (!nodes.length) return;
    get('type=partners').then(function (d) {
      if (!d.configured) return;
      nodes.forEach(function (row) {
        var section = row.closest('.partner-logo');
        if (!d.items.length) { if (section) section.style.display = 'none'; return; }
        clear(row);
        d.items.forEach(function (it, i) {
          var col = el('div', 'col-lg-2 col-sm-4 col-xs-12 no-padding');
          var box = el('div', 'single_logo' + (i % 2 === 0 ? ' single_logo_bm' : ''));
          var img = el('img', 'img-fluid'); img.src = it.image; img.alt = it.name;
          if (it.url && it.url !== '#') {
            var a = el('a'); a.href = safeUrl(it.url); a.target = '_blank'; a.rel = 'noopener';
            a.appendChild(img); box.appendChild(a);
          } else { box.appendChild(img); }
          col.appendChild(box); row.appendChild(col);
        });
      });
    }).catch(function () {});
  }

  /* ---------- pricing ---------- */
  function pricing() {
    var nodes = document.querySelectorAll('[data-orvex="pricing"]');
    if (!nodes.length) return;
    get('type=pricing').then(function (d) {
      if (!d.configured) return;
      nodes.forEach(function (row) {
        var section = row.closest('.pricing_page, .pricing-table-area');
        if (!d.items.length) { if (section) section.style.display = 'none'; return; }
        clear(row);
        d.items.forEach(function (p) {
          var col = el('div', 'col-lg-4 col-sm-6 col-xs-12');
          var t = el('div', 'pricingTable blue');
          var h = el('div', 'pricingTable-header'), pv = el('div', 'price-value');
          pv.appendChild(el('span', 'currency', p.currency));
          pv.appendChild(el('span', 'amount', p.price));
          if (p.period) pv.appendChild(el('span', 'duration', '/' + p.period));
          h.appendChild(pv);
          var c = el('div', 'pricing-content');
          c.appendChild(el('h3', 'title', p.name));
          var ul = el('ul');
          (p.features || []).forEach(function (f) { ul.appendChild(el('li', null, f)); });
          c.appendChild(ul);
          var s = el('div', 'pricingTable-signup'), a = el('a', null, p.button_text || 'Get a Quote');
          a.href = safeUrl(p.button_url);
          s.appendChild(a);
          t.appendChild(h); t.appendChild(c); t.appendChild(s); col.appendChild(t); row.appendChild(col);
        });
      });
    }).catch(function () {});
  }

  /* ---------- blog ---------- */
  function card(p, wrapCol) {
    var box = el('div', 'home_single_blog');
    if (p.image) { var img = el('img', 'img-fluid'); img.src = p.image; img.alt = p.title; box.appendChild(img); }
    var c = el('div', 'home_blog_content'), info = el('div', 'blog_title_info');
    var h2 = el('h2'), a = el('a', null, p.title); a.href = postUrl(p.slug); h2.appendChild(a);
    info.appendChild(h2);
    info.appendChild(el('span', null, fmtDate(p.date)));
    var cs = el('span'), ca = el('a', null, p.category); ca.href = 'blog.html'; cs.appendChild(ca); info.appendChild(cs);
    c.appendChild(info);
    c.appendChild(el('p', null, p.excerpt));
    var more = el('a', 'home_b_btn', 'Read More'); more.href = postUrl(p.slug); c.appendChild(more);
    box.appendChild(c);
    if (!wrapCol) return box;
    var col = el('div', 'col-lg-4 col-sm-6 col-xs-12'); col.appendChild(box); return col;
  }

  function latestWidget(items) {
    document.querySelectorAll('[data-orvex="latest-posts"]').forEach(function (w) {
      w.querySelectorAll('.single_latest_blog').forEach(function (n) { n.parentNode.removeChild(n); });
      items.slice(0, 5).forEach(function (p) {
        var d = el('div', 'single_latest_blog'), a = el('a'), h = el('h4', null, p.title);
        a.href = postUrl(p.slug); a.appendChild(h); d.appendChild(a); w.appendChild(d);
      });
    });
  }

  function blogLists() {
    var grids = document.querySelectorAll('[data-orvex="blog-grid"]');
    var lists = document.querySelectorAll('[data-orvex="blog-list"]');
    var latest = document.querySelectorAll('[data-orvex="latest-posts"]');
    if (!grids.length && !lists.length && !latest.length) return;
    get('type=posts').then(function (d) {
      if (!d.configured) return;
      grids.forEach(function (g) {
        var limit = parseInt(g.getAttribute('data-limit'), 10) || 50;
        clear(g);
        if (!d.items.length) { g.appendChild(el('p', 'text-center', 'New articles are coming soon.')); return; }
        d.items.slice(0, limit).forEach(function (p) { g.appendChild(card(p, true)); });
      });
      lists.forEach(function (l) {
        clear(l);
        if (!d.items.length) { l.appendChild(el('p', null, 'New articles are coming soon.')); return; }
        d.items.forEach(function (p) { l.appendChild(card(p, false)); });
      });
      latestWidget(d.items);
    }).catch(function () {});
  }

  function singlePost() {
    var holder = document.querySelector('[data-orvex="post"]');
    if (!holder) return;
    var slug = new URLSearchParams(location.search).get('slug');
    if (!slug) return; // no slug: keep the static article that is in the page
    get('type=post&slug=' + encodeURIComponent(slug)).then(function (d) {
      var h1 = document.querySelector('[data-orvex="post-title"]');
      clear(holder);
      if (!d.found) {
        document.title = 'Article not found | ORVEX Media';
        if (h1) h1.textContent = 'Article not found';
        holder.appendChild(el('p', null, 'Sorry, we could not find that article. '));
        var a = el('a', null, 'Back to the blog'); a.href = 'blog.html'; holder.lastChild.appendChild(a);
        return;
      }
      var p = d.post;
      document.title = p.title + ' | ORVEX Media';
      if (h1) h1.textContent = p.title;
      if (p.image) {
        var w = el('div', 'blog-img bc_bottom'), img = el('img', 'img-fluid'); img.src = p.image; img.alt = p.title;
        w.appendChild(img); holder.appendChild(w);
      }
      holder.appendChild(el('p', 'muted', fmtDate(p.date) + ' \u00B7 ' + p.category));
      var body = el('div');
      // body_html is produced by the admin panel from escaped text (only p, h3, strong, br and safe links)
      body.innerHTML = p.body_html || '';
      if (!p.body_html) body.appendChild(el('p', null, p.excerpt || 'The full article is coming soon.'));
      holder.appendChild(body);
    }).catch(function () {});
  }

  function init() { partners(); pricing(); blogLists(); singlePost(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
