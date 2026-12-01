const syllabus = 'https://isomer-user-content.by.gov.sg/334/15582317-49e6-4754-8a93-f02bd8191851/K356_y27_sy.pdf';
const statement = 'Masyarakat memainkan peranan penting dalam usaha mencegah jenayah.';
const icons = {
  search: '<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5 5"/>',
  bulb: '<path d="M9 18h6m-5 3h4m-5-6c0-2-3-3-3-7a6 6 0 0 1 12 0c0 4-3 5-3 7z"/>',
  book: '<path d="M4 4h12v7M4 4v16h6M7 8h5m-5 4h4m2 5 6-6 3 3-6 6-4 1z"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  ear: '<path d="M6 9a6 6 0 0 1 12 0c0 4-4 4-4 8a3 3 0 1 1-6 0m1-7a3 3 0 1 1 6 0"/>',
  brain: '<path d="M12 5c-2-4-7-2-7 2-4 1-4 7-1 9 0 4 5 5 8 2 3 3 8 2 8-2 3-2 3-8-1-9 0-4-5-6-7-2v13M5 8l3 2m11-2-3 2"/>',
  speed: '<path d="M3 18a9 9 0 1 1 18 0H3Zm9-6 4-4"/>',
  voice: '<path d="M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"/>',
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
const quizzes = [
  ['Video menunjukkan penduduk menjalankan rondaan di kawasan kejiranan.',
    [['Penduduk sedang berjalan di kawasan kejiranan.','Ini sekadar menyatakan apa yang dilihat. Fikirkan sumbangan penduduk kepada keselamatan.'],
     ['Kerjasama penduduk dapat membantu mengesan kegiatan yang mencurigakan.','Tepat. Kamu mengaitkan rondaan dengan cara penduduk membantu mencegah jenayah.'],
     ['Kawasan kejiranan mempunyai banyak bangunan.','Bilangan bangunan tidak menjelaskan peranan penduduk dalam mencegah jenayah.']],1],
  ['Video menunjukkan murid menimbang lebihan makanan di kantin untuk mengurangkan pembaziran.',
    [['Murid menggunakan alat penimbang.','Ini ialah pemerhatian. Jelaskan cara maklumat daripada timbangan itu boleh digunakan.'],
     ['Kantin sekolah mempunyai banyak meja.','Maklumat ini tidak membantu menerangkan cara mengurangkan pembaziran makanan.'],
     ['Sekolah boleh menggunakan data lebihan makanan untuk menyesuaikan saiz hidangan.','Tepat. Kamu menunjukkan cara data dapat membantu sekolah mengurangkan pembaziran.']],2],
  ['Video menunjukkan seorang remaja membaca setiap hari dan mencatat perkataan baharu.',
    [['Amalan membaca secara tetap membantu remaja memperluas kosa kata.','Tepat. Kamu mengaitkan amalan membaca dengan manfaatnya kepada remaja.'],
     ['Remaja itu mempunyai buku catatan.','Ini sekadar menyebut alat yang digunakan. Tumpukan pada manfaat amalan membaca.'],
     ['Remaja patut membeli lebih banyak buku catatan.','Cadangan ini tidak menjelaskan bagaimana amalan membaca membantu remaja.']],0],
];
const ipck = [
  ['I','Isi','Apakah idea utama kamu?',observations[3][2]],
  ['P','Penjelasan','Mengapakah atau bagaimanakah perkara ini berlaku?','Penduduk lebih mengenali kawasan kejiranan mereka. Oleh itu, mereka dapat mengesan kegiatan luar biasa dengan lebih awal.'],
  ['C','Contoh','Apakah contoh atau bukti yang menyokong isi kamu?','Sebagai contoh, video tersebut menunjukkan penduduk menjalankan rondaan secara berkumpulan.'],
  ['K','Kaitan','Bagaimanakah isi ini berkaitan dengan pernyataan?','Jelaslah bahawa keprihatinan masyarakat dapat membantu mencegah jenayah.'],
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
  ['Isi Pertama',ipck[0][3],'Hal ini demikian kerana penduduk lebih mengenali keadaan di kawasan kejiranan mereka. Mereka dapat mengesan kegiatan luar biasa dengan lebih awal dan melaporkannya kepada pihak berkuasa.',ipck[2][3],'Jelaslah bahawa keprihatinan masyarakat dapat membantu menjamin keselamatan kawasan kejiranan.'],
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
const illustration = (file, alt, lazy = true) => `<img src="./assets/nota/${file}.webp" width="720" height="480" alt="${alt}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
const noteList = items => `<ul class="bml-note-lines">${items.map(text => `<li>${text}</li>`).join('')}</ul>`;
const noteJump = (target, text) => `<a href="#nota-perbualan/${target}">${text}</a>`;
const keyword = i => `<button class="bml-note-key" type="button" data-keyword="${i}" aria-pressed="false" aria-controls="bml-keyword-help">${keywords[i][0]}</button>`;
const sectionHead = (id, step, label) => `<h2 id="${id}" tabindex="-1"><span class="bml-note-step">${step}</span> ${label}</h2>`;

function pageMarkup() {
  return `<article class="bml-nota" aria-label="Nota Lisan BML">
    <section class="bml-note-hero">
      <div><p class="bml-note-eyebrow">Nota Lisan · K356</p><h1>Daripada Idea kepada Bicara</h1>
        <p>Pelajari cara memahami pernyataan, membina hujah dan menyampaikan pandangan dengan yakin.</p>
        <ul class="bml-note-times"><li>10 minit persediaan</li><li>2 minit penyampaian</li></ul>
        <p class="bml-note-small">Kertas 3, Bahagian A · Penyampaian Lisan hingga dua minit.</p>
      </div>
      ${illustration('pelajar-penyampaian','Seorang pelajar menyampaikan pandangannya sambil memegang kad catatan.',false)}
    </section>

    <nav class="bml-note-nav" aria-label="Langkah pembelajaran">
      <div class="bml-note-nav-grid">${steps.map(([id,name,hint,graphic],i) => `<a href="#nota-perbualan/${id}">${icon(graphic)}<span><small>0${i+1}</small> <strong>${name}</strong><span>${hint}</span></span></a>`).join('')}</div>
      <div class="bml-note-shortcuts">${noteJump('contoh','Contoh Lengkap')} ${noteJump('latihan','Latihan Penyampaian')}</div>
    </nav>

    <section class="bml-note-section">
      ${sectionHead('fahami','01','Fahami Pernyataan')}
      <p>Pilih kata kunci untuk mengenal pasti pihak yang terlibat, peranan dan matlamat.</p>
      <div class="bml-note-callout">
        <p class="bml-note-statement">${keyword(0)} memainkan ${keyword(1)} dalam usaha ${keyword(2)}.</p>
        <div id="bml-keyword-help" aria-live="polite"><p>Pilih satu kata kunci.</p></div>
      </div>
      <h3>Bezakan isu dengan fokus</h3>
      ${compare([['Isu','<p><strong>Jenayah</strong></p><p>Perkara umum yang dibincangkan.</p>'],['Fokus','<p><strong>Peranan masyarakat dalam mencegah jenayah</strong></p><p>Perkara khusus yang perlu dihuraikan.</p>']])}
      <p>Huraikan tindakan masyarakat dan cara tindakan itu membantu mencegah jenayah.</p>
      <h3>Kenali kehendak pernyataan</h3>
      <label for="bml-note-type">Jenis pernyataan</label>
      <select id="bml-note-type">${options(types)}</select>
      <div class="bml-note-callout" id="bml-note-type-result" aria-live="polite"></div>
      <p>Sesetengah pernyataan memerlukan lebih daripada satu cara berfikir. Teliti kata kuncinya sebelum memilih cara untuk menghuraikan pandangan kamu.</p>
    </section>

    <section class="bml-note-section">
      ${sectionHead('rancang','02','Rancang Penyampaian')}
      <div class="bml-note-three">
        <div><h3>Tentukan pandangan</h3><p>Apakah pandangan kamu terhadap pernyataan itu? Sesuaikan jawapan dengan fokusnya.</p><p><strong>Contoh</strong> Masyarakat perlu bekerjasama dengan pihak berkuasa untuk mencegah jenayah.</p></div>
        <div><h3>Kenal pasti bukti</h3><p>Catat perkara yang kamu lihat dan dengar. Fikirkan perkara yang dapat kamu simpulkan berdasarkan bukti itu.</p></div>
        <div><h3>Pilih isi yang kukuh</h3><p>Pilih isi yang relevan dan berbeza. Dua isi yang dihuraikan dengan baik ialah cadangan latihan. Bilangan ini tidak ditetapkan dalam peperiksaan.</p></div>
      </div>
      <h3>Daripada video kepada idea</h3>
      <div class="bml-note-video">
        <figure>${illustration('rondaan-kejiranan','Penduduk menjalankan rondaan berkumpulan di kawasan perumahan HDB.')}<figcaption>Contoh situasi dalam video rekaan</figcaption></figure>
        <ol>${observations.map(([graphic,label,answer])=>`<li>${icon(graphic)}<div><strong>${label}</strong><p>${answer}</p></div></li>`).join('')}</ol>
      </div>
      <p class="bml-note-callout">Tafsirkan perkara yang kamu perhatikan. Kemudian, jelaskan kaitannya dengan fokus pernyataan.</p>
      <div class="bml-note-quiz">
        <h3>Yang manakah isi yang lebih kukuh?</h3>
        <label for="bml-note-quiz-select">Pilih latihan</label>
        <select id="bml-note-quiz-select"><option value="0">Rondaan kejiranan</option><option value="1">Pembaziran makanan</option><option value="2">Amalan membaca</option></select>
        <p id="bml-note-quiz-prompt"></p><div id="bml-note-quiz-options" role="group" aria-label="Pilihan jawapan"></div>
        <p id="bml-note-feedback" role="status"></p><button id="bml-note-retry" type="button" hidden>Cuba lagi</button>
      </div>
    </section>

    <section class="bml-note-section">
      ${sectionHead('kembangkan','03','Kembangkan Idea')}
      <p>Gunakan I-P-C-K untuk membina satu hujah yang lengkap. Dalam bahagian Contoh, gunakan bukti daripada video jika bukti itu menyokong isi kamu.</p>
      <ol class="bml-note-flow" aria-label="Urutan hujah">${ipck.map(([letter,label])=>`<li class="bml-ipck-${letter}"><strong>${letter}</strong> ${label}</li>`).join('')}</ol>
      <div class="bml-note-accordions">${ipck.map(([letter,label,prompt,example])=>`<details class="bml-ipck-${letter}"><summary><strong>${letter} – ${label}</strong><span>${prompt}</span></summary><p>${example}</p></details>`).join('')}</div>
      <h3>Elakkan isi yang bertindih</h3>
      ${compare([['Isi yang bertindih','<ol><li>Penduduk boleh menjalankan rondaan.</li><li>Penduduk boleh meronda kawasan kejiranan bersama-sama.</li></ol><p>Kedua-duanya mengemukakan tindakan yang sama.</p>'],['Isi yang berbeza','<ol><li>Masyarakat membantu mengesan kegiatan yang mencurigakan.</li><li>Masyarakat meningkatkan kesedaran tentang pencegahan jenayah.</li></ol><p>Isi pertama berfokus pada pengesanan. Isi kedua berfokus pada penyebaran maklumat.</p>']])}
      <details class="bml-note-other"><summary>Pertimbangkan pandangan lain</summary>
        <p>Gunakan pandangan lain jika dapat memperjelas pendirian kamu. Langkah ini pilihan.</p>
        <p>Walaupun pihak polis memikul tanggungjawab utama dalam mencegah jenayah, usaha mereka akan menjadi lebih berkesan dengan sokongan masyarakat.</p>
        <p><strong>Namun begitu, saya tetap berpendirian bahawa</strong> masyarakat memainkan peranan penting dalam menjamin keselamatan bersama.</p>
      </details>
    </section>

    <section class="bml-note-section">
      ${sectionHead('sampaikan','04','Sampaikan')}
      <h3>Struktur penyampaian lisan</h3>
      <p>Gunakan cadangan masa ini semasa latihan. Struktur ini boleh disesuaikan mengikut pernyataan.</p>
      <ol class="bml-note-timeline bml-note-delivery">${[['15 saat','Pengenalan','Nyatakan pandangan.'],['45 saat','Isi 1','Huraikan dengan I-P-C-K.'],['45 saat','Isi 2','Huraikan dengan I-P-C-K.'],['15 saat','Penutup','Rumuskan pandangan.']].map(([time,label,hint])=>`<li><strong>${time}</strong><span>${label}</span><small>${hint}</small></li>`).join('')}</ol>
      <h3>Amalan penyampaian yang baik</h3>
      <ul class="bml-note-habits">${[
        ['mic','Sebutan yang jelas','Sebut setiap perkataan dengan jelas.'],
        ['voice','Intonasi yang sesuai','Pelbagaikan nada suara mengikut maksud yang ingin disampaikan.'],
        ['speed','Kelajuan yang terkawal','Bercakap pada kelajuan yang sesuai agar penyampaian mudah difahami.'],
        ['book','Keyakinan diri','Gunakan catatan sebagai panduan. Pandang pemeriksa apabila menyampaikan idea utama.'],
      ].map(([graphic,name,hint])=>`<li>${icon(graphic)}<div><strong>${name}</strong><p>${hint}</p></div></li>`).join('')}</ul>
      <h3>Perkaya penyampaian kamu</h3>
      <label for="bml-note-phrase">Frasa Bantu</label>
      <select id="bml-note-phrase">${options(phrases)}</select>
      <div class="bml-note-callout" id="bml-note-phrase-result" aria-live="polite"></div>
      <p>Pilih frasa yang sesuai dengan maksud kamu dan gunakan secara semula jadi.</p>
    </section>

    <section class="bml-note-section">
      <h2 id="contoh" tabindex="-1">Contoh Lengkap</h2>
      <div class="bml-note-example-intro">
        <div><h3>Kesedaran Sivik dan Pencegahan Jenayah</h3><p class="bml-note-statement">${statement}</p>
        <p>Pernyataan, situasi video dan contoh penyampaian ini direka khas untuk latihan.</p></div>
        <img src="./assets/sets/bml-2025-1.webp" width="256" height="256" alt="Penduduk dan pegawai polis berbincang tentang keselamatan kejiranan." loading="lazy">
      </div>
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
        <ul class="bml-note-flow" id="bml-model-key" hidden>${ipck.map(([letter, name]) => `<li class="bml-ipck-${letter}"><strong>${letter}</strong> ${name}</li>`).join('')}</ul>
        ${model.map(([heading,...sentences]) => `<h3>${heading}</h3><p>${sentences.map((sentence,i)=>sentences.length === 1 ? sentence : `<span class="bml-ipck-${ipck[i][0]}" data-part="${ipck[i][0]}"><span class="bml-part-label" hidden>${ipck[i][0]} </span>${sentence}</span>`).join(' ')}</p>`).join('')}
      </div>
    </section>

    <section class="bml-note-section">
      <h2 id="latihan" tabindex="-1">Latihan Penyampaian</h2>
      <h3>Strategi persediaan 10 minit</h3>
      <p>Sepuluh minit ini merangkumi masa menonton dan membuat persediaan. Kamu boleh membawa catatan untuk dirujuk semasa ujian lisan. Sesuaikan cadangan di bawah dengan panjang klip dan masa yang berbaki.</p>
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

  const quizSelect = $('#bml-note-quiz-select');
  const retry = $('#bml-note-retry');
  const feedback = $('#bml-note-feedback');
  const quizOptions = $('#bml-note-quiz-options');
  function resetQuiz() {
    const [prompt, answers, correct] = quizzes[Number(quizSelect.value)];
    $('#bml-note-quiz-prompt').textContent = prompt;
    feedback.textContent = '';
    retry.hidden = true;
    quizOptions.innerHTML = answers.map(([answer],index) => `<button type="button" aria-pressed="false"><strong>${'ABC'[index]}.</strong> ${answer}</button>`).join('');
    const buttons = [...quizOptions.querySelectorAll('button')];
    buttons.forEach((button,index) => {
      button.onclick = () => {
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
        feedback.textContent = answers[index][1];
        feedback.dataset.result = index === correct ? 'correct' : 'retry';
        retry.hidden = false;
      };
    });
  }
  quizSelect.onchange = resetQuiz;
  retry.onclick = () => {
    resetQuiz();
    quizOptions.querySelector('button').focus();
  };
  resetQuiz();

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
