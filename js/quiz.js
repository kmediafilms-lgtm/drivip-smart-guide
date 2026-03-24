// ─────────────────────────────────────────────
//  DRIVIP Smart Guide — Quiz Logic
// ─────────────────────────────────────────────

const quizState = {
  currentStep: 1,
  answers: { group: null, interests: [], duration: null }
};

// ── Open / Close ──
function startQuiz() {
  const overlay = document.getElementById('quizOverlay');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  updateProgress(1);
}

function closeQuiz() {
  const overlay = document.getElementById('quizOverlay');
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// Close on overlay click
document.getElementById('quizOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeQuiz();
});

// ── Step navigation ──
function nextStep() {
  const current = quizState.currentStep;
  if (current >= 3) return;

  // Hide current
  document.querySelector(`.quiz-step[data-step="${current}"]`).classList.remove('active');

  // Show next
  quizState.currentStep = current + 1;
  document.querySelector(`.quiz-step[data-step="${quizState.currentStep}"]`).classList.add('active');

  updateProgress(quizState.currentStep);
}

function updateProgress(step) {
  const pct = (step / 3) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressLabel').textContent = `Paso ${step} de 3`;
}

// ── Option selection (single) ──
function selectOption(btn) {
  const step = btn.closest('.quiz-step').dataset.step;
  btn.closest('.options-grid').querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  btn.classList.add('selected');

  if (step === '1') {
    quizState.answers.group = btn.dataset.value;
    enableNext('next1');
  } else if (step === '3') {
    quizState.answers.duration = btn.dataset.value;
    enableNext('next3');
  }
}

// ── Option selection (multi) ──
function toggleOption(btn) {
  btn.classList.toggle('selected');
  const selected = btn.closest('.options-grid').querySelectorAll('.option-card.selected');
  quizState.answers.interests = Array.from(selected).map(b => b.dataset.value);
  
  if (quizState.answers.interests.length > 0) {
    enableNext('next2');
  } else {
    disableNext('next2');
  }
}

function enableNext(id) {
  const btn = document.getElementById(id);
  btn.removeAttribute('disabled');
}

function disableNext(id) {
  const btn = document.getElementById(id);
  btn.setAttribute('disabled', true);
}

// ── Submit ──
function submitQuiz() {
  const recs = getRecommendations(quizState.answers);
  closeQuiz();
  showResult(recs);
  document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showResult(recs) {
  const section = document.getElementById('resultSection');
  section.classList.remove('hidden');

  const { group, interests, duration } = quizState.answers;
  const groupLabel = LABELS.group[group] || group;
  const durationLabel = LABELS.duration[duration] || duration;

  document.getElementById('resultTitle').textContent =
    recs.length > 0 ? recs[0].name : 'Tu experiencia personalizada';

  document.getElementById('resultDesc').textContent =
    `Itinerario para ${groupLabel} · ${durationLabel} · ${interests.map(i => LABELS.interests[i]).join(', ')}`;

  const stops = recs.length > 0 ? recs[0].stops : [];
  const container = document.getElementById('resultTimeline');
  container.innerHTML = stops.map((stop, i) => `
    <div class="result-stop">
      <div class="result-stop-num">${i + 1}</div>
      <div class="result-stop-info">
        <div class="result-stop-name">${stop.name}</div>
        <div class="result-stop-time">${stop.time}</div>
      </div>
    </div>
  `).join('');
}

function openWhatsApp() {
  const msg = encodeURIComponent('Hola DRIVIP, vi el Smart Guide y quiero reservar una experiencia. 🚗');
  window.open(`https://wa.me/50760000000?text=${msg}`, '_blank');
}

function resetQuiz() {
  quizState.currentStep = 1;
  quizState.answers = { group: null, interests: [], duration: null };

  // Reset UI
  document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('.btn-next').forEach(b => b.setAttribute('disabled', true));
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.querySelector('.quiz-step[data-step="1"]').classList.add('active');
  document.getElementById('resultSection').classList.add('hidden');

  startQuiz();
}
