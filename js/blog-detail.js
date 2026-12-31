(function () {
  "use strict";
  var esc = function (value) { return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]; }); };
  var params = new URLSearchParams(window.location.search);
  var pathMatch = window.location.pathname.match(/^\/blog\/([^/]+)\/?$/);
  var pathKey = "";
  if (pathMatch) { try { pathKey = decodeURIComponent(pathMatch[1]); } catch (_) { pathKey = pathMatch[1]; } }
  var key = (params.get("slug") || params.get("id") || pathKey).trim();
  var article = document.getElementById("post-article");
  var titleNode = document.getElementById("post-title");
  var categoryNode = document.getElementById("post-category");
  function meta(selector, value) { var node = document.querySelector(selector); if (node) node.setAttribute("content", value); }
  function safeBody(html) {
    var doc = new DOMParser().parseFromString(String(html || ""), "text/html");
    var allowed = { P:1, BR:1, H2:1, H3:1, STRONG:1, B:1, EM:1, I:1, U:1, UL:1, OL:1, LI:1, BLOCKQUOTE:1, A:1, IMG:1, DIV:1 };
    function clean(node) { Array.from(node.childNodes).forEach(function (child) { if (child.nodeType !== 1) return; if (!allowed[child.tagName]) { child.replaceWith(...Array.from(child.childNodes)); return; } Array.from(child.attributes).forEach(function (attr) { var name = attr.name.toLowerCase(), value = attr.value; if (child.tagName === "IMG" && (name === "src" || name === "alt" || name === "style")) { if (name === "src" && !/^\/(?:assets\/uploads\/|assets\/img\/)/.test(value)) child.removeAttribute(attr.name); else if (name === "style" && !/^width:\s*(?:\d{1,3}%|\d{1,4}px);?\s*(?:height:\s*auto;?)?$/i.test(value)) child.removeAttribute(attr.name); } else if (child.tagName === "A" && ["href","target","rel"].includes(name)) { if (name === "href" && !/^(https?:|mailto:|#|\/)/i.test(value)) child.removeAttribute(attr.name); } else child.removeAttribute(attr.name); }); clean(child); }); }
    clean(doc.body); return doc.body.innerHTML;
  }
  function postHref(post) { return "/blog/" + encodeURIComponent(post.slug || post.id); }
  function loadLatest() {
    var list = document.getElementById("latest-posts");
    fetch("/api/public/content", { credentials: "same-origin", cache: "no-store" })
      .then(function (response) { if (!response.ok) throw new Error("Posts are unavailable"); return response.json(); })
      .then(function (data) {
        var published = Array.isArray(data.posts) ? data.posts.filter(function (item) { return item && item.status === "published"; }) : [];
        var latest = published.slice().reverse().slice(0, 3);
        if (list) list.innerHTML = latest.length ? latest.map(function (item) { return '<li><a href="' + postHref(item) + '">' + esc(item.title) + "</a></li>"; }).join("") : "<li>No published posts yet.</li>";
      })
      .catch(function () { if (list) list.innerHTML = '<li><a href="blog.html">Browse all posts</a></li>'; });
  }
  function fail(message) {
    titleNode.textContent = "Article unavailable";
    categoryNode.textContent = "Blog";
    document.title = "Article unavailable | ORVEX Media Blog";
    var crumb = document.querySelector(".bc");
    if (crumb) crumb.innerHTML = '<a href="index.html">Home</a> / <a href="blog.html">Blog</a> / Article unavailable';
    article.innerHTML = "<p>" + esc(message) + ' <a class="link" href="blog.html">Browse all posts</a>.</p>';
    article.classList.add("article-unavailable");
  }
  loadLatest();
  if (!key) { fail("This article link is missing its post identifier"); return; }
  fetch("/api/public/posts/" + encodeURIComponent(key), { credentials: "same-origin", cache: "no-store" })
    .then(function (response) { if (!response.ok) return response.json().catch(function () { return {}; }).then(function (payload) { throw new Error(payload.error || "This post could not be found"); }); return response.json(); })
    .then(function (post) {
      var title = post.title || "Untitled post";
      var description = post.seo_description || post.excerpt || "Insights from ORVEX Media.";
      titleNode.textContent = title;
      categoryNode.textContent = post.category || "Blog";
      document.title = (post.seo_title || title) + " | ORVEX Media Blog";
      meta('meta[name="description"]', description);
      meta('meta[property="og:title"]', post.seo_title || title);
      meta('meta[property="og:description"]', description);
      var image = post.featured_image || "";
      var body = /<\/?(?:p|h2|h3|ul|ol|blockquote|img|div|strong|em|u|br)\b/i.test(String(post.body || "")) ? safeBody(post.body) : String(post.body || "").split(/\n\s*\n/).map(function (part) { return part.trim(); }).filter(Boolean).map(function (part) { return "<p>" + esc(part).replace(/\n/g, "<br>") + "</p>"; }).join("");
      article.innerHTML = (image ? '<img src="' + esc(image) + '" alt="' + esc(title) + '" width="1200" height="675">' : "") +
        '<div class="m">' + esc(post.date || post.created_at || "") + (post.category ? " | " + esc(post.category) : "") + "</div>" +
        (post.excerpt ? '<p class="post-excerpt">' + esc(post.excerpt) + "</p>" : "") + (post.author ? '<p class="post-author">By ' + esc(post.author) + "</p>" : "") + (body || "<p>This post does not have body content yet.</p>");
      var crumb = document.querySelector(".bc");
      if (crumb) crumb.innerHTML = '<a href="index.html">Home</a> / <a href="blog.html">Blog</a> / ' + esc(title);
      var about = document.querySelector(".art .bx");
      if (about && post.author) about.innerHTML = '<h4>About the Author</h4><p><b>' + esc(post.author) + '.</b> The ORVEX Media team shares ideas and lessons to help brands defy the ordinary and define the digital.</p>';
    }).catch(function (error) { fail(error.message); });
})();
