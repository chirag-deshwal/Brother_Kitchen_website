const faqButtons = document.querySelectorAll('.faq-item');
faqButtons.forEach(button => {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    faqButtons.forEach(item => item.setAttribute('aria-expanded', 'false'));
    if (!expanded) {
      button.setAttribute('aria-expanded', 'true');
    }
  });
});
