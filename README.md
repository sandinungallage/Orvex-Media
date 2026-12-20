# ORVEX Media website

Static website (HTML, CSS, vanilla JavaScript). No build step and no frameworks.

## Run it
- **Quickest:** open `index.html` in a browser.
- **Local server (recommended):** `npm start` (serves on http://localhost:3000), or `python3 -m http.server 8000`.
- **Deploy:** upload the folder as-is to any static host (Netlify, Vercel, GitHub Pages, cPanel, ...).

## Structure
```
index.html  about.html  service.html  pricing.html
blog.html   blog_single.html   contact.html
css/style.css          one stylesheet for all pages
js/config.js           phone, email, WhatsApp, social links, form delivery (EDIT THIS)
js/components.js       shared components: header, footer, CTA, services, pricing,
                       testimonials, partners, contact form, blog cards, portfolio + lightbox
js/main.js             menu, scroll reveal, counters, back-to-top, forms, image fallbacks
assets/fonts/          self-hosted Sora and DM Sans (woff2)
assets/vendor/         Font Awesome 4.7 (icons)
assets/img/            logo.png, home-office.png, bg/, portfolio/, blog/, partner/
robots.txt  package.json
```
Pages place a shared component with `<div data-component="name"></div>`. Change a component once in
`components.js` and every page updates. Content such as plans, services, testimonials, blog posts and
portfolio items lives in the data arrays at the top of that file.

## Images you must add
Place your original files at these paths (the pages already reference them):
`assets/img/logo.png`, `home-office.png`, `bg/home-bg.jpg`, `portfolio/1-5.jpg`, `blog/1-6.jpg`, `partner/1-6.png`.
Until then the logo shows as a text wordmark and missing images are hidden gracefully.

The “Brands That Trust Us” section reads image filenames from the `assets/img/partner/`
directory listing, so newly added JPG, PNG, GIF, WebP, AVIF or SVG files appear automatically
when the host serves directory indexes. If your static host disables directory listings, it
must be configured to expose that folder listing for automatic discovery to work.

## Forms
By default forms open the visitor's email app addressed to the address in `js/config.js`.
For in-page sending, set `formEndpoint` in `js/config.js` to a form service URL (e.g. Formspree).
A hidden honeypot field filters basic spam bots. Contact forms also pre-fill from `?plan=` / `?service=`.

## Notes
- Social icons appear in the footer only for profiles filled in under `social` in `js/config.js`.
- Add `sitemap.xml` and canonical URLs once the final domain is known.
