// Small, dependency-free behaviours: mobile menu, demo forms, donate widget.
// Nothing here sends data anywhere — this is a demo site.

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/* ---------- mobile menu ---------- */
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('site-nav');
if (menuBtn && nav) {
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menuBtn.focus();
    }
  });
}

/* ---------- demo forms: validate on the client, never submit ---------- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(control) {
  const value = control.value.trim();
  if (control.required && control.type === 'checkbox' && !control.checked) return control.dataset.msg || 'Please tick this box.';
  if (control.required && !value) return control.dataset.msg || 'This field is required.';
  if (control.type === 'email' && value && !EMAIL.test(value)) return 'Enter an email address like name@example.com.';
  if (control.minLength > 0 && value && value.length < control.minLength) return `Please write at least ${control.minLength} characters.`;
  return '';
}

function showError(control, message) {
  const field = control.closest('.field');
  if (!field) return;
  const error = field.querySelector('.error');
  field.classList.toggle('invalid', Boolean(message));
  if (message) control.setAttribute('aria-invalid', 'true');
  else control.removeAttribute('aria-invalid');
  if (error) error.textContent = message;
}

document.querySelectorAll('form[data-demo-form]').forEach((form) => {
  const status = form.querySelector('.status');
  const controls = [...form.querySelectorAll('input, select, textarea')];

  controls.forEach((control) => {
    control.addEventListener('blur', () => { if (control.closest('.field.invalid')) showError(control, validate(control)); });
    control.addEventListener('input', () => { if (control.closest('.field.invalid')) showError(control, validate(control)); });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // demo: no request is ever made
    let firstInvalid = null;
    controls.forEach((control) => {
      const message = validate(control);
      showError(control, message);
      if (message && !firstInvalid) firstInvalid = control;
    });
    if (firstInvalid) {
      status?.classList.remove('show');
      firstInvalid.focus();
      return;
    }
    form.reset();
    if (status) {
      status.classList.add('show');
      status.focus();
    }
  });
});

/* ---------- donate widget ---------- */
const donate = document.querySelector('[data-donate]');
if (donate) {
  const gifts = JSON.parse(donate.dataset.gifts);
  const custom = donate.querySelector('#custom-amount');
  const customField = custom.closest('.field');
  const amountOut = donate.querySelector('[data-out="amount"]');
  const providesOut = donate.querySelector('[data-out="provides"]');
  const lights = [...donate.querySelectorAll('.lights svg')];
  const button = donate.querySelector('[data-donate-btn]');
  const dialog = document.getElementById('donate-dialog');
  const summary = dialog.querySelector('.summary');

  const state = () => {
    const picked = donate.querySelector('input[name="amount"]:checked').value;
    const monthly = donate.querySelector('input[name="frequency"]:checked').value === 'monthly';
    const amount = picked === 'custom' ? Math.floor(Number(custom.value)) : Number(picked);
    return { picked, monthly, amount, valid: Number.isFinite(amount) && amount >= 1 && amount <= 100000 };
  };

  const describe = (amount) => {
    const exact = gifts.find((g) => g.amount === amount);
    if (exact) return exact.provides;
    const boxes = Math.max(1, Math.round(amount / 25));
    return `about ${boxes} grocery ${boxes === 1 ? 'box' : 'boxes'} for families on the east side`;
  };

  const render = () => {
    const s = state();
    customField.hidden = s.picked !== 'custom';
    const per = s.monthly ? ' a month' : '';
    if (s.valid) {
      amountOut.textContent = money.format(s.amount) + per;
      providesOut.textContent = `Your gift provides ${describe(s.amount)}${s.monthly ? ', every month' : ''}.`;
      button.textContent = `Donate ${money.format(s.amount)}${s.monthly ? ' monthly' : ''}`;
    } else {
      amountOut.textContent = '$—';
      providesOut.textContent = 'Enter an amount to see what it provides.';
      button.textContent = 'Donate';
    }
    const lit = s.valid ? Math.min(lights.length, Math.max(1, Math.round(s.amount / 25))) : 0;
    lights.forEach((el, i) => el.classList.toggle('on', i < lit));
  };

  donate.addEventListener('change', (e) => {
    if (e.target.name === 'amount' && e.target.value === 'custom') { customField.hidden = false; custom.focus(); }
    render();
  });
  custom.addEventListener('input', () => { showError(custom, ''); render(); });

  button.addEventListener('click', () => {
    const s = state();
    if (!s.valid) {
      showError(custom, 'Enter a whole dollar amount of $1 or more.');
      customField.hidden = false;
      custom.focus();
      return;
    }
    summary.textContent = `You chose ${money.format(s.amount)}${s.monthly ? ', monthly' : ', one time'}. No payment was taken.`;
    dialog.showModal(); // native <dialog>: Esc closes it and focus returns to this button
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  render();
}
