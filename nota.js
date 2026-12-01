const syllabus = 'https://isomer-user-content.by.gov.sg/334/15582317-49e6-4754-8a93-f02bd8191851/K356_y27_sy.pdf';
const icons = {
  search: '<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5 5"/>',
  bulb: '<path d="M9 18h6m-5 3h4m-5-6c0-2-3-3-3-7a6 6 0 0 1 12 0c0 4-3 5-3 7z"/>',
  book: '<path d="M4 4h12v7M4 4v16h6M7 8h5m-5 4h4m2 5 6-6 3 3-6 6-4 1z"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  ear: '<path d="M6 9a6 6 0 0 1 12 0c0 4-4 4-4 8a3 3 0 1 1-6 0m1-7a3 3 0 1 1 6 0"/>',
  brain: '<path d="M12 5c-2-4-7-2-7 2-4 1-4 7-1 9 0 4 5 5 8 2 3 3 8 2 8-2 3-2 3-8-1-9 0-4-5-6-7-2v13M5 8l3 2m11-2-3 2"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const steps = [
  ['fahami','Fahami','Kenal pasti fokus pernyataan.','search'],
  ['rancang','Rancang','Bina pandangan dan jana idea.','bulb'],
  ['kembangkan','Kembangkan','Huraikan idea dengan I-P-C-K.','book'],
  ['sampaikan','Sampaikan','Bicara dengan jelas dan yakin.','mic'],
];
const keywords = [
  ['Masyarakat','Siapakah yang terlibat?','Orang awam, penduduk, jiran dan anggota masyarakat.'],
  ['peranan penting','Apakah tanggungjawab masyarakat?','Tindakan dan sumbangan masyarakat dalam menangani masalah jenayah.'],
  ['mencegah jenayah','Apakah matlamatnya?','Mengelakkan atau mengurangkan kejadian jenayah.'],
];
const types = [
  ['Kepentingan','Amalan membaca penting dalam kehidupan remaja.','Mengapakah amalan ini penting?'],
  ['Peranan','Ibu bapa memainkan peranan penting dalam membentuk sahsiah anak-anak.','Bagaimanakah ibu bapa dapat memainkan peranan tersebut?'],
  ['Kesan','Penggunaan media sosial secara berlebihan menjejaskan kehidupan remaja.','Apakah kesannya terhadap kehidupan remaja?'],
  ['Usaha','Pelbagai usaha perlu dilakukan untuk menjaga alam sekitar.','Apakah usaha yang boleh dilakukan?'],
  ['Cabaran','Remaja menghadapi pelbagai cabaran dalam mengamalkan gaya hidup sihat.','Apakah cabaran yang dihadapi oleh remaja?'],
  ['Perbandingan','Pembelajaran secara bersemuka lebih berkesan daripada pembelajaran dalam talian.','Mengapakah satu kaedah dianggap lebih berkesan?'],
  ['Penilaian','Teknologi membawa lebih banyak manfaat daripada keburukan.','Sejauh manakah kamu bersetuju dengan pernyataan ini?'],
];
const observations = [
  ['eye','Apakah yang kamu lihat?','Penduduk menjalankan rondaan di kawasan kejiranan.'],
  ['ear','Apakah yang kamu dengar?','Penduduk menjelaskan bahawa rondaan membantu menjaga keselamatan.'],
  ['brain','Apakah yang dapat kamu simpulkan?','Kerjasama penduduk membantu mengesan kegiatan yang mencurigakan dengan lebih awal.'],
  ['bulb','Isi yang boleh dikembangkan','Masyarakat dapat membantu pihak berkuasa mengesan kegiatan yang mencurigakan.'],
];
const ipck = [
  ['I','Isi','Apakah idea utama kamu?'],
  ['P','Penjelasan','Mengapa atau bagaimana?'],
  ['C','Contoh','Apakah bukti atau contoh yang menyokong isi kamu?'],
  ['K','Kaitan','Bagaimanakah isi ini menjawab fokus pernyataan?'],
];
const phrases = [
  ['Pengenalan','Pada hemat saya, …','Saya berpendapat bahawa …'],
  ['Isi','Antara sebab utama ialah …','Selain itu, masyarakat boleh …'],
  ['Penjelasan','Hal ini demikian kerana …','Langkah ini berkesan kerana …'],
  ['Contoh dan Bukti','Berdasarkan video yang ditonton, …','Sebagai contoh, …'],
  ['Kaitan','Jelaslah bahawa …','Dengan demikian, …'],
  ['Pandangan Lain','Walaupun ada yang berpendapat bahawa …, …','Namun begitu, saya tetap berpendirian bahawa …'],
  ['Penutup','Kesimpulannya, …','Secara keseluruhannya, …'],
];
const model = [
  ['Pengenalan','Pada hemat saya, masyarakat memainkan peranan penting dalam usaha mencegah jenayah. Tanggungjawab ini tidak seharusnya dipikul oleh pihak polis semata-mata.'],
  ['Isi Pertama',observations[3][2],'Hal ini demikian kerana penduduk lebih mengenali keadaan di kawasan kejiranan mereka. Mereka dapat mengesan kegiatan luar biasa dengan lebih awal dan melaporkannya kepada pihak berkuasa.','Sebagai contoh, video tersebut menunjukkan penduduk menjalankan rondaan secara berkumpulan.','Jelaslah bahawa keprihatinan masyarakat dapat membantu menjamin keselamatan kawasan kejiranan.'],
  ['Isi Kedua','Selain itu, masyarakat dapat meningkatkan kesedaran tentang pencegahan jenayah.','Perkongsian maklumat membolehkan orang ramai mengenal pasti ancaman dan mengambil langkah berjaga-jaga.','Sebagai contoh, anggota masyarakat boleh berkongsi maklumat tentang taktik penipuan dalam talian dengan ahli keluarga, khususnya warga emas.','Dengan adanya kesedaran ini, risiko seseorang menjadi mangsa jenayah dapat dikurangkan.'],
  ['Penutup','Kesimpulannya, kerjasama antara masyarakat dengan pihak berkuasa amat penting dalam usaha mencegah jenayah. Setiap anggota masyarakat perlu memainkan peranan demi menjamin keselamatan bersama.'],
];
const checklist = [
  'Saya memahami fokus pernyataan.',
  'Saya menyatakan pandangan dengan jelas.',
  'Saya mengemukakan isi yang berbeza dan relevan.',
  'Saya menghuraikan isi menggunakan I-P-C-K.',
  'Saya menggunakan bukti yang relevan daripada video.',
  'Saya menyampaikan idea dengan jelas dan lancar.',
  'Saya menamatkan penyampaian dalam masa dua minit.',
];
const prep = [
  ['1 minit','Fahami pernyataan.'],['3 minit','Tonton video dan catat bukti.'],
  ['2 minit','Tentukan pandangan dan pilih isi.'],['3 minit','Kembangkan isi menggunakan I-P-C-K.'],
  ['1 minit','Semak dan raptai penyampaian.'],
];
const compare = (cards) => `<div class="bml-note-compare">${cards.map(([title, body]) => `<div><h4>${title}</h4>${body}</div>`).join('')}</div>`;
const options = rows => rows.map(([name], index) => `<option value="${index}">${name}</option>`).join('');
const illustration = (file, alt, lazy = true) => `<img src="./assets/nota/${file}.webp${lazy ? '' : '?v=2'}" width="720" height="480" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
const noteList = items => `<ul class="bml-note-lines">${items.map(text => `<li>${text}</li>`).join('')}</ul>`;
const noteJump = (target, text) => `<a href="#nota-perbualan/${target}">${text}</a>`;
const initial = word => `<strong>${word[0]}</strong>${word.slice(1)}`;
const keyword = i => `<button class="bml-note-key" type="button" data-keyword="${i}" aria-pressed="false" aria-controls="bml-keyword-help">${keywords[i][0]}</button>`;
const sectionHead = (id, step, label) => `<h2 id="${id}" tabindex="-1"><span class="bml-note-step">${step}</span> ${label}</h2>`;

function pageMarkup() {
  return `<article class="bml-nota" aria-label="Nota Lisan BML">
    <section class="bml-note-hero">
      <div><p class="bml-note-eyebrow">Nota Lisan · K356</p><h1>Daripada Idea Kepada Penyampaian</h1>
        <p>Fahami pernyataan, bina hujah dan sampaikan pandangan kamu.</p>
        <ul class="bml-note-times"><li>10 minit persediaan</li><li>2 minit penyampaian</li></ul>
        <p class="bml-note-small">Kertas 3, Bahagian A · Penyampaian Lisan hingga dua minit.</p>
      </div>
      ${illustration('pelajar-penyampaian','Seorang pelajar menyampaikan pandangannya sambil memegang kad catatan.',false)}
    </section>

    <nav class="bml-note-nav" aria-label="Langkah pembelajaran">
      <div class="bml-note-nav-grid">${steps.map(([id,name,hint,graphic],i) => `<a href="#nota-perbualan/${id}">${icon(graphic)}<span><small>0${i+1}</small> <strong>${name}</strong><span>${hint}</span></span></a>`).join('')}</div>
      <div class="bml-note-shortcuts">${noteJump('contoh','Contoh Lengkap')} ${noteJump('latihan','Latihan Penyampaian')}</div>
    </nav>

    <div class="bml-note-revision">
    <section class="bml-note-section">
      ${sectionHead('fahami','01','Fahami Pernyataan')}
      <ul class="bml-note-revision-list">
        <li><strong>Garisi kata kunci.</strong> Kenal pasti siapa, tindakan dan tujuannya.</li>
        <li><strong>Bezakan isu dan fokus.</strong> Isu ialah topik umum. Fokus ialah perkara khusus yang perlu kamu huraikan.</li>
        <li><strong>Kenal pasti kehendak.</strong> Adakah kamu perlu menghuraikan peranan, kesan atau perkara lain?</li>
      </ul>
      <details class="bml-note-extra">
        <summary>Lihat jenis pernyataan</summary>
        <label for="bml-note-type">Jenis pernyataan</label>
        <select id="bml-note-type">${options(types)}</select>
        <div class="bml-note-callout" id="bml-note-type-result" aria-live="polite"></div>
      </details>
    </section>

    <section class="bml-note-section">
      ${sectionHead('rancang','02','Rancang Penyampaian')}
      <ul class="bml-note-revision-list">
        <li><strong>Nyatakan pandangan</strong> yang menjawab fokus pernyataan.</li>
        <li><strong>Catat bukti.</strong> Apakah yang kamu lihat, dengar dan boleh simpulkan daripada video?</li>
        <li><strong>Pilih isi yang berbeza.</strong> Untuk latihan, cuba huraikan dua isi yang relevan.</li>
      </ul>
    </section>

    <section class="bml-note-section">
      ${sectionHead('kembangkan','03','Kembangkan Idea')}
      <ul class="bml-note-ipck-revision" aria-label="Urutan hujah">
        ${ipck.map(([letter,label,prompt])=>`<li class="bml-ipck-${letter}"><span>${initial(label)}</span><p>${prompt}</p></li>`).join('')}
      </ul>
      <p>Gunakan bukti daripada video untuk menyokong isi yang sesuai.</p>
    </section>

    <section class="bml-note-section">
      ${sectionHead('sampaikan','04','Sampaikan')}
      <p>Cadangan masa untuk latihan dua minit</p>
      <ol class="bml-note-timeline bml-note-delivery">${[['15 saat','Pengenalan','Nyatakan pandangan.'],['45 saat','Isi 1','Huraikan dengan I-P-C-K.'],['45 saat','Isi 2','Huraikan dengan I-P-C-K.'],['15 saat','Penutup','Rumuskan pandangan.']].map(([time,label,hint])=>`<li><strong>${time}</strong><span>${label}</span><small>${hint}</small></li>`).join('')}</ol>
      <p>Sebut dengan jelas, pelbagaikan intonasi dan kawal kelajuan. Rujuk catatan apabila perlu.</p>
      <details class="bml-note-extra">
        <summary>Lihat frasa bantu</summary>
        <label for="bml-note-phrase">Frasa bantu</label>
        <select id="bml-note-phrase">${options(phrases)}</select>
        <div class="bml-note-callout" id="bml-note-phrase-result" aria-live="polite"></div>
      </details>
    </section>

    </div>

    <section class="bml-note-section">
      <h2 id="contoh" tabindex="-1">Contoh Lengkap</h2>
      <h3>Kesedaran Sivik dan Pencegahan Jenayah</h3>
      <div class="bml-note-callout">
        <p class="bml-note-statement">${keyword(0)} memainkan ${keyword(1)} dalam usaha ${keyword(2)}.</p>
        <div id="bml-keyword-help" aria-live="polite"><p>Pilih kata kunci untuk melihat maksudnya.</p></div>
      </div>
      <p><strong>Isu</strong> Jenayah · <strong>Fokus</strong> Peranan masyarakat dalam mencegah jenayah.</p>
      <details class="bml-note-extra">
        <summary>Daripada video kepada idea</summary>
        <div class="bml-note-video">
          <figure>${illustration('rondaan-kejiranan','Penduduk menjalankan rondaan berkumpulan di kawasan perumahan HDB.')}<figcaption>Contoh situasi dalam video rekaan</figcaption></figure>
          <ol>${observations.map(([graphic,label,answer])=>`<li>${icon(graphic)}<div><strong>${label}</strong><p>${answer}</p></div></li>`).join('')}</ol>
        </div>
      </details>
      <div class="bml-note-tabs" role="tablist" aria-label="Daripada catatan kepada penyampaian">
        <button type="button" role="tab" id="bml-notes-tab" aria-controls="bml-notes-panel" aria-selected="true">Catatan Persediaan</button>
        <button type="button" role="tab" id="bml-model-tab" aria-controls="bml-model-panel" aria-selected="false" tabindex="-1">Contoh Penyampaian</button>
      </div>
      <div id="bml-notes-panel" role="tabpanel" tabindex="0" aria-labelledby="bml-notes-tab">
        <p><strong>Pandangan</strong> Kerjasama masyarakat dengan pihak berkuasa.</p>
        ${compare([['Isi 1 – Mengesan kegiatan yang mencurigakan',noteList(['I · Membantu pihak berkuasa','P · Kenal kawasan kejiranan','C · Rondaan dalam video','K · Cegah jenayah lebih awal'])],['Isi 2 – Meningkatkan kesedaran masyarakat',noteList(['I · Kongsi maklumat pencegahan','P · Lebih peka terhadap ancaman','C · Maklumat tentang penipuan dalam talian','K · Kurangkan risiko menjadi mangsa'])]])}
        <p><strong>Penutup</strong> Kerjasama untuk keselamatan bersama.</p>
      </div>
      <div class="bml-note-model" id="bml-model-panel" role="tabpanel" tabindex="0" aria-labelledby="bml-model-tab" hidden>
        <label class="bml-note-check"><input type="checkbox" id="bml-note-annotate"> Tunjukkan Struktur I-P-C-K</label>
        <ul class="bml-note-flow" id="bml-model-key" hidden>${ipck.map(([letter, name]) => `<li class="bml-ipck-${letter}">${initial(name)}</li>`).join('')}</ul>
        ${model.map(([heading,...sentences]) => `<h3>${heading}</h3><p>${sentences.map((sentence,i)=>sentences.length === 1 ? sentence : `<span class="bml-ipck-${ipck[i][0]}" data-part="${ipck[i][0]}"><span class="bml-part-label" hidden>${ipck[i][0]} </span>${sentence}</span>`).join(' ')}</p>`).join('')}
      </div>
    </section>

    <section class="bml-note-section">
      <h2 id="latihan" tabindex="-1">Latihan Penyampaian</h2>
      <h3>Strategi persediaan 10 minit</h3>
      <p>Bahagikan masa menonton dan merancang mengikut panjang klip. Kamu boleh merujuk catatan semasa ujian.</p>
      <ol class="bml-note-timeline bml-note-prep">${prep.map(([time,task])=>`<li><strong>${time}</strong><span>${task}</span></li>`).join('')}</ol>
      <div class="bml-note-practice">
        <div class="bml-note-timer">
          <h3>Pemasa latihan</h3>
          <label for="bml-note-mode">Mod pemasa</label><select id="bml-note-mode"><option value="600">Persediaan – 10 minit</option><option value="120">Penyampaian – 2 minit</option></select>
          <div class="bml-note-clock">
            <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle id="bml-note-ring" cx="60" cy="60" r="52" pathLength="100" transform="rotate(-90 60 60)"/></svg>
            <span id="bml-note-time" role="timer" aria-live="off">10:00</span>
          </div>
          <p id="bml-note-timer-status" role="status"></p>
          <div class="bml-note-timer-actions"><button type="button" class="primary" id="bml-note-timer-action">Mula</button><button type="button" id="bml-note-timer-reset">Tetapkan Semula</button></div>
        </div>
        <div class="bml-note-review">
          <h3>Adakah kamu sudah bersedia?</h3>
          <p>Gunakan senarai semak ini untuk menilai latihan kamu. Rujuk <a href="#kriteria-lisan">Kriteria Lisan</a> untuk melihat jalur pemarkahan.</p>
          <div class="bml-note-checks">${checklist.map((item,i)=>`<label class="bml-note-check"><input type="checkbox" data-bml-check="${i}"> ${item}</label>`).join('')}</div>
          <p id="bml-note-check-status" role="status"></p>
          <button type="button" id="bml-note-check-reset">Tetapkan Semula Senarai Semak</button>
        </div>
      </div>
      <p class="bml-note-source"><a href="${syllabus}">Sukatan pelajaran rasmi K356 (2027) · Kertas 3</a></p>
    </section>
  </article>`;
}

export function renderNota(main) {
  main.innerHTML = pageMarkup();
  const root = main.querySelector('.bml-nota');
  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];

  for (const button of $$('[data-keyword]')) {
    const showKeyword = () => {
      const [,question,answer] = keywords[Number(button.dataset.keyword)];
      $('#bml-keyword-help').innerHTML = `<p><strong>${question}</strong> ${answer}</p>`;
      for (const key of $$('[data-keyword]')) key.setAttribute('aria-pressed', String(key === button));
    };
    button.onclick = showKeyword;
    button.onpointerenter = event => {
      if (event.pointerType === 'mouse') showKeyword();
    };
  }
  const statementType = $('#bml-note-type');
  statementType.onchange = () => {
    const [,example,prompt] = types[Number(statementType.value)];
    $('#bml-note-type-result').innerHTML = `<p>${example}</p><p><strong>Soalan panduan</strong> ${prompt}</p>`;
  };
  statementType.onchange();
  const phrase = $('#bml-note-phrase');
  phrase.onchange = () => {
    $('#bml-note-phrase-result').innerHTML = noteList(phrases[Number(phrase.value)].slice(1));
  };
  phrase.onchange();

  const tabs = $$('[role="tab"]');
  function showTab(index) {
    tabs.forEach((tab,i) => {
      const active = index === i;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      $(`#${tab.getAttribute('aria-controls')}`).hidden = !active;
    });
  }
  tabs.forEach((tab,index) => {
    tab.onclick = () => showTab(index);
    tab.onkeydown = event => {
      const destinations = {ArrowLeft: 1-index, ArrowRight: 1-index, Home: 0, End: 1};
      const next = destinations[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      showTab(next);
      tabs[next].focus();
    };
  });
  const annotation = $('#bml-note-annotate');
  annotation.onchange = () => {
    $('#bml-model-panel').classList.toggle('bml-note-annotated', annotation.checked);
    $('#bml-model-key').hidden = !annotation.checked;
    for (const label of $$('.bml-part-label')) label.hidden = !annotation.checked;
  };

  const checkKey = 'teman-lisan-bml.nota.checklist.v1';
  const checks = $$('[data-bml-check]');
  let saved = [];
  try {
    const stored = JSON.parse(localStorage.getItem(checkKey));
    if (Array.isArray(stored)) saved = stored;
  } catch {}
  checks.forEach((check,index) => { check.checked = saved[index] === true; });
  function showChecklist(save = false) {
    const values = checks.map(check => check.checked);
    const count = values.filter(Boolean).length;
    $('#bml-note-check-status').textContent = count === checks.length
      ? 'Syabas! Teruskan latihan dengan pernyataan yang lain.'
      : `${count} daripada ${checks.length} disemak`;
    if (save) {
      try { localStorage.setItem(checkKey, JSON.stringify(values)); } catch {}
    }
  }
  checks.forEach(check => { check.onchange = () => showChecklist(true); });
  $('#bml-note-check-reset').onclick = () => {
    checks.forEach(check => { check.checked = false; });
    showChecklist(true);
  };
  showChecklist();

  const timer = $('#bml-note-time');
  const mode = $('#bml-note-mode');
  const action = $('#bml-note-timer-action');
  const status = $('#bml-note-timer-status');
  const ring = $('#bml-note-ring');
  let remainder = Number(mode.value) * 1000;
  let deadline = null;
  let interval = null;
  let paused = false;
  function stop() {
    clearInterval(interval);
    interval = null;
    deadline = null;
  }
  function display() {
    const seconds = Math.ceil(remainder / 1000);
    const warning = seconds <= 15 && seconds > 0;
    timer.textContent = `${String(Math.floor(seconds / 60)).padStart(2,'0')}:${String(seconds % 60).padStart(2,'0')}`;
    ring.setAttribute('stroke-dasharray', `${remainder / (Number(mode.value) * 10)} 100`);
    timer.closest('.bml-note-clock').classList.toggle('bml-note-warning', warning);
    const message = seconds === 0 ? 'Masa tamat.' : warning ? 'Baki 15 saat atau kurang.' : '';
    if (status.textContent !== message) status.textContent = message;
  }
  function tick() {
    if (deadline === null) return;
    remainder = Math.max(0, deadline - performance.now());
    if (remainder === 0) {
      stop();
      action.textContent = 'Mula';
    }
    display();
  }
  function resetTimer() {
    stop();
    paused = false;
    remainder = Number(mode.value) * 1000;
    action.textContent = 'Mula';
    display();
  }
  action.onclick = () => {
    if (deadline !== null) {
      tick();
      if (remainder === 0) return;
      stop();
      paused = true;
      action.textContent = 'Sambung';
      return;
    }
    if (!paused) remainder = Number(mode.value) * 1000;
    paused = false;
    deadline = performance.now() + remainder;
    action.textContent = 'Jeda';
    interval = setInterval(tick, 125);
    tick();
  };
  mode.onchange = resetTimer;
  $('#bml-note-timer-reset').onclick = resetTimer;
  document.addEventListener('visibilitychange', tick);
  resetTimer();
  return () => {
    stop();
    document.removeEventListener('visibilitychange', tick);
  };
}
