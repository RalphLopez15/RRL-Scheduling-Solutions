// Free-week sign-up: sends the form to Chimely's Google script, which emails the download link and key.
(() => {
  const SIGNUP_URL = 'https://script.google.com/macros/s/AKfycbwXu079pcyJP3z-tHd5TH6LzII5JlW_wjnw8pbvqCgQy_aTiP05RQ8NLY0oVLIZiLH6-w/exec';
  const DOWNLOAD_URL = 'https://github.com/RalphLopez15/RRL-Scheduling-Solutions/raw/main/setup/Chimely-Setup.exe';
  const form = document.getElementById('trialForm');
  const msg = document.getElementById('formMsg');
  if (!form) return;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    const f = Object.fromEntries(new FormData(form));
    if (!f.business.trim()) return fail('Please type your business name.', 'business');
    if (!f.name.trim()) return fail('Please type your name.', 'name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) return fail('Please check your email address.', 'email');
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      // text/plain keeps this a "simple" request, which Google's script accepts from any website
      const r = await fetch(SIGNUP_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'trial', ...f }) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || 'Something went wrong');
      form.innerHTML = `<div style="grid-column: span 2; text-align: center; padding: 12px 4px">
        <div style="font-size: 40px" aria-hidden="true">🔔</div>
        <h3 style="margin: 8px 0; font-family: 'Space Grotesk', sans-serif; font-size: 26px">Check your email</h3>
        <p style="margin: 0 0 18px; color: #475569; line-height: 1.6">We sent your download link and key to <b>${esc(f.email.trim())}</b>.${j.again ? ' (You signed up before, so it\'s the same key as last time.)' : ''} It can take a minute. Check your spam folder if you don't see it.</p>
        <a href="${DOWNLOAD_URL}" style="display: inline-block; background: #13254A; color: #fff; text-decoration: none; font-weight: 600; padding: 14px 22px; border-radius: 12px">Download Chimely for Windows</a>
      </div>`;
    } catch (err) {
      btn.disabled = false; btn.textContent = 'Start my free week';
      fail(navigator.onLine ? `We couldn't sign you up just now (${err.message}). Please try again in a minute.` : 'You seem to be offline. Check your internet and try again.');
    }
  });
  function fail(text, field) { msg.textContent = text; if (field) form.elements[field].focus(); }
})();
