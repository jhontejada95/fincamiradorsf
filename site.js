(() => {
  const whatsappIcon = `<svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.53 0 .2 5.33.2 11.88c0 2.1.55 4.15 1.6 5.96L.1 24l6.3-1.65a11.87 11.87 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.18-1.24-6.16-3.45-8.44ZM12.09 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.23-.38a9.87 9.87 0 1 1 8.38 4.64Zm5.42-7.4c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.04-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.63-.93-2.23-.25-.6-.5-.52-.68-.53h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`;
  const phone = /\+?57\s*311\s*475\s*5042/g;
  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.classList.add('whatsapp-link');
    link.setAttribute('aria-label', 'Abrir WhatsApp');
    link.querySelectorAll('.material-symbols-outlined').forEach((node) => {
      if (node.textContent.trim() === 'chat') node.remove();
    });
    link.innerHTML = link.innerHTML.replace(phone, '').replace(/Escribir al\s*/g, 'Consultar por WhatsApp').replace(/WhatsApp:\s*/g, 'Consultar por WhatsApp');
    if (link.classList.contains('fixed')) {
      link.innerHTML = whatsappIcon;
      link.style.padding = '14px';
      link.style.borderRadius = '9999px';
    } else if (!link.querySelector('.wa-icon')) link.insertAdjacentHTML('afterbegin', whatsappIcon);
  });
})();
