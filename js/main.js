/* ORVEX Media - shared behaviour. Runs after components.js has mounted the shared sections. */
(function () {
  "use strict";
  var C = window.ORVEX;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Premium first-visit intro. The markup is present in each public page so it
     covers the first paint; this shared handler releases it as soon as the
     document is ready, with a short cap for slow media or network requests. */
  var intro = $("#site-intro");
  if (intro) {
    var introStarted = performance.now(), introDone = false;
    function dismissIntro() {
      if (introDone) return;
      introDone = true;
      var wait = Math.max(0, 650 - (performance.now() - introStarted));
      window.setTimeout(function () {
        intro.classList.add("is-leaving");
        document.body.classList.remove("intro-active");
        window.setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, reduce ? 0 : 800);
      }, wait);
    }
    document.body.classList.add("intro-active");
    if (document.readyState === "complete") dismissIntro();
    else window.addEventListener("load", dismissIntro, { once: true });
    window.setTimeout(dismissIntro, 2200);
  }

  /* Footer year */
  $$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* Header: solid background on scroll, mobile menu */
  var hd, mn, tg, top = document.createElement("button");
  function setMenu(open) {
    hd = $("#hd"); mn = $("#mn"); tg = $("#tg");
    if (!hd || !mn || !tg) return;
    mn.classList.toggle("open", open);
    hd.classList.toggle("menu-open", open);
    tg.setAttribute("aria-expanded", open);
    tg.firstElementChild.className = "fa " + (open ? "fa-times" : "fa-bars");
  }
  function bindHeader() {
    hd = $("#hd"); mn = $("#mn"); tg = $("#tg");
    if (!tg || tg.dataset.bound) return;
    tg.dataset.bound = "true";
    tg.addEventListener("click", function () { setMenu(!$("#mn").classList.contains("open")); });
    mn.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  }
  bindHeader();
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", function () { if (innerWidth > 1080) setMenu(false); });

  /* Back to top */
  top.className = "top"; top.type = "button"; top.setAttribute("aria-label", "Back to top");
  top.innerHTML = '<i class="fa fa-angle-up" aria-hidden="true"></i>';
  top.addEventListener("click", function () { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  document.body.appendChild(top);

  function onScroll() {
    hd = $("#hd");
    if (hd) hd.classList.toggle("s", scrollY > 40);
    top.classList.toggle("show", scrollY > 700);
  }
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });

  /* Missing images: the logo falls back to a text wordmark, other images are hidden gracefully */
  function missing(img) {
    var logo = img.closest(".logo");
    if (logo) { logo.innerHTML = '<span class="logo-txt">' + C.brand + "</span>"; return; }
    img.classList.add("is-missing");
    var row = img.closest(".lr");
    if (row && $$("img", row).every(function (i) { return i.classList.contains("is-missing"); })) row.closest("section").hidden = true;
  }
  function bindImages(root) { $$("img", root || document).forEach(function (img) {
    if (img.dataset.errorBound) return;
    img.dataset.errorBound = "true";
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) missing(img);
    else img.addEventListener("error", function () { missing(img); }, { once: true });
  }); }
  bindImages();

  /* Scroll reveal (staggered inside grids) and animated counters */
  function count(el) {
    var n = +el.dataset.n, suf = el.dataset.s || "+";
    if (reduce) { el.textContent = n + suf; return; }
    var t0 = performance.now(), D = 1600;
    (function tick(t) {
      var p = Math.min((t - t0) / D, 1);
      el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + (p < 1 ? "" : suf);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  $$(".grid,.pf").forEach(function (g) {
    $$(":scope > [data-r]", g).forEach(function (c, i) { c.style.transitionDelay = i * 90 + "ms"; });
  });
  var targets = $$("[data-r]"), io;
  if ("IntersectionObserver" in window) {
    $$("[data-n]").forEach(function (e) { e.textContent = "0"; });
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) {
        if (!x.isIntersecting) return;
        var el = x.target;
        el.classList.add("in");
        $$("[data-n]", el).forEach(count);
        if (el.style.transitionDelay) setTimeout(function () { el.style.transitionDelay = ""; }, 1200);
        io.unobserve(el);
      });
    }, { threshold: 0.12 });
    targets.forEach(function (e) { e.dataset.observed = "true"; io.observe(e); });
  } else {
    targets.forEach(function (e) { e.classList.add("in"); });
  }

  /* The hero orbit responds softly to a pointer without shifting its layout. */
  var orbit = $(".about-orbit");
  if (orbit && !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var orbitFrame = 0, orbitPoint = null;
    function paintOrbit() {
      orbitFrame = 0;
      if (!orbitPoint) return;
      var box = orbit.getBoundingClientRect();
      var dx = (orbitPoint.x - box.left) / box.width - .5;
      var dy = (orbitPoint.y - box.top) / box.height - .5;
      orbit.style.setProperty("--tilt-x", (-dy * 5).toFixed(2) + "deg");
      orbit.style.setProperty("--tilt-y", (dx * 5).toFixed(2) + "deg");
    }
    orbit.addEventListener("pointermove", function (e) {
      orbitPoint = { x: e.clientX, y: e.clientY };
      if (!orbitFrame) orbitFrame = requestAnimationFrame(paintOrbit);
    });
    orbit.addEventListener("pointerleave", function () {
      orbitPoint = null;
      orbit.style.setProperty("--tilt-x", "0deg");
      orbit.style.setProperty("--tilt-y", "0deg");
    });
  }

  /* Forms: contact, comment and newsletter share one handler */
  function say(form, msg, ok) {
    var s = $(".fs", form) || $(".fs", form.parentElement);
    if (!s) return;
    s.textContent = msg;
    s.className = "fs " + (ok ? "ok" : "err");
  }
  function bindForms(root) { $$("form[data-form]", root || document).forEach(function (form) {
    if (form.dataset.bound) return;
    form.dataset.bound = "true";
    var kind = form.dataset.form, btn = $('button[type="submit"]', form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var hp = $(".hp", form);
      if (hp && hp.value) return; /* bot trap */
      var d = {};
      new FormData(form).forEach(function (v, k) { if (k !== "website") d[k] = String(v).trim(); });
      if (kind === "newsletter") { d.subject = "Newsletter subscription"; d.message = "Please add " + d.email + " to the newsletter."; }
      if (kind === "comment") d.subject = "Blog comment: " + d.subject;
      var done = kind === "newsletter" ? "Thanks for subscribing!" : "Thank you! Your message has been sent. We will get back to you soon.";

      /* Same-origin CMS endpoint is authoritative when the site is served by server.js. */
      if (location.protocol !== "file:") {
        btn.disabled = true;
        fetch(kind === "newsletter" ? "/api/newsletter" : "/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) })
          .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || r.status); return j; }); })
          .then(function () { form.reset(); say(form, done, true); })
          .catch(function (error) { say(form, error.message || ("Sorry, something went wrong. Please email " + C.email + "."), false); })
          .then(function () { btn.disabled = false; });
        return;
      }

      if (C.formEndpoint) {
        btn.disabled = true;
        fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say(form, done, true); })
          .catch(function () { say(form, "Sorry, something went wrong. Please try again or email " + C.email + ".", false); })
          .then(function () { btn.disabled = false; });
      } else {
        var body = "Name: " + (d.name || "-") + "\nEmail: " + d.email + "\n\n" + d.message;
        location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(body);
        say(form, "Your email app should open with the message ready to send. If it does not, write to us at " + C.email + ".", true);
      }
    });
  }); }
  bindForms();

  /* CMS refreshes preserve source attributes and replace rendered roots asynchronously. */
  document.addEventListener("orvex:components-updated", function () {
    bindHeader();
    $$("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
    bindImages();
    if (io) $$("[data-r]").forEach(function (e) {
      if (e.dataset.observed || e.classList.contains("in")) return;
      e.dataset.observed = "true";
      io.observe(e);
    });
    bindForms();
  });

  /* Pre-fill the contact subject from ?plan= or ?service= (pricing and service cards) */
  var q = new URLSearchParams(location.search), want = q.get("plan") || q.get("service");
  var subj = $('form[data-form="contact"] [name="subject"]');
  if (want && subj && !subj.value) {
    subj.value = "Enquiry: " + want;
    if (q.get("plan")) $('form[data-form="contact"] [name="message"]').value = "I'm interested in the " + want + ".";
  }
})();
