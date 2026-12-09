// =============================================
//   BioLab Virtual - Materi Logic
// =============================================

function showTab(tabId) {
  // Hide all panels
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

  // Show target
  const panel = document.getElementById('tab-' + tabId);
  if (panel) panel.classList.add('active');

  // Activate button
  event.target.classList.add('active');
  trackMateriReading();
}

const visitedMateriTabs = new Set();

function trackMateriReading() {
  const active = document.querySelector('.tab-panel.active');
  if (active) visitedMateriTabs.add(active.id.replace('tab-', ''));

  const user = getUser();
  if (!user) return;

  const nearEnd = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 120);
  if (visitedMateriTabs.size >= 4 && nearEnd) {
    user.materiDone = true;
    user.materiScroll = 100;
    saveUser(user);
    updateMateriLocks();
  }
}

function updateMateriLocks() {
  const user = getUser();
  const complete = user && user.materiDone;
  const simLink = document.querySelector('a[href="simulasi.html"].btn-primary');
  const evalLink = document.querySelector('a[href="evaluasi.html"].btn-outline');
  if (simLink) {
    simLink.textContent = complete ? 'Mulai Simulasi' : 'Selesaikan Materi untuk Membuka';
  }
  if (evalLink) {
    evalLink.textContent = complete && user.simDone ? 'Kerjakan Evaluasi' : 'Evaluasi Terkunci';
  }
}

window.addEventListener('scroll', trackMateriReading, { passive: true });
window.addEventListener('DOMContentLoaded', function() {
  const active = document.querySelector('.tab-panel.active');
  if (active) visitedMateriTabs.add(active.id.replace('tab-', ''));
  updateMateriLocks();
});
