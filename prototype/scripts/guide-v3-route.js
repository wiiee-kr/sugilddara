/* 이전 여행준비 화면은 index.html?guide=legacy#guide 에 보관한다. */
(() => {
  const shared = new URLSearchParams(location.search).get('shared');
  if (shared) document.addEventListener('DOMContentLoaded', () => {
    for (const anchor of document.querySelectorAll('.guide-v3 .app-nav a[href]')) {
      const destination = new URL(anchor.href);
      if (destination.origin !== location.origin) continue;
      destination.searchParams.set('shared', shared);
      anchor.href = destination.href;
    }
  });

  const legacy = new URLSearchParams(location.search).get('guide') === 'legacy';
  if (legacy) return;

  function openNewGuide() {
    if (!/^#guide(?:\/|\?|$)/.test(location.hash)) return;
    const destination = new URL('guide-v3.html', location.href);
    if (shared) destination.searchParams.set('shared', shared);
    destination.hash = '#v3/home';
    location.replace(destination.href);
  }

  window.addEventListener('hashchange', openNewGuide);
  openNewGuide();
})();
