// ─────────────────────────────────────────────
//  DRIVIP Smart Guide — Timeline Renderer
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderTimeline();
});

function renderTimeline() {
  const container = document.getElementById('timelineContainer');
  if (!container) return;

  container.innerHTML = DRIVIP_ROUTES.map((route, i) => `
    <div class="timeline-item" style="animation-delay:${i * 0.1}s">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-meta">
          <span class="timeline-tag">${route.tag}</span>
          <span class="timeline-duration">⏱ ${route.duration}</span>
        </div>
        <div class="timeline-name">${route.name}</div>
        <div class="timeline-desc">${route.description}</div>
      </div>
    </div>
  `).join('');
}
