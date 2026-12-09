// =============================================
//   BioLab Virtual - Profil Logic (Revisi)
//   Gunakan localStorage
// =============================================

window.addEventListener('DOMContentLoaded', function() {
  const user = getUser(); // dari app.js (localStorage)
  if (!user) return;

  // Header atas
  const profilAvatar   = document.getElementById('profilAvatar');
  const profilNama     = document.getElementById('profilNama');
  const profilNIS      = document.getElementById('profilNIS');
  const profilRombel   = document.getElementById('profilRombel');
  const profilLoginTime = document.getElementById('profilLoginTime');

  if (profilAvatar)    profilAvatar.textContent   = user.nama.charAt(0).toUpperCase();
  if (profilNama)      profilNama.textContent      = user.nama;
  if (profilNIS)       profilNIS.textContent       = 'NIS: ' + user.nis;
  if (profilRombel)    profilRombel.textContent    = 'Kelas: ' + user.rombel;
  if (profilLoginTime) profilLoginTime.textContent = user.loginTime || '-';

  if (profilAvatar) {
    if (user.photo) {
      profilAvatar.style.backgroundImage = `url(${user.photo})`;
      profilAvatar.style.backgroundSize = 'cover';
      profilAvatar.style.backgroundPosition = 'center';
      profilAvatar.textContent = '';
    } else {
      profilAvatar.textContent = user.nama.charAt(0).toUpperCase();
    }
  }

  const titleInput = document.getElementById('profileTitleInput');
  const badge = document.getElementById('profilBadge');
  if (titleInput) titleInput.value = user.profileTitle || 'Pelajar BioLab';
  if (badge) badge.textContent = user.profileTitle || 'Pelajar BioLab';
  if (titleInput) {
    titleInput.addEventListener('input', function() {
      const title = this.value.trim() || 'Pelajar BioLab';
      if (badge) badge.textContent = title;
      user.profileTitle = title;
      saveUser(user);
    });
  }

  const photoBtn = document.getElementById('changePhotoBtn');
  const photoInput = document.getElementById('profilePhotoInput');
  if (photoBtn && photoInput) {
    photoBtn.addEventListener('click', () => photoInput.click());
    photoInput.addEventListener('change', function() {
      const file = this.files && this.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        alert('Pilih berkas gambar yang valid.');
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran foto maksimal 2 MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = function(event) {
        user.photo = event.target.result;
        saveUser(user);
        if (profilAvatar) {
          profilAvatar.style.backgroundImage = `url(${user.photo})`;
          profilAvatar.style.backgroundSize = 'cover';
          profilAvatar.style.backgroundPosition = 'center';
          profilAvatar.textContent = '';
        }
        const topAvatar = document.getElementById('userAvatar');
        if (topAvatar) {
          topAvatar.style.backgroundImage = `url(${user.photo})`;
          topAvatar.style.backgroundSize = 'cover';
          topAvatar.style.backgroundPosition = 'center';
          topAvatar.textContent = '';
        }
      };
      reader.readAsDataURL(file);
    });
  }

  // Pencapaian: Simulasi
  const achSimText   = document.getElementById('achSimText');
  const achSimStatus = document.getElementById('achSimStatus');
  const simProg = user.simProgress || 0;
  if (simProg > 0 && achSimText) {
    achSimText.textContent = simProg >= 100 ? 'Selesai (100%)' : 'Progres: ' + simProg + '%';
  }
  if (achSimStatus) {
    if (simProg >= 100) {
      achSimStatus.textContent = '✓';
      achSimStatus.classList.add('done');
    } else if (simProg > 0) {
      achSimStatus.textContent = simProg + '%';
    }
  }

  // Pencapaian: Evaluasi
  const achEvalText   = document.getElementById('achEvalText');
  const achEvalStatus = document.getElementById('achEvalStatus');
  if (user.evalDone) {
    if (achEvalText)   achEvalText.textContent = 'Nilai: ' + user.evalScore + ' (' + user.evalCorrect + ' benar)';
    if (achEvalStatus) {
      achEvalStatus.textContent = '✓';
      achEvalStatus.classList.add('done');
    }
  }

  // Riwayat nilai
  if (user.evalDone && user.evalScore !== null) {
    renderScoreHistory(user);
  }
});

function renderScoreHistory(user) {
  const container = document.getElementById('scoreHistoryContent');
  if (!container) return;

  const score = user.evalScore;
  let scoreClass, grade, gradeClass, pesan;

  if (score >= 90)      { scoreClass='excellent'; grade='A'; gradeClass='grade-a'; pesan='Sangat Baik 🌟'; }
  else if (score >= 75) { scoreClass='good';      grade='B'; gradeClass='grade-b'; pesan='Baik 👍'; }
  else if (score >= 60) { scoreClass='fair';       grade='C'; gradeClass='grade-c'; pesan='Cukup 📚'; }
  else                  { scoreClass='poor';       grade='D'; gradeClass='grade-d'; pesan='Perlu Belajar Lagi 💪'; }

  container.innerHTML = `
    <div class="score-entry">
      <span class="score-num ${scoreClass}">${score}</span>
      <div class="score-entry-info">
        <strong>Evaluasi Pembuatan Biodiesel</strong>
        <span>${user.evalCorrect || 0} benar &nbsp;·&nbsp; ${user.evalWrong || 0} salah &nbsp;·&nbsp; dari 15 soal</span>
        <span style="color:var(--green);font-weight:600;font-size:0.78rem;">${pesan}</span>
      </div>
      <span class="score-grade ${gradeClass}">Nilai ${grade}</span>
    </div>
    <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
      <a href="evaluasi.html" class="btn-outline-sm">🔄 Ulangi Evaluasi</a>
      <a href="materi.html"   class="btn-outline-sm">📖 Review Materi</a>
    </div>
  `;
}
