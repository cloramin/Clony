(() => {
  if (!isSecureContext || !['https:', 'http:'].includes(location.protocol)) return;

  const button = $('installClony');
  const dialog = $('installGuide');
  const standalone = matchMedia('(display-mode: standalone)');
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let installPrompt;
  let installed = false;

  function updateButton() {
    button.hidden = installed || standalone.matches || navigator.standalone === true;
    const label = say('نصب Clony','Install Clony');
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  function showGuide() {
    const title = say('نصب Clony','Install Clony');
    const steps = appleMobile
      ? say('در Safari، منوی صفحه و سپس Share را باز کن. Add to Home Screen را بزن و در صورت نمایش، Open as Web App را فعال کن. سپس Add را بزن.',
            'In Safari, open the Page Menu, then Share. Choose Add to Home Screen, enable Open as Web App if offered, and tap Add.')
      : say('منوی مرورگر را باز کن و Install app یا Add to Home screen را بزن. در کامپیوتر، آیکن نصب ممکن است کنار نوار آدرس باشد.',
            'Open your browser menu and choose Install app or Add to Home screen. On desktop, look for the install icon in the address bar.');
    if (typeof dialog.showModal !== 'function') {
      alert(steps);
      return;
    }
    $('installTitle').textContent = title;
    $('installSteps').textContent = steps;
    $('installDone').textContent = say('باشه','Done');
    dialog.showModal();
  }

  button.innerHTML = clonyIcon('install');
  button.addEventListener('click', async () => {
    if (!installPrompt) {
      showGuide();
      return;
    }
    const prompt = installPrompt;
    installPrompt = null;
    try {
      await prompt.prompt();
    } catch {
      showGuide();
    }
  });
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    updateButton();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    installPrompt = null;
    updateButton();
  });
  standalone.addEventListener?.('change', updateButton);
  new MutationObserver(updateButton).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  updateButton();
})();
