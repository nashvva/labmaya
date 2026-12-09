// =============================================
//   BioLab Virtual - Shared App Logic
// =============================================

// Guard: redirect ke login jika belum login
(function() {
  const user = localStorage.getItem('biolab_user');
  if (!user) {
    window.location.href = 'index.html';
  }
})();

// ===== STORAGE =====
function getUser() {
  const data = localStorage.getItem('biolab_user');
  return data ? JSON.parse(data) : null;
}
function saveUser(data) {
  localStorage.setItem('biolab_user', JSON.stringify(data));
}

// ===== LOGOUT =====
function logout() {
  if (confirm('Apakah kamu yakin ingin keluar?\nData belajarmu tetap tersimpan.')) {
    localStorage.removeItem('biolab_user');
    window.location.href = 'index.html';
  }
}

// ===== SIDEBAR TOGGLE =====
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.toggle('open');
  if (overlay) overlay.classList.toggle('open');
}

// ===== DARK / LIGHT MODE =====
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.textContent = theme === 'dark' ? '☀' : '☾';
    btn.title = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';
  }
}
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem('biolab_theme', next);
  applyTheme(next);
}

// ===== PROGRESS HELPERS =====
function isMateriDone() {
  const user = getUser();
  return user && user.materiDone === true;
}
function isSimulasiDone() {
  const user = getUser();
  return user && user.simDone === true;
}

// ===== ACCESS GUARDS =====
function guardLearningAccess() {
  document.querySelectorAll('a[href="simulasi.html"], a[href="evaluasi.html"]').forEach(link => {
    link.addEventListener('click', function(event) {
      if (this.getAttribute('href') === 'simulasi.html' && !isMateriDone()) {
        event.preventDefault();
        alert('Selesaikan seluruh materi terlebih dahulu sebelum membuka simulasi.');
      }
    });
  });

  document.querySelectorAll('a[href="evaluasi.html"]').forEach(link => {
    link.addEventListener('click', function(event) {
      if (!isMateriDone()) {
        event.preventDefault();
        alert('Selesaikan seluruh materi dan akses bagian akhirnya terlebih dahulu.');
      } else if (!isSimulasiDone()) {
        event.preventDefault();
        alert('Selesaikan seluruh tahap simulasi terlebih dahulu.');
      }
    });
  });
}

// ===== THEME BUTTON =====
function ensureThemeButton() {
  if (document.getElementById('themeToggle')) return;
  const button = document.createElement('button');
  button.id = 'themeToggle';
  button.type = 'button';
  button.className = 'theme-toggle';
  button.onclick = toggleTheme;
  document.body.appendChild(button);
}

// ===== INIT TOPBAR =====
window.addEventListener('DOMContentLoaded', function() {
  // Apply saved theme
  const savedTheme = localStorage.getItem('biolab_theme') || 'light';
  applyTheme(savedTheme);
  ensureThemeButton();
  guardLearningAccess();

  const page = window.location.pathname.toLowerCase().split('/').pop();
  if (page === 'simulasi.html' && !isMateriDone()) {
    alert('Baca seluruh materi dan selesaikan materi sebelum membuka simulasi.');
    window.location.href = 'materi.html';
  }
  if (page === 'evaluasi.html' && (!isMateriDone() || !isSimulasiDone())) {
    alert('Evaluasi terkunci. Selesaikan materi, lalu seluruh tahap simulasi terlebih dahulu.');
    window.location.href = isMateriDone() ? 'simulasi.html' : 'materi.html';
  }

  const user = getUser();
  if (!user) return;

  const topbarName  = document.getElementById('topbarName');
  const topbarClass = document.getElementById('topbarClass');
  const userAvatar  = document.getElementById('userAvatar');

  if (topbarName)  topbarName.textContent  = user.nama;
  if (topbarClass) topbarClass.textContent = user.rombel;

  if (userAvatar) {
    if (user.photo) {
      userAvatar.style.backgroundImage = `url(${user.photo})`;
      userAvatar.style.backgroundSize = 'cover';
      userAvatar.style.backgroundPosition = 'center';
      userAvatar.textContent = '';
    } else {
      userAvatar.textContent = user.nama.charAt(0).toUpperCase();
    }
  }
});
