// Full-screen button on project and publication media. Markup: a `.fs-host` wrapper
// (position: relative) holding the image or video and `window.FS_BTN`. Clicks are
// delegated from document, so carousel slides rendered after load need only the markup.
(function () {
  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  window.FS_BTN = `<button type="button" class="fs-btn" aria-label="View full screen" title="View full screen">${ICON}</button>`;

  const current = () => document.fullscreenElement || document.webkitFullscreenElement;

  // iPhone Safari has no element full screen: a <video> still has its own player, and an
  // image opens by itself in a new tab, where it can be pinch-zoomed.
  const fallback = el => {
    if (el.webkitEnterFullscreen) return el.webkitEnterFullscreen();
    if (el.tagName === 'IMG') window.open(el.currentSrc || el.src, '_blank', 'noopener');
  };

  document.addEventListener('click', e => {
    const btn = e.target.closest('.fs-btn');
    if (!btn) return;
    e.preventDefault();
    // the button is inside a full-screen policy replay slide: it's the way back out
    if (current()) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    const host = btn.closest('.fs-host');
    // a plain image or video goes full screen alone (the CSS shows its whole frame);
    // a policy replay slide goes as a whole, so its panels come with the clip
    const el = (!host.classList.contains('fp-host') && host.querySelector(':scope > img, :scope > video')) || host;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) return fallback(el);
    const p = req.call(el);
    if (p && p.catch) p.catch(() => fallback(el));
  });
})();
