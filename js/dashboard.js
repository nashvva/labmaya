// =============================================
//   BioLab Virtual - Dashboard Logic (Revisi)
// =============================================

window.addEventListener('DOMContentLoaded', function() {
  const user = getUser();
  if (!user) return;

  // Greeting
  const greetName = document.getElementById('greetName');
  if (greetName) greetName.textContent = user.nama;

  // Update progress indicators
  updateProgress(user);
});

function updateProgress(user) {
  // Materi
  const materiDone = user.materiDone === true;
  const materiPercent = materiDone ? 100 : (user.materiScroll || 0);
  const pctMateri = document.getElementById('pctMateri');
  const progMateri = document.getElementById('progMateri');
  if (pctMateri) pctMateri.textContent = materiDone ? 'Selesai ✓' : materiPercent + '%';
  if (progMateri) setTimeout(() => { progMateri.style.width = materiPercent + '%'; }, 300);

  // Simulasi
  const simProg = user.simProgress || 0;
  const progSim = document.getElementById('progSim');
  const pctSim  = document.getElementById('pctSim');
  if (progSim) {
    setTimeout(() => { progSim.style.width = simProg + '%'; }, 400);
  }
  if (pctSim) {
    pctSim.textContent = simProg >= 100 ? 'Selesai ✓' : simProg + '%';
  }

  // Evaluasi
  const progEval = document.getElementById('progEval');
  const pctEval  = document.getElementById('pctEval');
  if (user.evalDone && user.evalScore !== null) {
    if (progEval) {
      setTimeout(() => { progEval.style.width = '100%'; }, 500);
    }
    if (pctEval) pctEval.textContent = 'Nilai: ' + user.evalScore;
  } else {
    if (pctEval) pctEval.textContent = 'Belum';
  }
}
