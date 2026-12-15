// Submits the contact form in place and toggles the confirmation view
const form = document.getElementById('contact-form');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button');
  const error = document.getElementById('form-error');
  const data = new FormData(form);
  button.disabled = true;
  error.textContent = '';
  try {
    const response = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(response.status);
    form.hidden = true;
    const done = document.getElementById('confirmation');
    done.hidden = false;
    done.focus();
  } catch {
    error.textContent = 'Your message didn’t send. Please try again.';
    button.disabled = false;
  }
});
document.getElementById('send-another').addEventListener('click', () => {
  form.reset();
  form.querySelector('button').disabled = false;
  document.getElementById('confirmation').hidden = true;
  form.hidden = false;
  form.elements.namedItem('name').focus();
});
