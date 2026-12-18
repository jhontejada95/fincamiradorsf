(() => {
  const tiktokIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" style="width:1.15em;height:1.15em;display:inline-block;flex:none"><path fill="currentColor" d="M16.6 2c.2 1.7 1.1 3.1 2.5 4.1 1 .7 2.1 1 3.4 1v3.3c-1.3 0-2.6-.3-3.8-.9v6.8c0 4.4-3.2 7.3-7.4 7.3-3.8 0-6.5-2.7-6.5-6.1 0-3.7 3.1-6.4 6.9-6.4.4 0 .8 0 1.2.1v3.4c-.4-.1-.7-.2-1.1-.2-1.8 0-3.4 1.2-3.4 3s1.4 2.9 3.1 2.9c2.1 0 3.6-1.4 3.6-4.1V2h1.5Z"/></svg>';
  const instagramIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" style="width:1.15em;height:1.15em;display:inline-block;flex:none"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5ZM17.5 6.5A1 1 0 1 1 16.5 7a1 1 0 0 1 1-1Z"/></svg>';
  const facebookIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" style="width:1.15em;height:1.15em;display:inline-block;flex:none"><path fill="currentColor" d="M13.5 22v-9h3l.5-3.5h-3.5V7.25c0-1.02.28-1.75 1.8-1.75H17V2.35A15.2 15.2 0 0 0 14.52 2C12.07 2 10.4 3.5 10.4 6.3v3.2H7.5V13h2.9v9h3.1Z"/></svg>';
  const buttonClass = 'inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-sm text-primary hover:bg-surface-sage transition-colors';
  const links = {
    instagram: '<a href="https://www.instagram.com/fincamiradorsf/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Finca Mirador Ser Feliz" class="' + buttonClass + '">' + instagramIcon + ' Instagram</a>',
    facebook: '<a href="https://www.facebook.com/FincaMiradorSF" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Finca Mirador Ser Feliz" class="' + buttonClass + '">' + facebookIcon + ' Facebook</a>',
    tiktok: '<a data-social="tiktok" href="https://www.tiktok.com/@finca.mirador.ser" target="_blank" rel="noopener noreferrer" aria-label="TikTok de Finca Mirador Ser Feliz" class="' + buttonClass + '">' + tiktokIcon + ' TikTok</a>'
  };
  let social = document.querySelector('.social-links');
  if (!social) {
    const footers = document.querySelectorAll('footer');
    const footer = footers[footers.length - 1];
    if (!footer) return;
    social = document.createElement('div');
    social.className = 'social-links flex flex-wrap items-center justify-center gap-3 mt-6';
    social.innerHTML = links.instagram + links.facebook;
    footer.appendChild(social);
  }
  if (!social.querySelector('[data-social="tiktok"]')) social.insertAdjacentHTML('beforeend', links.tiktok);
})();