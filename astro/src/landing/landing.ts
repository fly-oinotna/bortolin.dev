// Behaviour shared by the landing pages:
//  1. campaign source: gclid / gbraid / wbraid / utm_* from the address are kept for the visit (sessionStorage)
//     and sent with the form (hidden "source" field → saved with the enquiry, visible in the panel → Richieste);
//  2. conversions for Google Tag Manager (dataLayer): bd_click_phone, bd_click_whatsapp, bd_lead_form;
//  3. the form is sent without leaving the page (without JavaScript it still works: /api/contact redirects back).
declare global { interface Window { dataLayer: unknown[] } }

const KEY = 'bd-landing-source';
const PARAMS = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const landing = document.body.dataset.landing ?? '';

function source(): Record<string, string> {
  const q = new URLSearchParams(location.search);
  const fresh = Object.fromEntries(PARAMS.filter((p) => q.get(p)).map((p) => [p, q.get(p)!.slice(0, 200)]));
  try {
    if (Object.keys(fresh).length) sessionStorage.setItem(KEY, JSON.stringify(fresh));
    return Object.keys(fresh).length ? fresh : JSON.parse(sessionStorage.getItem(KEY) || '{}');
  } catch { return fresh; }
}

const push = (event: string) => { (window.dataLayer = window.dataLayer || []).push({ event, landing }); };

// 2. clicks on phone and WhatsApp (sticky bar, hero, contact block)
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('[data-bd-conv]');
  if (a) push(a.dataset.bdConv === 'phone' ? 'bd_click_phone' : 'bd_click_whatsapp');
});

// 1 + 3. form
document.querySelectorAll<HTMLElement>('[data-bd-lform]').forEach((box) => {
  const form = box.querySelector('form')!;
  const done = box.querySelector<HTMLElement>('[data-bd-done]')!;
  const err = box.querySelector<HTMLElement>('[data-bd-error]')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const label = btn.querySelector<HTMLElement>('[data-bd-label]')!;
  const idle = label.textContent;
  const src = form.querySelector<HTMLInputElement>('input[name=source]');
  if (src) {
    const s = source();
    src.value = Object.keys(s).length ? Object.entries(s).map(([k, v]) => `${k}=${v}`).join(' · ') : '';
  }
  const showDone = () => { form.hidden = true; done.hidden = false; done.focus(); };
  const showError = () => { err.textContent = form.dataset.error ?? ''; err.hidden = false; };
  const q = new URLSearchParams(location.search);
  if (q.has('inviato')) showDone(); else if (q.has('errore')) showError();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    btn.disabled = true;
    label.textContent = form.dataset.sending ?? idle;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form) as any), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      push('bd_lead_form');
      showDone();
    } catch {
      showError();
    } finally {
      btn.disabled = false;
      label.textContent = idle;
    }
  });
});

export {};
