// =============================================
//   BioLab Virtual - Login Logic
// =============================================

// Apply theme sebelum render
(function() {
  const t = localStorage.getItem('biolab_theme') || 'light';
  document.documentElement.setAttribute('data-theme', t);
})();

// Auto-redirect jika sudah login
(function() {
  if (localStorage.getItem('biolab_user')) {
    window.location.href = 'dashboard.html';
  }
})();

document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  if (validateForm()) doLogin();
});

function validateForm() {
  let valid = true;
  const nama   = document.getElementById('nama').value.trim();
  const nis    = document.getElementById('nis').value.trim();
  const rombel = document.getElementById('rombel').value;

  clearError('nama'); clearError('nis'); clearError('rombel');

  if (!nama) {
    setError('nama', 'Nama lengkap wajib diisi.');
    valid = false;
  } else if (nama.length < 3) {
    setError('nama', 'Nama minimal 3 karakter.');
    valid = false;
  }

  if (!nis) {
    setError('nis', 'NIS wajib diisi. Contoh: 12611978');
    valid = false;
  } else if (!/^\d{5,12}$/.test(nis)) {
    setError('nis', 'NIS harus berupa angka (5–12 digit). Contoh: 12611978');
    valid = false;
  }

  if (!rombel) {
    setError('rombel', 'Silakan pilih kelas.');
    valid = false;
  }

  return valid;
}

function setError(field, msg) {
  document.getElementById('fg-' + field).classList.add('error');
  document.getElementById('err-' + field).textContent = msg;
}
function clearError(field) {
  document.getElementById('fg-' + field).classList.remove('error');
  document.getElementById('err-' + field).textContent = '';
}

['nama','nis','rombel'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input',  () => clearError(id));
    el.addEventListener('change', () => clearError(id));
  }
});

function doLogin() {
  const nama   = document.getElementById('nama').value.trim();
  const nis    = document.getElementById('nis').value.trim();
  const rombel = document.getElementById('rombel').value;

  const btn     = document.getElementById('btnLogin');
  const btnText = btn.querySelector('.btn-text');
  const loader  = btn.querySelector('.btn-loader');
  btnText.textContent = 'Memproses...';
  loader.classList.remove('hidden');
  btn.disabled = true;

  const data = {
    nama,
    nis,
    rombel,
    loginTime: new Date().toLocaleString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    }),
    photo: null,
    profileTitle: 'Pelajar BioLab',
    bio: '',
    // Progress flags
    materiDone:   false,
    materiScroll: 0,   // 0–100 persen scroll materi
    simDone:      false,
    simProgress:  0,
    evalDone:     false,
    evalScore:    null,
    evalCorrect:  0,
    evalWrong:    0,
  };

  localStorage.setItem('biolab_user', JSON.stringify(data));

  setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
}
