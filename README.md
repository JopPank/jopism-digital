# Jopism Digital Solutions

A standalone bilingual landing page for Jopism's digital services.

## Preview

Open `index.html` in a browser. Tailwind CSS is loaded from its CDN; there is
no build step.

French is the default (`index.html`); English is available at `en.html`.
The navigation links switch between the complete pages without JavaScript.
Keep both versions in sync when changing content. All contact buttons in each
language open `mailto:jop@jopism.com`.

The merged page keeps the original navigation, projects, about, pricing, and
results sections. It adds fast bilingual websites, digital housekeeping,
local marketing, administrative workflows, practical automations, $0/month
static hosting, and clear guardrails around bookkeeping, retainers, and
platform ownership.

## Analytics

Both pages load Google Tag Manager container `GTM-5WD65HXV`. To collect
Google Analytics data, configure and publish a Google tag with the GA4 web
stream's `G-...` measurement ID in that container, triggered on all pages.
Use Tag Manager Preview and GA4 Realtime to verify events. Review applicable
privacy and consent requirements before enabling analytics; this site does not
currently provide a consent banner.

## Hosting

The standalone site is maintained in
[`JopPank/jopism-digital`](https://github.com/JopPank/jopism-digital).
The included workflow deploys the repository root from `main`. GitHub Pages
uses the GitHub Actions source and the custom domain `digital.jopism.com`.
`CNAME` also records the intended domain.

The GoDaddy DNS record is a CNAME with host `digital` and target
`joppank.github.io`. Keep the existing root-domain, `www`, and email records
unchanged. Check DNS and HTTPS status in the repository's **Settings → Pages**.
