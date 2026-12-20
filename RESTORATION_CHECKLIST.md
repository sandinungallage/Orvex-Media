# ORVEX website restoration checklist

## Missing content and elements found

- [x] `assets/img/logo.png` and `assets/img/home-office.png` had been deleted in commit `4800822` while the pages still referenced them.
- [x] The five portfolio images and six blog card images had been deleted in the same commit.
- [x] The database published only three of the six bundled blog posts.
- [x] Pricing CMS records had abbreviated feature lists (6/7/7 rows) compared with the original page (10/12/14 rows).
- [x] CMS refresh replaced rendered components after `main.js` initialized. Replacements lost the original marker attributes and could leave the refreshed menu, forms, image fallbacks, and scroll reveals without working handlers.
- [x] No missing page-level sections were found in the current HTML page sources. The project has seven public HTML pages: home, about, services, pricing, blog, blog article, and contact.

## Fixes applied

- [x] Restored the exact original logo, home image, blog images, and portfolio images from the parent of commit `4800822`.
- [x] Restored the three missing published blog records in SQLite and expanded the initial database seed to include all six posts.
- [x] Restored the original detailed pricing feature rows in SQLite and in the initial database seed.
- [x] Preserved component source attributes during CMS refresh and re-bound refreshed header, form, image, and reveal behaviors.
- [x] Kept public content fallback behavior for empty CMS arrays and kept the existing admin/CMS routes and data flow.
- [x] Added this checklist with audit findings and verification limits.

## Verification

- [x] `node --check` passed for `server.js`, `js/components.js`, and `js/main.js`.
- [x] `npm test` completed successfully; the repository currently contains zero automated tests.
- [x] `git diff --check` passed.
- [x] HTTP checks returned 200 for all seven HTML pages, `/api/public/content`, and restored logo, home, blog, and portfolio images.
- [x] Public CMS response contains 6 services, 3 pricing plans, 5 portfolio items, 5 testimonials, 6 published posts, and 0 CMS partner records (the site uses its bundled partner asset list when that collection is empty).

## Remaining verification

- [ ] Desktop and mobile visual inspection from top to bottom in a real browser, including menu interactions, scroll reveals, carousel, pricing toggle, and forms. This environment has no installed browser or browser automation tool.
- [ ] Browser Console and Network panel inspection. HTTP route and asset checks passed, but a browser-generated console/network trace could not be captured here.
- [ ] Confirm the actual rendering on the deployment host, where hosting path/base URL and any deployment-specific CSS or API configuration may differ from the local Express server.
