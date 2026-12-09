// =============================================
//   BioLab Virtual - Evaluasi Logic
// =============================================

const questions = [
  {
    text: 'Biodiesel merupakan bahan bakar yang berasal dari...',
    options: [
      'Minyak bumi hasil penambangan',
      'Minyak nabati atau lemak hewani melalui reaksi kimia',
      'Gas alam yang dicairkan',
      'Batu bara yang diproses secara kimia'
    ],
    answer: 1,
    explanation: 'Biodiesel dibuat dari minyak nabati (seperti minyak kelapa sawit, jarak, kedelai) atau lemak hewani melalui reaksi transesterifikasi dengan alkohol menggunakan katalis basa.'
  },
  {
    text: 'Reaksi utama yang digunakan dalam pembuatan biodiesel adalah...',
    options: [
      'Reaksi saponifikasi',
      'Reaksi esterifikasi langsung',
      'Reaksi transesterifikasi',
      'Reaksi polimerisasi'
    ],
    answer: 2,
    explanation: 'Transesterifikasi adalah reaksi antara trigliserida (minyak nabati) dengan alkohol (metanol/etanol) menggunakan katalis basa untuk menghasilkan metil ester (biodiesel) dan gliserol.'
  },
  {
    text: 'Produk samping yang dihasilkan dari reaksi transesterifikasi selain biodiesel adalah...',
    options: [
      'Asam lemak bebas',
      'Metil ester',
      'Gliserol',
      'Propanol'
    ],
    answer: 2,
    explanation: 'Reaksi transesterifikasi menghasilkan dua produk utama: metil ester (biodiesel) sebagai produk utama dan gliserol sebagai produk samping yang berharga untuk industri kosmetik dan farmasi.'
  },
  {
    text: 'Katalis yang paling umum digunakan dalam pembuatan biodiesel secara laboratorium adalah...',
    options: [
      'Asam sulfat (H₂SO₄)',
      'Natrium hidroksida (NaOH)',
      'Kalium klorida (KCl)',
      'Natrium karbonat (Na₂CO₃)'
    ],
    answer: 1,
    explanation: 'NaOH (natrium hidroksida) atau KOH (kalium hidroksida) adalah katalis basa yang paling umum digunakan karena murah, mudah didapat, dan efektif mempercepat reaksi transesterifikasi.'
  },
  {
    text: 'Suhu optimal untuk reaksi transesterifikasi pembuatan biodiesel adalah...',
    options: [
      '20°C – 30°C',
      '35°C – 45°C',
      '55°C – 65°C',
      '80°C – 100°C'
    ],
    answer: 2,
    explanation: 'Suhu 55–65°C adalah kondisi optimal. Pada suhu ini reaksi berlangsung cepat tanpa menyebabkan metanol menguap (titik didih metanol 64.7°C) atau terbentuk sabun secara berlebihan.'
  },
  {
    text: 'Alat laboratorium yang digunakan untuk memisahkan biodiesel dari gliserol adalah...',
    options: [
      'Labu Erlenmeyer',
      'Gelas beaker',
      'Corong pisah (separating funnel)',
      'Buret'
    ],
    answer: 2,
    explanation: 'Corong pisah digunakan untuk memisahkan dua lapisan cairan yang tidak saling bercampur. Biodiesel (lebih ringan, massa jenis ~0.88 g/mL) berada di lapisan atas, sedangkan gliserol (lebih berat, ~1.26 g/mL) di lapisan bawah.'
  },
  {
    text: 'Mengapa biodiesel lebih ramah lingkungan dibandingkan solar (diesel fosil)?',
    options: [
      'Biodiesel menghasilkan lebih banyak energi per liter',
      'Biodiesel dapat diperbaharui dan mengurangi emisi CO₂ bersih',
      'Biodiesel tidak menghasilkan gas buang sama sekali',
      'Biodiesel lebih murah dari solar'
    ],
    answer: 1,
    explanation: 'Biodiesel bersifat dapat diperbaharui (dari tanaman yang menyerap CO₂). Pembakaran biodiesel menghasilkan CO₂ yang diserap kembali oleh tanaman, sehingga emisi CO₂ bersih lebih rendah. Biodiesel juga mengandung sulfur lebih sedikit dan lebih mudah terurai secara biologis.'
  },
  {
    text: 'Fungsi magnetic stirrer dalam proses pembuatan biodiesel adalah...',
    options: [
      'Mengukur volume cairan dengan tepat',
      'Memisahkan biodiesel dari gliserol',
      'Menjaga campuran tetap homogen selama reaksi berlangsung',
      'Mengukur suhu reaksi secara digital'
    ],
    answer: 2,
    explanation: 'Magnetic stirrer menggunakan magnet berputar yang diletakkan di dalam wadah reaksi untuk mengaduk campuran secara terus-menerus. Pengadukan menjaga reaktan agar tetap bercampur homogen sehingga reaksi berlangsung lebih merata dan efisien.'
  },
  {
    text: 'Bahan baku utama biodiesel yang paling banyak digunakan di Indonesia adalah...',
    options: [
      'Minyak jarak (Jatropha)',
      'Minyak kedelai',
      'Minyak kelapa sawit (CPO)',
      'Minyak jagung'
    ],
    answer: 2,
    explanation: 'Indonesia adalah produsen minyak kelapa sawit (CPO) terbesar di dunia. CPO menjadi bahan baku utama biodiesel di Indonesia karena ketersediaannya yang melimpah, harganya yang terjangkau, dan kandungan asam lemaknya yang tinggi.'
  },
  {
    text: 'Larutan metoksida dalam proses pembuatan biodiesel dibuat dengan cara...',
    options: [
      'Mencampurkan minyak nabati dengan asam sulfat',
      'Melarutkan NaOH ke dalam metanol',
      'Mencampurkan gliserol dengan air',
      'Melarutkan NaOH ke dalam air panas'
    ],
    answer: 1,
    explanation: 'Larutan metoksida (sodium metoksida) dibuat dengan melarutkan NaOH ke dalam metanol. Reaksi ini menghasilkan panas (eksotermis) dan menghasilkan CH₃O⁻ (ion metoksida) yang merupakan nukleofil kuat yang akan menyerang trigliserida dalam reaksi transesterifikasi.'
  },
  {
    text: 'Mengapa biodiesel perlu dicuci dengan air setelah reaksi pemisahan?',
    options: [
      'Untuk melarutkan gliserol yang tersisa',
      'Untuk menghilangkan sisa katalis, sabun, dan metanol berlebih',
      'Untuk menurunkan suhu biodiesel dengan cepat',
      'Untuk meningkatkan viskositas biodiesel'
    ],
    answer: 1,
    explanation: 'Proses pencucian (washing) dengan aquades bertujuan menghilangkan kontaminan dari biodiesel: sisa katalis (NaOH), sabun (produk dari reaksi NaOH dengan asam lemak bebas), gliserol terlarut, dan metanol berlebih. Biodiesel bersih memiliki kualitas yang lebih baik.'
  },
  {
    text: 'Alat yang digunakan untuk mengukur volume cairan secara presisi dalam laboratorium adalah...',
    options: [
      'Termometer',
      'Gelas beaker',
      'Buret dan gelas ukur',
      'Labu Erlenmeyer'
    ],
    answer: 2,
    explanation: 'Buret digunakan untuk pengukuran volume yang sangat presisi (hingga 0.05 mL). Gelas ukur digunakan untuk pengukuran volume yang lebih kasar. Gelas beaker dan Erlenmeyer tidak dirancang untuk pengukuran volume yang akurat.'
  },
  {
    text: 'Reaksi transesterifikasi dapat ditulis sebagai berikut, manakah yang benar?',
    options: [
      'Trigliserida + 3 Metanol → 3 Metil Ester + Gliserol',
      'Trigliserida + Air → Asam Lemak + Gliserol',
      'Metanol + NaOH → Biodiesel + Air',
      'Minyak + H₂SO₄ → Ester + SO₃'
    ],
    answer: 0,
    explanation: 'Persamaan reaksi transesterifikasi yang benar: Trigliserida + 3 Metanol ⇌ 3 Metil Ester (Biodiesel) + Gliserol. Satu molekul trigliserida bereaksi dengan tiga molekul metanol menghasilkan tiga molekul metil ester dan satu molekul gliserol, dengan bantuan katalis NaOH atau KOH.'
  },
  {
    text: 'Perbedaan biodiesel dan gliserol dapat dipisahkan menggunakan prinsip...',
    options: [
      'Perbedaan titik didih',
      'Perbedaan massa jenis (densitas)',
      'Perbedaan warna',
      'Perbedaan suhu beku'
    ],
    answer: 1,
    explanation: 'Biodiesel dan gliserol tidak saling bercampur dan memiliki massa jenis yang berbeda. Biodiesel (~0.86-0.90 g/mL) lebih ringan dari gliserol (~1.25-1.30 g/mL), sehingga biodiesel berada di lapisan atas dan gliserol mengendap di lapisan bawah. Prinsip ini yang dimanfaatkan corong pisah.'
  },
  {
    text: 'Angka setana (cetane number) pada biodiesel menunjukkan...',
    options: [
      'Kadar air dalam biodiesel',
      'Tingkat kemurnian biodiesel',
      'Kemampuan bakar/kualitas pengapian bahan bakar diesel',
      'Jumlah karbon dalam molekul biodiesel'
    ],
    answer: 2,
    explanation: 'Angka setana (cetane number) adalah ukuran kualitas pengapian bahan bakar diesel. Angka setana yang lebih tinggi menunjukkan bahan bakar lebih mudah terbakar saat dikompresi. Biodiesel memiliki angka setana > 51, lebih tinggi dari solar standar, sehingga pembakaran lebih sempurna.'
  }
];

let currentQ = 0;
let userAnswers = new Array(questions.length).fill(null);
let evalStarted = false;
let evalSeconds = 20 * 60;
let evalTimerInterval = null;

// ===== INIT =====
window.addEventListener('DOMContentLoaded', function() {
  const user = getUser();
  if (!user) return;

  // Fill intro info
  const introName = document.getElementById('introName');
  const introNIS = document.getElementById('introNIS');
  const introClass = document.getElementById('introClass');
  if (introName) introName.textContent = user.nama;
  if (introNIS) introNIS.textContent = user.nis;
  if (introClass) introClass.textContent = user.rombel;
});

// ===== START EVAL =====
function startEval() {
  evalStarted = true;
  document.getElementById('evalIntro').classList.add('hidden');
  document.getElementById('evalQuiz').classList.remove('hidden');
  currentQ = 0;
  userAnswers = new Array(questions.length).fill(null);
  buildDots();
  renderQuestion();
  startEvalTimer();
}

function startEvalTimer() {
  if (evalTimerInterval) clearInterval(evalTimerInterval);
  evalSeconds = 20 * 60;
  evalTimerInterval = setInterval(() => {
    evalSeconds--;
    const timer = document.getElementById('evalTimer');
    if (timer) {
      const minutes = Math.floor(evalSeconds / 60);
      const seconds = evalSeconds % 60;
      timer.querySelector('strong').textContent =
        String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
      if (evalSeconds <= 300) timer.classList.add('warning');
    }
    if (evalSeconds <= 0) {
      clearInterval(evalTimerInterval);
      alert('Waktu evaluasi telah habis. Jawaban akan dikirim otomatis.');
      showResult();
    }
  }, 1000);
}

// ===== BUILD DOTS =====
function buildDots() {
  const container = document.getElementById('qDots');
  if (!container) return;
  container.innerHTML = '';
  questions.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'q-dot' + (i === 0 ? ' current' : '');
    dot.textContent = i + 1;
    dot.onclick = () => goToQuestion(i);
    dot.id = 'dot-' + i;
    container.appendChild(dot);
  });
}

function updateDots() {
  questions.forEach((_, i) => {
    const dot = document.getElementById('dot-' + i);
    if (!dot) return;
    dot.className = 'q-dot';
    if (i === currentQ) dot.classList.add('current');
    if (userAnswers[i] !== null) dot.classList.add('answered');
    if (i === currentQ) dot.classList.add('current');
  });
}

// ===== RENDER QUESTION =====
function renderQuestion() {
  const q = questions[currentQ];
  const qNum = document.getElementById('qNumber');
  const qText = document.getElementById('qText');
  const qOpts = document.getElementById('qOptions');
  const qCounter = document.getElementById('qCounter');
  const progressFill = document.getElementById('quizProgressFill');
  const progressLabel = document.getElementById('quizProgressLabel');

  if (qNum) qNum.textContent = 'Soal ' + (currentQ + 1);
  if (qText) qText.textContent = q.text;

  if (progressFill) progressFill.style.width = ((currentQ + 1) / questions.length * 100) + '%';
  if (progressLabel) progressLabel.textContent = 'Soal ' + (currentQ + 1) + ' dari ' + questions.length;
  if (qCounter) qCounter.textContent = (currentQ + 1) + ' / ' + questions.length;

  // Nav buttons
  const prevBtn = document.getElementById('qPrevBtn');
  const nextBtn = document.getElementById('qNextBtn');
  if (prevBtn) prevBtn.disabled = currentQ === 0;
  if (nextBtn) {
    nextBtn.textContent = currentQ === questions.length - 1 ? 'Lihat Semua →' : 'Soal Berikutnya →';
  }

  // Render options
  if (qOpts) {
    qOpts.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'q-option' + (userAnswers[currentQ] === i ? ' selected' : '');
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
      btn.onclick = () => selectAnswer(i);
      qOpts.appendChild(btn);
    });
  }

  updateDots();

  // Hide submit warning
  const warn = document.getElementById('submitWarning');
  if (warn) warn.classList.add('hidden');
}

// ===== SELECT ANSWER =====
function selectAnswer(idx) {
  userAnswers[currentQ] = idx;
  renderQuestion();
}

function goToQuestion(i) {
  currentQ = i;
  renderQuestion();
}

function prevQuestion() {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion();
  }
}

function nextQuestion() {
  if (currentQ < questions.length - 1) {
    currentQ++;
    renderQuestion();
  }
}

// ===== SUBMIT =====
function submitEval() {
  const unanswered = userAnswers.filter(a => a === null).length;
  const warn = document.getElementById('submitWarning');

  if (unanswered > 0) {
    if (warn) warn.classList.remove('hidden');
    if (unanswered > 0) {
      warn.textContent = `⚠️ Kamu belum menjawab ${unanswered} soal. Pastikan semua soal sudah dijawab sebelum mengirim.`;
    }
    return;
  }

  if (!confirm('Yakin ingin mengirim jawaban? Jawaban tidak dapat diubah setelah dikirim.')) return;

  showResult();
}

// ===== SHOW RESULT =====
function showResult() {
  if (evalTimerInterval) clearInterval(evalTimerInterval);
  document.getElementById('evalQuiz').classList.add('hidden');
  document.getElementById('evalResult').classList.remove('hidden');

  let correct = 0;
  questions.forEach((q, i) => {
    if (userAnswers[i] === q.answer) correct++;
  });

  const wrong = questions.length - correct;
  const score = Math.round((correct / questions.length) * 100);

  // Animate score circle
  setTimeout(() => {
    const arc = document.getElementById('scoreArc');
    if (arc) {
      const circumference = 2 * Math.PI * 70;
      const offset = circumference - (score / 100 * circumference);
      arc.style.strokeDashoffset = offset;

      // Set color based on score
      let color = '#4caf50';
      if (score < 60) color = '#e53935';
      else if (score < 75) color = '#f57c00';
      else if (score < 90) color = '#1565c0';
      arc.setAttribute('stroke', color);
    }
  }, 100);

  // Animate counter
  animateCounter('scoreValue', 0, score, 1200);

  // Set stats
  setTimeout(() => {
    const statCorrect = document.getElementById('statCorrect');
    const statWrong = document.getElementById('statWrong');
    if (statCorrect) statCorrect.textContent = correct;
    if (statWrong) statWrong.textContent = wrong;
  }, 300);

  // Result message
  const msgEl = document.getElementById('resultMessage');
  const titleEl = document.getElementById('resultTitle');
  const subtitleEl = document.getElementById('resultSubtitle');
  const trophyEl = document.getElementById('resultTrophy');

  let msg, title, subtitle, trophy;
  if (score >= 90) {
    trophy = '🏆';
    title = 'Luar Biasa!';
    subtitle = 'Pemahaman biodiesel-mu sangat baik!';
    msg = `🌟 <strong>Selamat! Kamu mendapatkan nilai ${score}!</strong><br/>Penguasaan materimu tentang biodiesel sangat baik. Kamu telah memahami dengan baik prinsip transesterifikasi, alat laboratorium, dan proses pembuatan biodiesel. Terus pertahankan prestasi ini!`;
  } else if (score >= 75) {
    trophy = '🥈';
    title = 'Bagus Sekali!';
    subtitle = 'Pemahamanmu tentang biodiesel sudah baik.';
    msg = `✨ <strong>Nilai kamu ${score} – Bagus!</strong><br/>Kamu sudah memahami sebagian besar materi tentang biodiesel. Pelajari kembali bagian yang masih keliru untuk meningkatkan pemahamanmu.`;
  } else if (score >= 60) {
    trophy = '🥉';
    title = 'Cukup Baik';
    subtitle = 'Masih ada beberapa hal yang perlu dipelajari lagi.';
    msg = `📚 <strong>Nilai kamu ${score} – Cukup.</strong><br/>Pemahamanmu tentang biodiesel sudah cukup, namun masih ada beberapa konsep yang perlu diperkuat. Pelajari kembali materi di Dashboard dan ulangi simulasi.`;
  } else {
    trophy = '📖';
    title = 'Perlu Belajar Lebih';
    subtitle = 'Jangan menyerah, pelajari materinya lagi!';
    msg = `💪 <strong>Nilai kamu ${score} – Perlu ditingkatkan.</strong><br/>Jangan putus asa! Kembali ke Dashboard, pelajari materi biodiesel dengan seksama, lakukan simulasi ulang, dan coba evaluasi lagi. Kamu pasti bisa!`;
  }

  if (trophyEl) trophyEl.textContent = trophy;
  if (titleEl) titleEl.textContent = title;
  if (subtitleEl) subtitleEl.textContent = subtitle;
  if (msgEl) msgEl.innerHTML = msg;

  // Save to session
  const user = getUser();
  if (user) {
    user.evalScore = score;
    user.evalDone = true;
    user.evalCorrect = correct;
    user.evalWrong = wrong;
    saveUser(user);
  }
}

function animateCounter(id, from, to, duration) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = Date.now();
  const timer = setInterval(() => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const val = Math.round(from + (to - from) * easeOut(progress));
    el.textContent = val;
    if (progress >= 1) clearInterval(timer);
  }, 16);
}

function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

// ===== REVIEW =====
function showReview() {
  const reviewSection = document.getElementById('reviewSection');
  const reviewList = document.getElementById('reviewList');
  if (!reviewSection || !reviewList) return;

  reviewSection.classList.toggle('hidden');
  if (reviewSection.classList.contains('hidden')) return;

  reviewList.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  questions.forEach((q, i) => {
    const userAns = userAnswers[i];
    const isCorrect = userAns === q.answer;

    const item = document.createElement('div');
    item.className = 'review-item ' + (isCorrect ? 'rv-correct' : 'rv-wrong');
    item.innerHTML = `
      <div class="review-q-num">Soal ${i + 1} ${isCorrect ? '✅' : '❌'}</div>
      <div class="review-q-text">${q.text}</div>
      <div class="review-answers">
        <div class="rv-answer">
          <span class="rv-label ${isCorrect ? 'user-correct' : 'user-wrong'}">
            ${isCorrect ? '✅ Jawabanmu:' : '❌ Jawabanmu:'}
          </span>
          <span>${letters[userAns]}. ${q.options[userAns]}</span>
        </div>
        ${!isCorrect ? `
        <div class="rv-answer">
          <span class="rv-label correct-ans">✅ Jawaban benar:</span>
          <span>${letters[q.answer]}. ${q.options[q.answer]}</span>
        </div>` : ''}
      </div>
      <div class="review-explanation">💡 <strong>Pembahasan:</strong> ${q.explanation}</div>
    `;
    reviewList.appendChild(item);
  });

  reviewSection.scrollIntoView({ behavior: 'smooth' });
}

// ===== RETRY =====
function retryEval() {
  if (!confirm('Yakin ingin mengulang evaluasi dari awal?')) return;
  currentQ = 0;
  userAnswers = new Array(questions.length).fill(null);
  document.getElementById('evalResult').classList.add('hidden');
  document.getElementById('evalQuiz').classList.remove('hidden');

  // Reset score arc
  const arc = document.getElementById('scoreArc');
  if (arc) arc.style.strokeDashoffset = '440';

  buildDots();
  renderQuestion();
  startEvalTimer();
}
