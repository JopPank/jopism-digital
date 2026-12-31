# Jopism Digital Solutions

A standalone bilingual landing page for Jopism's digital services.

## Preview

Build the local Tailwind stylesheet with `npm ci` followed by `npm run build:css`,
then open `index.html` in a browser. The generated `assets/tailwind.css` contains
only the utilities used by the pages; the shared silver theme is in
`assets/silver-theme.css`.

French is the default (`index.html`); English is available at `en.html`.
A bilingual `404.html`, `robots.txt`, and `sitemap.xml` are also included.
The navigation links switch between the complete pages without JavaScript.
Keep both versions in sync when changing content. Primary contact buttons scroll
to `#contact`, with direct `mailto:info@jopism.com` links below the form and in
the footer.

The page introduces Jonathan and features digital services, three ways to get
help, project examples, and information about hosting costs and client ownership.

Portfolio entries should use confirmed project statuses. Add screenshots with
client permission and specific, verifiable outcomes as they become available;
keep the French and English versions in sync.

The contact form submits to Web3Forms using the public access key supplied for
this site and includes a hidden `botcheck` honeypot field. With JavaScript
enabled, it reports whether Web3Forms accepted the submission; without
JavaScript, the browser opens the Web3Forms response page. The access key
controls the recipient in Web3Forms. Test delivery to the intended inbox after
changing it; API acceptance alone does not confirm email delivery. The contact
field accepts an email address or phone number and is sent as a custom field, so
it is not automatically used as the email reply-to address.

## Analytics & Consent

Both pages use `assets/consent.js` to show an opt-in cookie/analytics consent
banner and only load Google Tag Manager (`GTM-5WD65HXV`, configured for GA4 web
stream `G-05E9RZG40V`) after the visitor accepts. Visitors can reopen their
choice anytime from the footer's cookie preferences button. Avoid adding a
second tag for the same stream, which could duplicate events. Use GA4 Realtime
to verify events after accepting consent.

## Hosting

The standalone site is maintained in
[`JopPank/jopism-digital`](https://github.com/JopPank/jopism-digital).
The included workflow builds Tailwind CSS, stages only the public site files
into `_site/`, and deploys to GitHub Pages from `main`. GitHub Pages uses the
GitHub Actions source and the custom domain `digital.jopism.com`. `CNAME` also
records the intended domain.

The GoDaddy DNS record is a CNAME with host `digital` and target
`joppank.github.io`. Keep the existing root-domain, `www`, and email records
unchanged. Check DNS and HTTPS status in the repository's **Settings → Pages**.
