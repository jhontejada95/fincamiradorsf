(() => {
  const footers = document.querySelectorAll('footer');
  const footer = footers[footers.length - 1];
  if (!footer || footer.querySelector('[data-xcala-credit]')) return;
  const credit = document.createElement('div');
  credit.setAttribute('data-xcala-credit', '');
  credit.className = 'mt-5 pt-4 border-t border-outline-variant text-center text-xs text-on-surface-variant';
  credit.innerHTML = 'Desarrollado por <a href="https://xcalalabs.lat/" target="_blank" rel="noopener noreferrer" class="font-semibold text-primary hover:underline">Xcala Labs</a>';
  footer.appendChild(credit);
})();