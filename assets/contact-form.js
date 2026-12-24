const contactForm = document.querySelector('#jopism-intake-form');
const contactStatus = document.querySelector('#contact-status');
const submitButton = contactForm.querySelector('button[type="submit"]');
const contactConfirmation = document.querySelector('#contact-confirmation');
const confirmationHeading = document.querySelector('#contact-confirmation-heading');
const contactAgain = document.querySelector('#contact-again');

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const buttonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = contactForm.dataset.sending;
    contactStatus.textContent = '';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
        });
        const result = await response.json();

        if (!response.ok || result.success !== true) {
            throw new Error(`Web3Forms rejected the submission (HTTP ${response.status}).`);
        }

        contactForm.hidden = true;
        contactConfirmation.hidden = false;
        confirmationHeading.focus();
    } catch (error) {
        console.error('Contact form submission failed:', error);
        contactStatus.textContent = contactForm.dataset.error;
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = buttonText;
    }
});

contactAgain.addEventListener('click', () => {
    contactForm.reset();
    contactStatus.textContent = '';
    contactConfirmation.hidden = true;
    contactForm.hidden = false;
    contactForm.querySelector('#contact-name').focus();
});
