(() => {
    const STORAGE_KEY = 'jopism_analytics_consent';
    const GTM_ID = 'GTM-5WD65HXV';

    const banner = document.querySelector('#consent-banner');
    const acceptBtn = document.querySelector('#consent-accept');
    const declineBtn = document.querySelector('#consent-decline');
    const prefsBtn = document.querySelector('#consent-preferences');

    const readConsent = () => {
        try {
            return window.localStorage.getItem(STORAGE_KEY);
        } catch {
            return null;
        }
    };

    const writeConsent = (value) => {
        try {
            window.localStorage.setItem(STORAGE_KEY, value);
        } catch {
            // Storage may be unavailable in strict private browsing modes.
        }
    };

    const loadGtm = () => {
        if (window.__jopismGtmLoaded) {
            return;
        }
        window.__jopismGtmLoaded = true;
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
        document.head.appendChild(script);
    };

    const current = readConsent();
    if (current === 'granted') {
        loadGtm();
    } else if (current !== 'denied' && banner) {
        banner.hidden = false;
    }

    if (acceptBtn && banner) {
        acceptBtn.addEventListener('click', () => {
            writeConsent('granted');
            banner.hidden = true;
            loadGtm();
        });
    }

    if (declineBtn && banner) {
        declineBtn.addEventListener('click', () => {
            const wasGranted = readConsent() === 'granted';
            writeConsent('denied');
            banner.hidden = true;
            if (wasGranted) {
                window.location.reload();
            }
        });
    }

    if (prefsBtn && banner) {
        prefsBtn.addEventListener('click', () => {
            banner.hidden = false;
            if (acceptBtn) {
                acceptBtn.focus();
            }
        });
    }
})();
