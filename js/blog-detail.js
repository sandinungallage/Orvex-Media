(function () {
  "use strict";
  var esc = function (value) { return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]; }); };
  var params = new URLSearchParams(window.location.search);
  var key = params.get("slug") || params.get("id");
  var article = document.getElementById("post-article");
  var titleNode = document.getElementById("post-title");
  var categoryNode = document.getElementById("post-category");
  function meta(selector, value) { var node = document.querySelector(selector); if (node) node.setAttribute("content", value); }
  function postHref(post) { return "blog_single.html?slug=" + encodeURIComponent(post.slug || post.id); }
  function fail(message) {
    titleNode.textContent = "Article unavailable";
    categoryNode.textContent = "Blog";
    article.innerHTML = "<p>" + esc(message) + ' <a class="link" href="blog.html">Browse all posts</a>.</p>';
    document.title = "Article unavailable | ORVEX Media Blog";
  }
  if (!key) { fail("This article link is missing its post identifier"); return; }
  fetch("/api/public/posts/" + encodeURIComponent(key), { credentials: "same-origin" })
    .then(function (response) { if (!response.ok) throw new Error("This post could not be found"); return response.json(); })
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
      var body = String(post.body || "").split(/\n\s*\n/).map(function (part) { return part.trim(); }).filter(Boolean).map(function (part) { return "<p>" + esc(part).replace(/\n/g, "<br>") + "</p>"; }).join("");
      article.innerHTML = (image ? '<img src="' + esc(image) + '" alt="' + esc(title) + '" width="1200" height="675">' : "") +
        '<div class="m">' + esc(post.date || post.created_at || "") + (post.category ? " | " + esc(post.category) : "") + "</div>" +
        (post.excerpt ? '<p class="post-excerpt">' + esc(post.excerpt) + "</p>" : "") + (body || "<p>This post does not have body content yet.</p>");
      var crumb = document.querySelector(".bc");
      if (crumb) crumb.innerHTML = '<a href="index.html">Home</a> / <a href="blog.html">Blog</a> / ' + esc(title);
      fetch("/api/public/content", { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (data) {
        var related = (data.posts || []).filter(function (item) { return String(item.id) !== String(post.id); }).slice(0, 3);
        var list = document.getElementById("latest-posts");
        if (list) list.innerHTML = related.length ? related.map(function (item) { return '<li><a href="' + postHref(item) + '">' + esc(item.title) + "</a></li>"; }).join("") : "<li>No other posts yet.</li>";
      }).catch(function () { var list = document.getElementById("latest-posts"); if (list) list.innerHTML = "<li>Posts are unavailable.</li>"; });
    }).catch(function (error) { fail(error.message); });
})();
