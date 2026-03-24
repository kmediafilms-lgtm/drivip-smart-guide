// ─────────────────────────────────────────────
//  DRIVIP Smart Guide — Service Worker Register
// ─────────────────────────────────────────────

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(reg => {
      console.log('[DRIVIP SW] Registered:', reg.scope);
    }).catch(err => {
      console.warn('[DRIVIP SW] Registration failed:', err);
    });
  });
}
