/* ORVEX Media - shared components.
   Pages mark where a component goes with <div data-component="name"></div>.
   Each renderer below returns one root element's HTML; optional init() wires its behaviour. */
(function () {
  "use strict";
  var C = window.ORVEX;
  var page = document.body.dataset.page || "";

  /* ---------- Data ---------- */
  var NAV = [
    ["home", "index.html", "Home"],
    ["about", "about.html", "About Us"],
    ["services", "service.html", "Services"],
    ["pricing", "pricing.html", "Our Pricing Plan"],
    ["blog", "blog.html", "Blog"],
    ["contact", "contact.html", "Contact Us"]
  ];

  var SERVICES = [
    ["paint-brush", "Graphic Design", "Distinctive visuals that make your brand instantly recognizable.", "#ff5a3c,#ff9d3c", "Build a consistent visual identity and create polished campaign assets that earn attention across print and digital channels.", ["Brand identity and visual guidelines", "Social and campaign graphics", "Marketing collateral and presentation design"], "A clear, cohesive look helps customers recognize your business and trust every interaction."],
    ["comments", "Social Media Management", "Strategic content and thoughtful community management.", "#c026d3,#ff5a3c", "We plan, create and manage platform-ready content around your audience, voice and business goals, then use performance insights to keep improving.", ["Channel strategy and content calendar", "Post design, copywriting and scheduling", "Community management and monthly reporting"], "Stay consistent, build stronger relationships and turn attention into meaningful enquiries."],
    ["desktop", "Website Design & Development", "Responsive websites designed to turn visits into action.", "#6d5dfc,#c026d3", "From structure and interface design to development and launch, we build fast, accessible websites that clearly communicate your value.", ["Site structure and user experience design", "Responsive website development", "On-page SEO and launch support"], "Give customers a better first impression and make it easier to discover, understand and choose your business."],
    ["video-camera", "Video Production", "Memorable video content made for modern audiences.", "#00b4d8,#6d5dfc", "We shape your story into engaging video, from concept and production through editing and delivery in the formats your channels need.", ["Creative concept and production planning", "Filming and professional editing", "Short-form and campaign-ready exports"], "Bring your message to life, hold attention and give your campaigns content people want to watch and share."],
    ["bullhorn", "Digital Marketing & Advertising", "Targeted campaigns that grow reach and generate leads.", "#ff5a3c,#c026d3", "We combine audience research, search visibility and paid campaigns to reach the right people and improve results against clear objectives.", ["Campaign strategy and audience targeting", "Paid advertising setup and optimization", "SEO improvements and performance reporting"], "Make your marketing spend more accountable while creating a reliable path from discovery to conversion."],
    ["camera", "Photography & Product Photography", "Professional imagery that makes your products shine.", "#1fa855,#00b4d8", "Create a strong library of brand and product photography with considered lighting, composition and edits tailored to your channels.", ["Product and brand photography", "Creative direction and shoot planning", "Edited, channel-ready image library"], "Show the quality of what you offer and give your website, store and social channels imagery that builds confidence."]
  ];

  var PLANS = [
    ["Basic Plan", 15000, "For small businesses starting their digital journey.",
      ["Social media setup and 12 posts a month", "Basic on-page SEO", "1 ad platform management", "Monthly performance report", "Email support"]],
    ["Advance Plan", 25000, "For growing brands that want steady leads and visibility.",
      ["Everything in Basic", "20 posts and 2 short videos a month", "Full SEO with keyword tracking", "2 ad platforms with A/B testing", "Fortnightly reports and strategy call", "Email and WhatsApp support"], true],
    ["Premium Plan", 35000, "For established brands that want a full marketing team.",
      ["Everything in Advance", "Brand identity refresh", "4 videos a month and content calendar", "Advanced analytics dashboard", "Conversion rate optimization", "Dedicated manager and priority support"]]
  ];

  var TESTIMONIALS = [
    { business: "Natural Prasanna Products", rating: 4, name: "Shantha Udugala", quote: "අපගේ නිෂ්පාදන වැඩි පිරිසක් අතරට ගෙන යාමට සහ ආයතනික සන්නාම ගොඩනැගීමට ORVEX කණ්ඩායම ලබාදුන් සහයෝගය ඉතා වටිනවා. නිර්මාණාත්මක රූප සහ විඩියෝ නිර්මාණය පිළිබඳව මෙන්ම සමාජ මාධ්‍ය කළමනාකරණය පිළිබඳව අපි ඉතා සතුටු වෙනවා.", lang: "si" },
    { business: "Mathematics Tutor (O/L)", rating: 5, name: "Teshan Padmasanka", quote: "ORVEX helped me establish a more professional online presence for my mathematics classes. Their creative designs and attention to detail made promoting my classes much easier." },
    { business: "Star Gate Events", rating: 3, name: "Kalana Sanka", quote: "Working with ORVEX has been a great experience. Their creative approach, commitment and understanding of event promotions bring fresh ideas and value to our projects." },
    { business: "Rusiri Pattern", rating: 5, name: "Nilmini Ukwatte", quote: "ORVEX brings creativity and professionalism together. Their attention to our requirements and dedication to delivering quality work make them a valuable digital partner." },
    { business: "Cherry Petals", rating: 5, name: "U.P. Udawaththa", quote: "ORVEX brought our online store to life with a beautifully designed e-commerce website. Customers can easily explore products and purchase directly through our website. We’re extremely happy with the result!" }
  ];

  var POSTS = [
    ["5 Social Media Trends to Watch in 2027", "December 15, 2026", "Marketing", "A quick look at the content formats and platform shifts that will shape how brands show up online next year."],
    ["Why Your Brand Identity Is More Than a Logo", "December 10, 2026", "Branding", "Colors, voice, visuals and consistency: what really makes a brand memorable and trusted."],
    ["How Short-Form Video Drives Real Business Results", "December 5, 2026", "Video", "Short videos are more than entertainment. Here is how to turn views into leads and sales."],
    ["Website Design Mistakes That Cost You Customers", "November 28, 2026", "Web Design", "Slow pages, unclear messaging and hidden contact details: the common problems that send visitors away."],
    ["A Simple Content Calendar to Keep Your Brand Consistent", "November 20, 2026", "Social Media", "Plan once, post with confidence. A straightforward way to stay consistent without burning out."],
    ["SEO Basics Every Small Business Should Know", "November 12, 2026", "SEO", "The simple, practical steps that help customers find your business when they search online."]
  ];

  var FILTERS = [["graphic-design", "Graphic Design"], ["social-media", "Social Media"], ["web-design", "Web Design"], ["video", "Video"], ["digital-marketing", "Digital Marketing"], ["photography", "Photography"]];
  var WORKS = [
    ["graphic-design", "Brand Identity & Visual System", "assets/img/portfolio/port bg.jpg"],
    ["graphic-design", "Campaign Creative Suite", "assets/img/portfolio/port bg.jpg"],
    ["graphic-design", "Packaging & Print Design", "assets/img/portfolio/port bg.jpg"],
    ["social-media", "Social Content Campaign", "assets/img/portfolio/11.jpg"],
    ["social-media", "Community Growth Campaign", "assets/img/portfolio/12.jpg"],
    ["social-media", "Product Launch Socials", "assets/img/portfolio/13.jpg"],
    ["web-design", "Responsive Business Website", "assets/img/portfolio/1.jpg"],
    ["web-design", "E-commerce Website Design", "assets/img/portfolio/3.jpg"],
    ["web-design", "Landing Page Experience", "assets/img/portfolio/5.jpg"],
    ["video", "Brand Story Film", "assets/img/portfolio/port bg.jpg"],
    ["video", "Product Video Campaign", "assets/img/portfolio/port bg.jpg"],
    ["video", "Short-form Video Series", "assets/img/portfolio/port bg.jpg"],
    ["digital-marketing", "Search & Lead Generation", "assets/img/portfolio/port bg.jpg"],
    ["digital-marketing", "Paid Media Campaign", "assets/img/portfolio/port bg.jpg"],
    ["digital-marketing", "Integrated Marketing Campaign", "assets/img/portfolio/port bg.jpg"],
    ["photography", "Product Photography Collection", "assets/img/portfolio/port bg.jpg"],
    ["photography", "Brand & Lifestyle Photography", "assets/img/portfolio/port bg.jpg"],
    ["photography", "Editorial Photography Series", "assets/img/portfolio/port bg.jpg"]
  ];

  var SOCIAL_ICONS = {
    facebook: '<i class="fa fa-facebook"></i>',
    instagram: '<i class="fa fa-instagram"></i>',
    linkedin: '<i class="fa fa-linkedin"></i>',
    tiktok: '<svg viewBox="0 0 448 512" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M448 209.9a210.1 210.1 0 0 1-122.8-39.3v178.8A162.6 162.6 0 1 1 185 188.3v89.9a74.6 74.6 0 1 0 52.2 71.2V0h88a121 121 0 0 0 1.9 22.2 122.2 122.2 0 0 0 53.9 80.2 121.4 121.4 0 0 0 67 20.1z"/></svg>'
  };

  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var logo = '<a class="logo" href="index.html" aria-label="' + C.brand + ' home"><img src="assets/img/logo.png" alt="' + C.brand + '"></a>';

  /* ---------- Renderers ---------- */
  var R = {};

  R.header = function () {
    var links = NAV.map(function (n) {
      return '<li><a href="' + n[1] + '"' + (n[0] === page ? ' class="on" aria-current="page"' : "") + ">" + n[2] + "</a></li>";
    }).join("");
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header id="hd"><div class="w nv">' + logo +
      '<ul id="mn">' + links + '<li class="nav-cta"><a href="contact.html">Let\u2019s Talk</a></li></ul>' +
      '<div class="nr"><a class="ph" href="tel:' + C.phone + '"><i class="fa fa-phone" aria-hidden="true"></i>' + C.phoneDisplay + "</a>" +
      '<a class="btn" href="contact.html">Let\u2019s Talk</a>' +
      '<button class="tg" id="tg" aria-label="Menu" aria-expanded="false" aria-controls="mn"><i class="fa fa-bars" aria-hidden="true"></i></button></div>' +
      "</div></header>";
  };

  R.footer = function () {
    var social = Object.keys(SOCIAL_ICONS).filter(function (k) { return C.social[k]; }).map(function (k) {
      return '<a href="' + esc(C.social[k]) + '" target="_blank" rel="noopener" aria-label="' + k.charAt(0).toUpperCase() + k.slice(1) + '">' + SOCIAL_ICONS[k] + "</a>";
    }).join("");
    var serviceSlugs = ["graphic-design", "social-media", "web-design", "video-production", "digital-marketing", "photography"];
    var svc = SERVICES.map(function (s, i) { return '<li><a href="service.html#' + serviceSlugs[i] + '">' + s[1] + "</a></li>"; }).join("");
    return '<footer><div class="w"><div class="fg">' +
      "<div>" + logo + "<p>" + C.tagline + (page === "about" ? "<br><br>We are a creative digital and marketing agency helping businesses build distinctive brands, create meaningful connections and grow in the digital world." : " " + C.brand + " is a digital media agency helping brands stand out online.") + "</p>" +
      (social ? '<div class="sc">' + social + "</div>" : "") + "</div>" +
      "<div><h4>Our Services</h4><ul>" + svc + "</ul></div>" +
      '<div><h4>Company</h4><ul><li><a href="about.html">About ORVEX</a></li><li><a href="index.html#portfolio">Our Work</a></li><li><a href="pricing.html#faq">FAQ</a></li><li><a href="blog.html">Blog</a></li><li><a href="contact.html">Contact Us</a></li></ul></div>' +
      '<div><h4>Get in Touch</h4><ul><li><i class="fa fa-phone" aria-hidden="true"></i> <a href="tel:' + C.phone + '">' + C.phoneDisplay + "</a></li>" +
      '<li><i class="fa fa-whatsapp" aria-hidden="true"></i> <a href="https://wa.me/' + C.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a></li>' +
      '<li><i class="fa fa-envelope" aria-hidden="true"></i> <a href="mailto:' + C.email + '">' + C.email + "</a></li></ul>" +
      '<form class="nl" data-form="newsletter"><input type="email" name="email" required placeholder="Email address" aria-label="Email address" autocomplete="email"><button class="btn" type="submit">Subscribe</button></form>' +
      '<p class="fs" role="status" aria-live="polite"></p></div>' +
      '</div><div class="cb"><span>&copy; <span data-year>2026</span> ' + C.brand + ". All Rights Reserved.</span></div></div></footer>";
  };

  R.cta = function (el) {
    var d = el.dataset;
    return '<section class="cta" data-r><h2>' + (d.title || "Let\u2019s Collaborate With Our Experts") + '</h2><p class="lead">Tell us about your goals and we\u2019ll show you how ' + C.brand + ' can reach them.</p>' +
      '<div class="bs"><a class="btn" href="contact.html">Request a Demo</a><a class="btn o" href="contact.html">Contact Us</a>' +
      '<a class="btn wa" href="https://wa.me/' + C.whatsapp + '" target="_blank" rel="noopener"><i class="fa fa-whatsapp" aria-hidden="true"></i> WhatsApp Us</a></div></section>';
  };

  R.services = function (el) {
    var enquire = el.dataset.link === "enquire";
    return '<div class="grid service-cards">' + SERVICES.map(function (s, i) {
      var href = enquire ? "contact.html?service=" + encodeURIComponent(s[1]) : "service.html#" + ["graphic-design", "social-media", "web-design", "video-production", "digital-marketing", "photography"][i];
      return '<article class="sv" data-r><div class="ic" style="background:linear-gradient(135deg,' + s[3] + ')"><i class="fa fa-' + s[0] + '" aria-hidden="true"></i></div>' +
        "<h3>" + s[1] + "</h3><p>" + s[2] + '</p><a class="more" href="' + href + '">' + (enquire ? "Enquire Now" : "More Details") + ' <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a></article>';
    }).join("") + "</div>";
  };

  R["service-details"] = function () {
    var slugs = ["graphic-design", "social-media", "web-design", "video-production", "digital-marketing", "photography"];
    return '<div class="service-details">' + SERVICES.map(function (s, i) {
      return '<article class="service-detail" id="' + slugs[i] + '" data-r><div class="service-detail-icon" style="background:linear-gradient(135deg,' + s[3] + ')"><i class="fa fa-' + s[0] + '" aria-hidden="true"></i></div><div class="service-detail-copy"><p class="eyebrow">ORVEX SERVICES · 0' + (i + 1) + '</p><h2>' + s[1] + '</h2><p class="lead">' + s[4] + '</p><div class="service-detail-lower"><div><h3>What we deliver</h3><ul>' + s[5].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="service-benefit"><h3>Why it matters</h3><p>' + s[6] + '</p><a class="btn o" href="contact.html?service=' + encodeURIComponent(s[1]) + '">Discuss this service <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a></div></div></div></article>';
    }).join('') + '</div>';
  };

  R.pricing = function () {
    return '<section class="sec" id="pricing"><div class="w ctr" data-r><h2>Choose the Best and Most Reliable Pricing Plan</h2>' +
      '<p class="lead">Simple monthly plans that scale with your business. Switch to yearly billing and save 30%.</p>' +
      '<div class="tgl"><span>Monthly</span><button class="sw" id="sw" aria-pressed="false" aria-label="Switch to yearly billing"></button><span>Yearly <span class="sv30">Save 30%</span></span></div>' +
      '<div class="pg" id="pg" aria-live="polite"></div></div></section>';
  };
  R.pricing.init = function (root) {
    var money = function (n) { return C.currency + n.toLocaleString("en-IN"); };
    var grid = root.querySelector("#pg"), sw = root.querySelector("#sw");
    function draw(yearly) {
      grid.innerHTML = PLANS.map(function (p) {
        var m = p[1], v = yearly ? Math.round(m * 12 * 0.7) : m;
        return '<div class="pc' + (p[4] ? " best" : "") + '">' + (p[4] ? '<span class="bd">Best Choice</span>' : "") +
          "<h3>" + p[0] + "</h3><p>" + p[2] + '</p><div class="pr">' + money(v) + " <small>/ " + (yearly ? "Yearly" : "Monthly") + "</small></div>" +
          '<div class="yn">' + (yearly ? money(Math.round(m * 0.7)) + " a month, 30% off" : "") + "</div>" +
          "<ul>" + p[3].map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +
          '<a class="btn' + (p[4] ? "" : " o") + '" href="contact.html?plan=' + encodeURIComponent(p[0]) + '">Choose ' + p[0].split(" ")[0] + "</a></div>";
      }).join("");
    }
    draw(false);
    sw.addEventListener("click", function () {
      var y = sw.getAttribute("aria-pressed") !== "true";
      sw.setAttribute("aria-pressed", y);
      draw(y);
    });
  };

  R.testimonials = function () {
    return '<section class="sec why"><div class="w ctr" data-r><h2>What Our Clients Say</h2>' +
      '<p class="testimonial-intro">Trusted by businesses and creatives to bring their ideas to life.</p>' +
      '<div class="car" tabindex="0" aria-label="Client testimonials">' + TESTIMONIALS.map(function (t) {
        var stars = "\u2605".repeat(t.rating) + "\u2606".repeat(5 - t.rating);
        return '<figure class="tc"><div class="tc-top"><span class="stars" role="img" aria-label="' + t.rating + ' out of 5 stars">' + stars + '</span></div><blockquote' + (t.lang ? ' lang="' + t.lang + '" class="si-quote"' : '') + '>“' + t.quote + '”</blockquote><figcaption><strong>' + t.name + '</strong><span class="tc-business">' + t.business + '</span></figcaption></figure>';
      }).join("") + "</div>" +
      '<div class="cn"><span class="cn-label">More client stories</span><button class="pv" aria-label="Previous testimonials"><i class="fa fa-angle-left" aria-hidden="true"></i></button><button class="nx" aria-label="Next testimonials"><i class="fa fa-angle-right" aria-hidden="true"></i></button></div></div></section>';
  };
  R.testimonials.init = function (root) {
    var car = root.querySelector(".car");
    var step = function (dir) {
      var tc = car.querySelector(".tc");
      car.scrollBy({ left: dir * (tc.offsetWidth + 22), behavior: "smooth" });
    };
    root.querySelector(".nx").addEventListener("click", function () { step(1); });
    root.querySelector(".pv").addEventListener("click", function () { step(-1); });
    car.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }
    });
  };

  R.partners = function () {
    return '<section class="sec lg" hidden><div class="w ctr" data-r><h2>Brands That Trust Us</h2><div class="lr" aria-label="Partner brands"></div></div></section>';
  };
  R.partners.init = function (root) {
    var section = root.closest("section"), row = root.querySelector(".lr");
    var managed = window.ORVEX_CONTENT && window.ORVEX_CONTENT.partners;
    if (managed && managed.length) {
      row.innerHTML = managed.filter(function (p) { return p.visible !== false && p.image; }).map(function (p) { return '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">'; }).join("");
      if (!row.children.length) section.hidden = true;
      return;
    }
    /* Static hosts commonly disable directory indexes, so use the bundled asset manifest. */
    var files = ["IMG_1648.PNG", "482202040_963537319253861_6918995000391014202_n.png", "Ordnance Rhythm Night 2026 - Title PNG.png", "star_gate_events_logo.png", "TCN.png", "IMG_8107.png"];
    if (!files.length) return;
    row.innerHTML = files.map(function (name) {
      var src = "assets/img/partner/" + encodeURIComponent(name).replace(/%2F/gi, "/");
      return '<img src="' + esc(src) + '" alt="Partner brand logo" loading="lazy">';
    }).join("");
    var originals = row.innerHTML;
    row.innerHTML = '<div class="lr-track"><div class="lr-group">' + originals + '</div><div class="lr-group" aria-hidden="true">' + originals + '</div></div>';
    section.hidden = false;
  };

  R.contact = function (el) {
    var d = el.dataset;
    return '<section class="sec' + (d.alt != null ? " why" : "") + '" id="contact"><div class="w ctr" data-r><h2>' + (d.title || "Get in Touch") + "</h2>" +
      '<p class="lead">Have a project in mind? Send us a message and we will get back to you with ideas, not a sales pitch.</p>' +
      '<form class="cf" data-form="contact">' +
      '<input type="text" name="name" placeholder="Your name" required aria-label="Your name" autocomplete="name">' +
      '<input type="email" name="email" placeholder="Your email" required aria-label="Your email" autocomplete="email">' +
      '<input class="fw" type="text" name="subject" placeholder="Subject (e.g. Website, Branding, Social Media)" required aria-label="Subject">' +
      '<textarea class="fw" rows="6" name="message" placeholder="Tell us about your project" required aria-label="Message"></textarea>' +
      '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn fw" type="submit">Send Message</button><p class="fs" role="status" aria-live="polite"></p></form>' +
      (d.chat != null ? '<p class="contact-note">Prefer chat? <a class="link" href="https://wa.me/' + C.whatsapp + '" target="_blank" rel="noopener">Message us on WhatsApp</a> or call <a class="link" href="tel:' + C.phone + '">' + C.phoneDisplay + "</a>.</p>" : "") +
      "</div></section>";
  };

  R["contact-cards"] = function () {
    var card = function (grad, icon, h, p, href, label, ext) {
      return '<article class="sv" data-r><div class="ic" style="background:linear-gradient(135deg,' + grad + ')"><i class="fa fa-' + icon + '" aria-hidden="true"></i></div><h3>' + h + "</h3><p>" + p + '</p><a class="more" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + label + "</a></article>";
    };
    return '<div class="grid contact-cards" style="margin-top:0">' +
      card("#ff5a3c,#ff9d3c", "phone", "Call Us", "Talk to our team about your project.", "tel:" + C.phone, C.phoneDisplay) +
      card("#1fa855,#00b4d8", "whatsapp", "WhatsApp", "Message us for a quick reply.", "https://wa.me/" + C.whatsapp, C.phoneDisplay, true) +
      card("#6d5dfc,#c026d3", "envelope", "Email Us", "Send us a message and we will reply soon.", "mailto:" + C.email, C.email) + "</div>";
  };

  R.blog = function (el) {
    var n = +el.dataset.limit || POSTS.length;
    return '<div class="grid bl">' + POSTS.slice(0, n).map(function (b, i) {
      var key=b[5]||b[6]||String(b[0]||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
      return '<article class="sv" data-r><img src="' + esc(b[4] || ('assets/img/blog/' + (i + 1) + '.jpg')) + '" alt="" loading="lazy" width="640" height="400"><div class="bb"><div class="m">' + esc(b[1]) + " | " + esc(b[2]) + '</div>' +
        '<h3><a href="blog_single.html?slug=' + encodeURIComponent(key) + '">' + esc(b[0]) + "</a></h3><p>" + esc(b[3]) + '</p><a class="more" href="blog_single.html?slug=' + encodeURIComponent(key) + '">Read More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a></div></article>';
    }).join("") + "</div>";
  };

  R.portfolio = function () {
    return '<div class="pfw"><div class="fl" role="group" aria-label="Filter projects">' + FILTERS.map(function (f, i) {
      return '<button type="button" class="' + (i ? "" : "on") + '" data-f="' + f[0] + '">' + f[1] + "</button>";
    }).join("") + '</div><div class="pf">' + WORKS.map(function (w, i) {
      return '<div class="pi" data-t="' + esc(w[0]) + '"><img src="' + esc(w[2] || ('assets/img/portfolio/' + (i % 5 + 1) + '.jpg')) + '" alt="' + C.brand + " " + esc(w[1]) + '" loading="lazy" width="640" height="480"><button type="button" aria-label="View project ' + (i + 1) + '">View Project</button></div>';
    }).join("") + '</div><div class="lb" role="dialog" aria-modal="true" aria-label="Project preview"><button type="button" aria-label="Close preview">&times;</button><img alt=""></div></div>';
  };
  R.portfolio.init = function (root) {
    var fl = root.querySelector(".fl"), items = root.querySelectorAll(".pi");
    var activeFilter = fl.querySelector("button.on") || fl.querySelector("button");
    if (activeFilter) {
      [].forEach.call(items, function (p) {
        p.classList.toggle("hide", p.dataset.t !== activeFilter.dataset.f);
      });
    }
    fl.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      [].forEach.call(fl.children, function (x) { x.classList.toggle("on", x === b); });
      [].forEach.call(items, function (p) {
        p.classList.toggle("hide", p.dataset.t !== b.dataset.f);
      });
    });
    var lb = root.querySelector(".lb"), big = lb.querySelector("img"), last;
    var close = function () { lb.classList.remove("open"); if (last) last.focus(); };
    root.querySelector(".pf").addEventListener("click", function (e) {
      var b = e.target.closest(".pi button");
      if (!b) return;
      var img = b.parentNode.querySelector("img");
      if (img.classList.contains("is-missing")) return;
      last = b; big.src = img.currentSrc || img.src; big.alt = img.alt;
      lb.classList.add("open"); lb.querySelector("button").focus();
    });
    lb.addEventListener("click", function (e) { if (e.target !== big) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("open")) close(); });
  };

  /* ---------- Mount ---------- */
  var mounted = {};
  function mount() { document.querySelectorAll("[data-component]").forEach(function (el) {
    var name = el.dataset.component, fn = R[name];
    if (!fn) return;
    var source = el.cloneNode(false);
    el.insertAdjacentHTML("afterend", fn(el));
    var root = el.nextElementSibling;
    el.remove();
    (mounted[name] || (mounted[name] = [])).push({root:root, source:source});
    if (fn.init) fn.init(root);
  }); }
  function refresh(name) {
    (mounted[name] || []).forEach(function (record) {
      var oldRoot = record.root;
      if (!oldRoot.parentNode) return;
      var holder = document.createElement("div");
      holder.innerHTML = R[name](record.source);
      var nextRoot = holder.firstElementChild;
      oldRoot.parentNode.replaceChild(nextRoot, oldRoot);
      record.root = nextRoot;
      if (R[name].init) R[name].init(nextRoot);
    });
  }
  /* Render bundled content before the CMS request so shared behaviour can bind reliably. */
  mount();
  /* When served by the CMS backend, database records override the bundled fallback content. */
  fetch("/api/public/content", {credentials:"same-origin"}).then(function(r){if(!r.ok)throw new Error("API unavailable");return r.json();}).then(function(d){
    var changed = [];
    var services=(d.services||[]).filter(function(x){return x.visible!==false;}).map(function(x){return [x.icon||"circle",x.name,x.summary,x.gradient||"#ff5a3c,#c026d3",x.description||x.summary,x.deliverables||[],x.benefit||""];});
    var testimonials=(d.testimonials||[]).filter(function(x){return x.visible!==false;}).map(function(x){return {name:x.name,business:x.company,quote:x.review,rating:x.rating||5,lang:x.language};});
    var posts=(d.posts||[]).filter(function(x){return x.status==="published";}).map(function(x){return [x.title,x.date||x.created_at||"",x.category||"",x.excerpt,x.featured_image,x.slug,x.id];});
    var works=(d.portfolio||[]).filter(function(x){return x.visible!==false;}).map(function(x){return [x.category||"",x.title,x.image,x.url,x.featured];});
    if(services.length){SERVICES=services;changed.push("services","service-details","footer");}
    if(testimonials.length){TESTIMONIALS=testimonials;changed.push("testimonials");}
    if(posts.length){POSTS=posts;changed.push("blog");}
    window.ORVEX_CONTENT=d;
    var home=d.content&&d.content.find(function(x){return x.key==="homepage";});
    if(home){var aboutTitle=document.querySelector(".wg h2");if(aboutTitle&&home.about_title)aboutTitle.textContent=home.about_title;var aboutText=document.querySelector(".wg .lead");if(aboutText&&home.about_text)aboutText.textContent=home.about_text;var stats=document.querySelectorAll(".st>div");(home.stats||[]).forEach(function(s,i){if(stats[i]){var n=stats[i].querySelector("b"),l=stats[i].querySelector("span");if(n)n.textContent=String(s.value)+(s.suffix||"+");if(l)l.textContent=s.label;}});}
    var setting=d.settings&&d.settings[0];if(setting){C.brand=setting.brand||C.brand;C.tagline=setting.tagline||C.tagline;C.phone=setting.phone||C.phone;C.phoneDisplay=setting.phoneDisplay||C.phoneDisplay;C.whatsapp=setting.whatsapp||C.whatsapp;C.email=setting.email||C.email;C.social=setting.social||C.social;changed.push("header","footer","contact","contact-cards","cta");}
    changed.filter(function(name,index,all){return all.indexOf(name)===index;}).forEach(refresh);
    if (changed.length) document.dispatchEvent(new CustomEvent("orvex:components-updated"));
  }).catch(function(){});
})();
