const clonyIcon = (() => {
  const paths = {
    settings: '<path d="M10 3h4l.6 2.7 2 .9 2.4-1.3 2 3.4-2 1.8v2.3l2 1.8-2 3.4-2.4-1.3-2 .9L14 21h-4l-.6-2.7-2-.9L5 18.7l-2-3.4 2-1.8v-2.3L3 9.4 5 6l2.4 1.3 2-.9L10 3Z"/><circle cx="12" cy="12" r="3"/>',
    back: '<path d="m15 5-7 7 7 7"/>',
    reset: '<path d="M4 11a8 8 0 1 1 1.9 6.1M4 5v6h6"/>',
    edit: '<path d="m14 6 4 4M4 20l4.8-1 10.1-10.1a2.8 2.8 0 0 0-4-4L4.9 15zM12 20h8"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon: '<path d="M20.7 15.4A9 9 0 0 1 8.6 3.3 9 9 0 1 0 20.7 15.4Z"/>',
    system: '<rect x="3" y="4" width="18" height="13" rx="3"/><path d="M8 21h8m-4-4v4"/><path d="M12 8a2.5 2.5 0 1 0 0 5z" fill="currentColor"/><path d="M12 8a2.5 2.5 0 1 1 0 5"/>',
    install: '<path d="M12 3v11m-4-4 4 4 4-4M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    minus: '<path d="M5 12h14"/>'
  };
  return name => `<svg class="clony-icon icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
})();
