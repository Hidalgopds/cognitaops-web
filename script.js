function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = "Message sent — we'll be in touch within 24 hours.";
  btn.style.background = '#1B3A2A';
  btn.disabled = true;
}
