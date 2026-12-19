/**
 * Render the Monoline footer into an element. The consumer loads footer.css
 * separately so styles can be included by bundlers or linked in plain HTML.
 */
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const renderLinks = (groups = []) => groups.map(({ title, links = [] }) => `
  <section class="ml-footer__column ml-footer__links">
    <h2>${escapeHtml(title)}</h2>
    <ul>${links.map(({ label, href }) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join('')}</ul>
  </section>`).join('');

const renderSocial = (links = []) => links.length ? `
  <nav class="ml-footer__social" aria-label="Social media">
    <ul>${links.map(({ label, href, iconClass, text }) => `
      <li><a href="${escapeHtml(href)}" aria-label="${escapeHtml(label)}" target="_blank" rel="noopener noreferrer">
        ${iconClass ? `<i class="${escapeHtml(iconClass)}" aria-hidden="true"></i>` : `<span aria-hidden="true">${escapeHtml(text || label.slice(0, 1))}</span>`}
      </a></li>`).join('')}
    </ul>
  </nav>` : '';

const renderContacts = (contacts = {}) => {
  const items = [
    contacts.email && `<li><a href="mailto:${escapeHtml(contacts.email)}">${escapeHtml(contacts.email)}</a></li>`,
    contacts.phone && `<li><a href="tel:${escapeHtml(contacts.phone)}">${escapeHtml(contacts.phone)}</a></li>`,
    contacts.address && `<li>${escapeHtml(contacts.address)}</li>`
  ].filter(Boolean);
  return items.length ? `<address class="ml-footer__contact"><ul>${items.join('')}</ul></address>` : '';
};

/**
 * @param {Element|string} target Element or selector to mount into.
 * @param {object} options Footer content and appearance options.
 * @returns {HTMLElement} The rendered footer element.
 */
export function createFooter(target, options = {}) {
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  if (!host) throw new Error('Footer target was not found.');
  const {
    logo = '', logoAlt = '', description = '', socialLinks = [], contactDetails = {}, linkGroups = [],
    newsletter = null, copyright = '', attribution = '', backgroundImage = '',
    colors = {}
  } = options;
  const footer = document.createElement('footer');
  footer.className = 'ml-footer';
  footer.style.setProperty('--ml-footer-text', colors.text || '#fff');
  footer.style.setProperty('--ml-footer-muted', colors.muted || '#a9b4c7');
  footer.style.setProperty('--ml-footer-accent', colors.accent || '#000');
  if (backgroundImage) footer.style.setProperty('--ml-footer-background', `url("${String(backgroundImage).replace(/["\\\n\r]/g, '')}")`);

  footer.innerHTML = `
    <div class="ml-footer__container">
      <div class="ml-footer__grid">
        <section class="ml-footer__column ml-footer__brand">
          ${logo ? `<img src="${escapeHtml(logo)}" alt="${escapeHtml(logoAlt)}">` : ''}
          ${description ? `<p>${escapeHtml(description)}</p>` : ''}
          ${renderContacts(contactDetails)}
          ${renderSocial(socialLinks)}
        </section>
        ${renderLinks(linkGroups)}
        ${newsletter ? `<section class="ml-footer__column ml-footer__newsletter">
          <h2>${escapeHtml(newsletter.title || '')}</h2>
          <form action="${escapeHtml(newsletter.action || '')}" method="${escapeHtml(newsletter.method || 'post')}">
            <div class="ml-footer__form-row">
              <input type="email" name="${escapeHtml(newsletter.fieldName || 'email')}" placeholder="${escapeHtml(newsletter.placeholder || 'Email Address')}" aria-label="${escapeHtml(newsletter.placeholder || 'Email Address')}" required>
              <button type="submit">${escapeHtml(newsletter.buttonLabel || 'Subscribe')}</button>
            </div>
          </form>
        </section>` : ''}
      </div>
      ${(copyright || attribution) ? `<div class="ml-footer__copyright">
        ${copyright ? `<p>${escapeHtml(copyright)}</p>` : ''}
        ${attribution ? `<p>${attribution}</p>` : ''}
      </div>` : ''}
    </div>`;
  host.replaceChildren(footer);
  return footer;
}
