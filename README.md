# ORVEX Media website

ORVEX Media public website with a same-origin Express and SQLite CMS. Public pages remain vanilla HTML/CSS/JavaScript and keep their existing layout.

## Run it
- Install Node.js 18+, run `npm install`, then configure `ORVEX_ADMIN_EMAIL` and `ORVEX_ADMIN_PASSWORD` (at least 12 characters) in the server environment.
- Run `npm start`; open the website at http://localhost:3000 and the CMS at http://localhost:3000/admin. The first startup creates the Super Admin account and SQLite database at `data/orvex.sqlite`.
- Back up the SQLite database regularly. Super Admins can download a database backup from `/api/admin/backup` after signing in.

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

## CMS

Through the backend, services, pricing, testimonials, blog cards, portfolio cards, homepage stats, contact forms and newsletter signups use persistent database records. Static-file previews keep their bundled fallback content. Contact forms and newsletter subscriptions are stored in SQLite. The CMS has a starter Super Admin login, role field, password change, enquiry management, CSV export and database backup. Use HTTPS, strong environment secrets and a reverse proxy in production.

## Forms
By default forms open the visitor's email app addressed to the address in `js/config.js`.
For in-page sending, set `formEndpoint` in `js/config.js` to a form service URL (e.g. Formspree).
A hidden honeypot field filters basic spam bots. Contact forms also pre-fill from `?plan=` / `?service=`.

## Notes
- Social icons appear in the footer only for profiles filled in under `social` in `js/config.js`.
- Add `sitemap.xml` and canonical URLs once the final domain is known.
