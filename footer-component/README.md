# Monoline Footer

A responsive, configurable vanilla JavaScript footer based on the footer used across the Monoline HTML pages. It keeps the original four-column layout, typography, link treatment, social buttons, newsletter form, background image, and mobile spacing while removing the site's company names, links, and contact content.

## Installation

### npm

After publishing the package, install it with:

```sh
npm install monoline-footer
```

### Direct download

Copy `src/index.js`, `src/footer.css`, and the optional background in `assets/footer.png` into your project.

## Usage

Import the stylesheet and renderer in your app. Provide an element to mount the footer into:

```js
import { createFooter } from 'monoline-footer';
import 'monoline-footer/styles.css';

createFooter('#site-footer', {
  logo: '/images/logo.svg',
  logoAlt: 'Acme',
  description: 'A short description of your organization.',
  contactDetails: {
    email: 'hello@acme.example',
    phone: '+1 555 0100',
    address: '123 Main Street'
  },
  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com/acme', iconClass: 'fa fa-instagram' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/acme', text: 'in' }
  ],
  linkGroups: [
    { title: 'Company', links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' }
    ] }
  ],
  newsletter: {
    title: 'Subscribe for updates',
    action: 'https://example.com/subscribe',
    method: 'post',
    fieldName: 'email',
    placeholder: 'Email address',
    buttonLabel: 'Subscribe'
  },
  copyright: `© ${new Date().getFullYear()} Acme. All rights reserved.`,
  backgroundImage: '/path/to/footer.png'
});
```

```html
<div id="site-footer"></div>
```

For plain HTML, load the stylesheet and module directly:

```html
<link rel="stylesheet" href="./node_modules/monoline-footer/src/footer.css">
<div id="site-footer"></div>
<script type="module">
  import { createFooter } from './node_modules/monoline-footer/src/index.js';
  createFooter('#site-footer', { copyright: '© 2026 Acme.' });
</script>
```

The newsletter markup is only a form. Connect `action` to your own newsletter provider or server endpoint; no mailing service is bundled. Social `iconClass` expects the icon font CSS you choose to load. If you do not use an icon font, provide `text` for a compact text icon.

## Configuration

All options are optional. Omitted sections do not render.

| Option | Shape | Purpose |
| --- | --- | --- |
| `logo`, `logoAlt` | string | Logo URL and accessible alternative text |
| `description` | string | Brand description below the logo |
| `contactDetails` | `{ email?, phone?, address? }` | Optional email, phone, and postal address |
| `socialLinks` | `{ label, href, iconClass?, text? }[]` | Social profiles |
| `linkGroups` | `{ title, links: { label, href }[] }[]` | Navigation columns |
| `newsletter` | `{ title, action, method?, fieldName?, placeholder?, buttonLabel? }` | Optional signup form |
| `copyright` | string | Copyright line |
| `attribution` | string | Optional trusted HTML line, for example linked credits; only use HTML you control |
| `backgroundImage` | string | Background image URL; defaults to no image |
| `colors` | `{ text?, muted?, accent? }` | CSS colors, defaulting to the original white, blue-gray, and black |

The background artwork is included at `assets/footer.png`. Pass its public URL as `backgroundImage` to use it; this keeps asset hosting under the consuming project's control.

## Framework and browser compatibility

The renderer is framework-neutral ES modules and has no runtime dependencies. It does not require Bootstrap or jQuery. Load `footer.css` once. The layout adapts at 768px and 480px. The `target` argument can be either a DOM element or a selector string.

## Public distribution

The `package.json` is configured for npm packaging. From this directory, review the package contents with `npm pack --dry-run`, then publish using your npm account when ready. To use GitHub, place this folder in a public repository (or promote it to a repository root), add the repository URL to `package.json`, and push the source. Package publication and repository creation require the maintainer's own GitHub/npm credentials.

This component was extracted from a third-party template. The source project identifies its design/code as © Bestwpware and lists an MIT license, with ThemeWagon distribution attribution. Retain applicable notices and verify the upstream license covers redistribution of the artwork before publishing it. The footer background artwork is included; replace it with your own image or omit `backgroundImage` if your distribution rights do not cover it.
