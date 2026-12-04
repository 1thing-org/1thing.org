// Sends every <form class="js-form"> to the form endpoint set in src/data/site.ts
// (e.g. Formspree) without leaving the page, and shows a thank-you message.
for (const form of document.querySelectorAll<HTMLFormElement>('form.js-form')) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector<HTMLElement>('.form-status');
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const say = (msg: string) => { if (status) status.textContent = msg; };

    if (form.getAttribute('action') === null) {
      say(`Sorry, this form isn't connected yet. Please email us at info@1thing.org.`);
      return;
    }

    const data = new FormData(form);
    data.append('form', form.dataset.formName ?? 'Form');
    if (button) button.disabled = true;
    say('Sending…');
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say(form.dataset.success ?? 'Thank you! We received your message.');
    } catch {
      say('Something went wrong. Please try again, or email us at info@1thing.org.');
    } finally {
      if (button) button.disabled = false;
    }
  });
}
