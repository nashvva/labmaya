// =============================================
//   BioLab Virtual - Simulasi Logic
//   Interaktif: user yang melakukan setiap aksi
// =============================================

let currentStage = 0;
const totalStages = 9;
const stageLabels = [
  'Pengantar',
  'Tahap 1: Penyaringan & Pemanasan Awal',
  'Tahap 2: Pembuatan Larutan Metoksida',
  'Tahap 3: Transesterifikasi Tahap 1 (80%)',
  'Tahap 4: Pemisahan Biodiesel & Gliserol 1',
  'Tahap 5: Transesterifikasi Tahap 2 (20%)',
  'Tahap 6: Pemisahan Biodiesel & Gliserol 2',
  'Tahap 7: Pencucian Biodiesel',
  'Tahap 8: Pemurnian & Pengeringan'
];

// ===== NAVIGATION =====
function updateStageUI() {
  document.querySelectorAll('.sim-stage').forEach(s => s.classList.remove('active'));
  const cur = document.getElementById('stage-' + currentStage);
  if (cur) cur.classList.add('active');

  document.querySelectorAll('.step-ind').forEach((el, i) => {
    el.classList.remove('active', 'done');
    if (i === currentStage) el.classList.add('active');
    else if (i < currentStage) el.classList.add('done');
  });

  const pct = Math.round(((currentStage + 1) / totalStages) * 100);
  const fill = document.getElementById('simProgressFill');
  const label = document.getElementById('simProgressLabel');
  if (fill)  fill.style.width = pct + '%';
  if (label) label.textContent = 'Tahap ' + (currentStage + 1) + ' dari ' + totalStages;

  const prevBtn  = document.getElementById('prevBtn');
  const nextBtn  = document.getElementById('nextBtn');
  const stageLbl = document.getElementById('stageLabel');
  if (prevBtn)  prevBtn.disabled = currentStage === 0;
  if (stageLbl) stageLbl.textContent = stageLabels[currentStage];

  if (nextBtn) {
    if (currentStage === totalStages - 1) {
      nextBtn.textContent = '✅ Selesai';
      nextBtn.onclick = finishSimulation;
    } else {
      nextBtn.textContent = 'Selanjutnya →';
      nextBtn.onclick = nextStage;
    }
  }

  saveProgress(pct);
}

function nextStage() {
  const stage = document.getElementById('stage-' + currentStage);
  const question = stage && stage.querySelector('.stage-question');
  if (question && !question.querySelector('input[type="radio"]:checked')) {
    alert('Jawab pertanyaan pada tahap ini sebelum melanjutkan.');
    question.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  if (currentStage < totalStages - 1) {
    currentStage++;
    updateStageUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function prevStage() {
  if (currentStage > 0) {
    currentStage--;
    updateStageUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function gotoStage(i) {
  currentStage = i;
  updateStageUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function finishSimulation() {
  saveProgress(100);
  alert('🎉 Selamat! Simulasi selesai. Kamu siap mengerjakan evaluasi!');
  window.location.href = 'evaluasi.html';
}

function saveProgress(pct) {
  const user = getUser();
  if (user) {
    user.simProgress = pct;
    if (pct >= 100) user.simDone = true;
    saveUser(user);
  }
}

// =============================================
//   STAGE 3 — PERSIAPAN
//   User klik tombol setiap sub-langkah
// =============================================

let prepStep = 0;

function doStep(stepNum) {
  // stepNum: 1,2,3,4
  const btn = document.getElementById('prepBtn' + stepNum);
  const card = document.getElementById('psc' + stepNum);
  if (!btn || !card) return;

  // Nonaktifkan tombol ini
  btn.disabled = true;
  btn.textContent = '✅ Selesai';
  btn.style.background = 'var(--green)';
  card.classList.add('active-step');

  // Animasi visual per langkah
  if (stepNum === 1) {
    // Minyak terisi di erlenmeyer
    animateOilPour();
  } else if (stepNum === 2) {
    // NaOH masuk beaker
    animateNaohAdd();
  } else if (stepNum === 3) {
    // Metanol dituang + NaOH larut
    animateMethanolPour();
  } else if (stepNum === 4) {
    // Flask siap campuran
    const mixFlask = document.getElementById('mixFlask');
    if (mixFlask) {
      mixFlask.style.transition = 'opacity 0.8s';
      mixFlask.style.opacity = '1';
    }
    // Aktifkan tombol ke tahap berikutnya
    showMessage('prep', '✅ Semua bahan siap! Klik "Selanjutnya" untuk memulai reaksi.');
  }

  prepStep = stepNum;
}

function animateOilPour() {
  const oilFlask = document.getElementById('oilFlask');
  if (oilFlask) {
    oilFlask.style.animation = 'none';
    oilFlask.style.transform = 'rotate(-15deg) translateY(-10px)';
    setTimeout(() => { oilFlask.style.transform = 'none'; }, 1200);
  }
}

function animateNaohAdd() {
  const granules = document.getElementById('naohGranules');
  if (!granules) return;
  let op = 1;
  const gt = setInterval(() => {
    op -= 0.08;
    granules.setAttribute('opacity', Math.max(op, 0));
    if (op <= 0) clearInterval(gt);
  }, 80);
}

function animateMethanolPour() {
  const ml = document.getElementById('methLiquid');
  const bubbles = document.getElementById('prepBubbles');
  if (ml) {
    // Naikkan level cairan
    let yPos = 70;
    const timer = setInterval(() => {
      yPos = Math.max(yPos - 2, 50);
      ml.setAttribute('y', yPos);
      if (yPos <= 50) {
        clearInterval(timer);
        // Warna berubah jadi ungu (metoksida terbentuk)
        setTimeout(() => {
          if (ml) {
            ml.style.transition = 'fill 2s';
            ml.setAttribute('fill', '#ce93d8');
          }
          if (bubbles) {
            bubbles.setAttribute('opacity', '1');
            setTimeout(() => bubbles.setAttribute('opacity', '0'), 3000);
          }
          showMessage('prep', '🔥 Reaksi eksotermis! Larutan berubah menjadi ungu — metoksida berhasil dibuat.');
        }, 500);
      }
    }, 60);
  }
}

function showMessage(prefix, msg) {
  const el = document.getElementById(prefix + 'Msg');
  if (el) {
    // isi span teks kedua di dalam .stage-msg
    const spans = el.querySelectorAll('span');
    if (spans.length >= 2) spans[1].textContent = msg;
    else el.textContent = msg;
    el.style.display = 'flex';
  }
}

// =============================================
//   STAGE 4 — REAKSI TAHAP I
//   User harus: set suhu → aktifkan adukan → tambah metoksida → mulai reaksi
// =============================================

let stir1 = false, timer1Interval = null, rxn1Sec = 0;
let rxn1_metoksidaAdded = false;

function updateTemp1(val) {
  const disp = document.getElementById('temp1Display');
  if (disp) disp.textContent = val + '°C';
  const tempLabel = document.getElementById('rxn1TempLabel');
  if (tempLabel) tempLabel.textContent = val + '°C';
  const fill = document.getElementById('rxn1TempFill');
  if (fill) {
    const h = 20 + ((val - 25) / 40) * 55;
    fill.setAttribute('height', h);
    fill.setAttribute('y', 155 - h);
  }
  const steam = document.getElementById('rxn1Steam');
  if (steam) steam.setAttribute('opacity', val >= 55 ? '1' : '0');
}

function toggleStir1() {
  stir1 = !stir1;
  const btn = document.getElementById('stir1Btn');
  const bar = document.getElementById('rxn1StirBar');
  const swirl = document.getElementById('stirSwirl');
  if (btn) {
    btn.textContent = stir1 ? '⏹ Berhenti' : '▶ Aktifkan';
    btn.classList.toggle('on', stir1);
  }
  if (bar) bar.style.animationPlayState = stir1 ? 'running' : 'paused';
  if (swirl) swirl.setAttribute('opacity', stir1 ? '1' : '0');
}

function addMetoxide1() {
  rxn1_metoksidaAdded = true;
  const btn = document.getElementById('add1Btn');
  if (btn) { btn.textContent = '✅ Ditambahkan'; btn.disabled = true; btn.classList.add('on'); }
  // Visual: level naik
  const liq = document.getElementById('rxn1Liquid');
  if (liq) {
    liq.setAttribute('y', '90');
    liq.setAttribute('height', '90');
  }
  setStatus1('Metoksida ditambahkan ke minyak. Sekarang mulai reaksi!');
}

function startReaction1() {
  const temp = parseInt(document.getElementById('temp1Slider').value);
  if (temp < 55) {
    alert('⚠️ Naikkan suhu ke minimal 55°C terlebih dahulu!');
    document.getElementById('temp1Slider').focus();
    return;
  }
  if (!stir1) {
    alert('⚠️ Aktifkan pengadukan terlebih dahulu!');
    return;
  }
  if (!rxn1_metoksidaAdded) {
    alert('⚠️ Tambahkan larutan metoksida ke dalam labu terlebih dahulu!');
    return;
  }

  const startBtn = document.getElementById('startRxn1Btn');
  if (startBtn) { startBtn.disabled = true; startBtn.textContent = '⏳ Reaksi Berlangsung...'; }

  setStatus1('Reaksi transesterifikasi tahap I berlangsung...', 'running');

  // Timer
  timer1Interval = setInterval(() => {
    rxn1Sec++;
    const el = document.getElementById('timer1');
    if (el) el.textContent = formatTime(rxn1Sec);
  }, 1000);

  // Bubbles muncul
  const bubbles = document.getElementById('rxn1Bubbles');
  if (bubbles) bubbles.setAttribute('opacity', '1');

  // Warna berubah setelah 3s: kuning → hijau muda (biodiesel forming)
  setTimeout(() => {
    const g1top = document.getElementById('g1top');
    const g1bot = document.getElementById('g1bot');
    if (g1top) g1top.setAttribute('stop-color', '#f0fff4');
    if (g1bot) g1bot.setAttribute('stop-color', '#c8e6c9');
  }, 3000);

  // Selesai setelah 10s simulasi
  setTimeout(() => {
    clearInterval(timer1Interval);
    if (bubbles) {
      let op = 1;
      const bt = setInterval(() => { op -= 0.05; bubbles.setAttribute('opacity', Math.max(op, 0)); if (op <= 0) clearInterval(bt); }, 100);
    }
    setStatus1('✅ Reaksi tahap I selesai! Campuran siap dipisahkan.', 'done');
    if (startBtn) {
      startBtn.textContent = '✅ Tahap I Selesai';
      startBtn.style.background = 'var(--green)';
    }
  }, 10000);
}

function setStatus1(msg, state = 'running') {
  const dot = document.getElementById('statusDot1');
  const txt = document.getElementById('statusText1');
  if (dot) dot.className = 'status-dot ' + state;
  if (txt) txt.textContent = msg;
}

// =============================================
//   STAGE 5 — PEMISAHAN I
//   User klik tombol, tonton animasi pemisahan
// =============================================

function startSep1() {
  const btn = document.getElementById('sep1Btn');
  const status = document.getElementById('sep1Status');
  if (btn) { btn.disabled = true; btn.textContent = '⏳ Didiamkan...'; }
  if (status) status.textContent = '⏳ Campuran dimasukkan ke corong pisah...';

  // Fading mixed layer
  setTimeout(() => {
    const mix = document.getElementById('sep1Mixed');
    if (mix) { mix.style.transition = 'opacity 2s'; mix.style.opacity = '0'; }
    const ml = document.getElementById('sep1MixLabel');
    if (ml) ml.setAttribute('opacity', '0');
  }, 1000);

  // Show two layers
  setTimeout(() => {
    const bio = document.getElementById('sep1Bio');
    const gly = document.getElementById('sep1Gly');
    const line = document.getElementById('sep1Line');
    const bl = document.getElementById('sep1BioLabel');
    const gl = document.getElementById('sep1GlyLabel');
    if (bio) { bio.style.transition = 'opacity 1.5s'; bio.setAttribute('opacity', '0.95'); }
    if (gly) { gly.style.transition = 'opacity 1.5s'; gly.setAttribute('opacity', '0.95'); }
    if (line) { line.style.transition = 'opacity 1s'; line.setAttribute('opacity', '1'); }
    if (bl) { bl.style.transition = 'opacity 1.5s'; bl.setAttribute('opacity', '1'); }
    if (gl) { gl.style.transition = 'opacity 1.5s'; gl.setAttribute('opacity', '1'); }

    // Drop falls
    const drop = document.getElementById('sep1Drop');
    if (drop) {
      drop.setAttribute('opacity', '1');
      let y = 250;
      const dt = setInterval(() => {
        y += 3;
        drop.setAttribute('y', y);
        if (y > 290) { clearInterval(dt); drop.setAttribute('opacity', '0'); }
      }, 40);
    }
  }, 3000);

  // Final
  setTimeout(() => {
    if (status) {
      status.innerHTML = '✅ <strong>Dua lapisan terbentuk!</strong><br/>Biodiesel atas, Gliserol bawah.';
      status.style.color = 'var(--green)';
    }
    if (btn) { btn.textContent = '✅ Pemisahan Selesai'; btn.style.background = 'var(--green)'; }
    const bioCard = document.getElementById('sep1BioCard');
    const glyCard = document.getElementById('sep1GlyCard');
    if (bioCard) bioCard.style.opacity = '1';
    if (glyCard) glyCard.style.opacity = '1';
  }, 4800);
}

// =============================================
//   STAGE 6 — REAKSI TAHAP II
//   User lakukan lagi: suhu → aduk → metoksida segar → mulai
// =============================================

let stir2 = false, timer2Interval = null, rxn2Sec = 0;
let rxn2_metoksidaAdded = false;

function updateTemp2(val) {
  const disp = document.getElementById('temp2Display');
  if (disp) disp.textContent = val + '°C';
  const tempLabel = document.getElementById('rxn2TempLabel');
  if (tempLabel) tempLabel.textContent = val + '°C';
  const fill = document.getElementById('rxn2TempFill');
  if (fill) {
    const h = 20 + ((val - 25) / 40) * 55;
    fill.setAttribute('height', h);
    fill.setAttribute('y', 155 - h);
  }
  const steam = document.getElementById('rxn2Steam');
  if (steam) steam.setAttribute('opacity', val >= 55 ? '1' : '0');
}

function toggleStir2() {
  stir2 = !stir2;
  const btn = document.getElementById('stir2Btn');
  const bar = document.getElementById('rxn2StirBar');
  if (btn) { btn.textContent = stir2 ? '⏹ Berhenti' : '▶ Aktifkan'; btn.classList.toggle('on', stir2); }
  if (bar) bar.style.animationPlayState = stir2 ? 'running' : 'paused';
}

function addMetoxide2() {
  rxn2_metoksidaAdded = true;
  const btn = document.getElementById('add2Btn');
  if (btn) { btn.textContent = '✅ Ditambahkan'; btn.disabled = true; btn.classList.add('on'); }
  setStatus2('Metoksida segar ditambahkan. Sekarang mulai reaksi!');
}

function startReaction2() {
  const temp = parseInt(document.getElementById('temp2Slider').value);
  if (temp < 55) {
    alert('⚠️ Naikkan suhu ke minimal 55°C terlebih dahulu!');
    document.getElementById('temp2Slider').focus();
    return;
  }
  if (!stir2) {
    alert('⚠️ Aktifkan pengadukan terlebih dahulu!');
    return;
  }
  if (!rxn2_metoksidaAdded) {
    alert('⚠️ Tambahkan metoksida segar terlebih dahulu!');
    return;
  }

  const startBtn = document.getElementById('startRxn2Btn');
  if (startBtn) { startBtn.disabled = true; startBtn.textContent = '⏳ Reaksi Tahap II Berlangsung...'; }

  setStatus2('Reaksi transesterifikasi tahap II berlangsung...', 'running');

  timer2Interval = setInterval(() => {
    rxn2Sec++;
    const el = document.getElementById('timer2');
    if (el) el.textContent = formatTime(rxn2Sec);
  }, 1000);

  const bubbles2 = document.getElementById('rxn2Bubbles');
  if (bubbles2) bubbles2.setAttribute('opacity', '1');

  setTimeout(() => {
    const g2top = document.getElementById('g2top');
    const g2bot = document.getElementById('g2bot');
    if (g2top) g2top.setAttribute('stop-color', '#e8f5e9');
    if (g2bot) g2bot.setAttribute('stop-color', '#81c784');
  }, 3000);

  setTimeout(() => {
    clearInterval(timer2Interval);
    if (bubbles2) {
      let op = 1;
      const bt = setInterval(() => { op -= 0.05; bubbles2.setAttribute('opacity', Math.max(op, 0)); if (op <= 0) clearInterval(bt); }, 100);
    }
    setStatus2('✅ Reaksi tahap II selesai! Konversi >98%. Siap dipurifikasi.', 'done');
    if (startBtn) {
      startBtn.textContent = '✅ Tahap II Selesai';
      startBtn.style.background = 'var(--green)';
    }
  }, 10000);
}

function setStatus2(msg, state = 'running') {
  const dot = document.getElementById('statusDot2');
  const txt = document.getElementById('statusText2');
  if (dot) dot.className = 'status-dot ' + state;
  if (txt) txt.textContent = msg;
}

// =============================================
//   STAGE 7 — PEMISAHAN II
// =============================================

function startSep2() {
  const btn = document.getElementById('sep2Btn');
  const status = document.getElementById('sep2Status');
  if (btn) { btn.disabled = true; btn.textContent = '⏳ Memisahkan...'; }
  if (status) status.textContent = '⏳ Didiamkan dalam corong pisah...';

  setTimeout(() => {
    const mix = document.getElementById('sep2Mixed');
    if (mix) { mix.style.transition = 'opacity 2s'; mix.style.opacity = '0'; }
    const ml = document.getElementById('sep2MixLabel');
    if (ml) ml.setAttribute('opacity', '0');
  }, 1000);

  setTimeout(() => {
    ['sep2Bio','sep2Gly','sep2Line','sep2BioLabel','sep2GlyLabel'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.style.transition = 'opacity 1.5s'; el.setAttribute('opacity', el.id.includes('Line') ? '1' : '0.95'); }
    });
  }, 3000);

  setTimeout(() => {
    if (status) {
      status.innerHTML = '✅ <strong>Biodiesel murni siap dicuci!</strong>';
      status.style.color = 'var(--green)';
    }
    if (btn) { btn.textContent = '✅ Selesai'; btn.style.background = 'var(--green)'; }
  }, 4800);
}

// =============================================
//   UTILS
// =============================================

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return m + ':' + s;
}

const stageQuestions = [
  'Apa tujuan utama dilakukan orientasi keselamatan sebelum memulai simulasi?',
  'Mengapa minyak jelantah perlu disaring dan dipanaskan pada tahap awal?',
  'Bahan apa yang dicampurkan untuk membentuk larutan metoksida?',
  'Berapa bagian metoksida yang digunakan pada transesterifikasi tahap pertama?',
  'Apa yang menjadi lapisan atas dan bawah setelah pemisahan tahap pertama?',
  'Mengapa transesterifikasi tahap kedua hanya menggunakan 20% metoksida?',
  'Apa manfaat memisahkan gliserol sebelum memasuki tahap kedua?',
  'Kapan proses pencucian biodiesel dapat dihentikan?',
  'Berapa suhu pengeringan biodiesel pada tahap pemurnian akhir?'
];

function buildStageQuestions() {
  for (let i = 0; i < totalStages; i++) {
    const stage = document.getElementById('stage-' + i);
    if (!stage || stage.querySelector('.stage-question')) continue;
    const options = i === 8
      ? ['80°C', '100°C', '120°C', '150°C']
      : i === 0
        ? ['Mencegah kecelakaan dan memastikan prosedur aman', 'Mempercepat reaksi', 'Mengurangi jumlah bahan', 'Mengubah warna biodiesel']
        : i === 2
          ? ['KOH dan metanol', 'Air dan gliserol', 'Minyak dan air', 'KOH dan aquades']
          : i === 3
            ? ['20%', '50%', '80%', '100%']
            : i === 7
              ? ['Air cucian menjadi jernih dan pH mendekati 7', 'Biodiesel berubah merah', 'Setelah satu kali cucian', 'Suhu air mencapai 80°C']
              : ['Untuk menjaga keselamatan dan memahami tujuan setiap proses', 'Untuk menghilangkan semua reaktan', 'Untuk menambah volume biodiesel', 'Untuk mempercepat pengeringan'];

    const card = document.createElement('div');
    card.className = 'stage-question';
    card.innerHTML = `<h4>Pertanyaan Tahap ${i === 0 ? 'Pengantar' : i}</h4><p>${stageQuestions[i]}</p>`;
    options.forEach((option, index) => {
      const label = document.createElement('label');
      label.innerHTML = `<input type="radio" name="stage-answer-${i}" value="${index}"> <span>${option}</span>`;
      card.appendChild(label);
    });
    stage.appendChild(card);
  }
}

function finishDrying() {
  const temp = document.getElementById('dryingTemp');
  const status = document.getElementById('dryingStatus');
  if (!temp || Number(temp.value) < 100) {
    alert('Atur suhu pengeringan hingga 100°C.');
    return;
  }
  if (status) status.innerHTML = 'Pengeringan selesai. Biodiesel telah mencapai kondisi murni.';
  const vessel = document.querySelector('.drying-vessel');
  if (vessel) vessel.classList.add('done');
}

window.addEventListener('DOMContentLoaded', function() {
  buildStageQuestions();
  updateStageUI();
  const dryingTemp = document.getElementById('dryingTemp');
  if (dryingTemp) {
    dryingTemp.addEventListener('input', function() {
      const value = document.getElementById('dryingTempValue');
      if (value) value.textContent = this.value + '°C';
    });
  }
});
