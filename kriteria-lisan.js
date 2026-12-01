const ideaRanges = ['11–14', '7–10', '4–6', '1–3'];

const language = {
  name: 'Penggunaan Bahasa, Kelancaran dan Kejelasan',
  max: 6,
  ranges: ['6', '4–5', '2–3', '1'],
  criteria: ['Kelancaran dan Kejelasan', 'Sebutan dan Intonasi', 'Kosa Kata dan Ragam Ayat'],
  bands: [
    ['Bertutur dengan jelas dan lancar pada setiap masa', 'Bertutur dengan menggunakan sebutan dan intonasi yang sesuai', 'Menggunakan berbagai-bagai kosa kata dan ragam ayat yang sesuai'],
    ['Bertutur dengan jelas dan lancar pada kebanyakan masa', 'Bertutur dengan menggunakan sebutan dan intonasi yang agak sesuai', 'Menggunakan kosa kata dan ragam ayat yang sesuai; memadai dari segi kepelbagaian'],
    ['Bertutur dengan teragak-agak tetapi kejelasan tidak terjejas', 'Bertutur dengan melakukan sedikit kesilapan dalam sebutan dan/atau intonasi', 'Menggunakan kosa kata yang asas dan adakalanya tidak sesuai, dan ragam ayat yang mudah-mudah'],
    ['Bertutur dengan tersekat-sekat, kejelasan benar-benar terjejas', 'Bertutur dengan melakukan banyak kesilapan dalam sebutan dan intonasi ayat', 'Menggunakan kosa kata dan ragam ayat yang terhad atau tidak sesuai'],
  ],
  comparison: {
    headings: ['Bahasa', 'Kelancaran dan Kejelasan'],
    rows: [
      ['Sebutan dan intonasi sesuai, kosa kata dan ayat pelbagai serta sesuai', 'Jelas dan lancar pada setiap masa'],
      ['Sebutan dan intonasi agak sesuai, kosa kata dan ayat sesuai dengan kepelbagaian yang memadai', 'Jelas dan lancar pada kebanyakan masa'],
      ['Sedikit kesilapan sebutan atau intonasi, kosa kata asas dan ayat mudah', 'Teragak-agak tetapi masih jelas'],
      ['Banyak kesilapan sebutan dan intonasi, kosa kata dan ayat terhad atau tidak sesuai', 'Tersekat-sekat sehingga kejelasan terjejas'],
    ],
  },
};

const presentation = {
  name: 'Kerelevanan, Organisasi dan Pembinaan Idea',
  max: 14,
  ranges: ideaRanges,
  criteria: ['Respons Peribadi', 'Organisasi Idea', 'Bukti dan Ilustrasi'],
  bands: [
    ['Memberikan respons peribadi yang komprehensif berserta huraian yang baik, dengan menekankan isi-isi utama', 'Menyampaikan idea dan pendapat dengan cara yang koheren dan sangat tersusun', 'Idea dan pendapat disokong sepenuhnya dengan bukti-bukti/fakta-fakta/ilustrasi-ilustrasi yang relevan (termasuk bukti-bukti/fakta-fakta/ilustrasi-ilustrasi yang dikemukakan dalam rangsangan video)'],
    ['Memberikan respons peribadi yang agak komprehensif berserta huraian, dengan menekankan beberapa isi utama', 'Menyampaikan idea dan pendapat dengan cara yang koheren dan boleh dikatakan sangat tersusun', 'Idea dan pendapat boleh dikatakan telah disokong sepenuhnya dengan bukti-bukti/fakta-fakta/ilustrasi-ilustrasi yang relevan (termasuk bukti-bukti/fakta-fakta/ilustrasi-ilustrasi yang dikemukakan dalam rangsangan video)'],
    ['Memberikan respons peribadi yang mudah-mudah berserta beberapa huraian, terdapat percubaan untuk menekankan beberapa isi utama', 'Menyampaikan idea dan pendapat dengan cara yang agak koheren, dan tersusun', 'Idea dan pendapat disokong dengan bukti-bukti/fakta-fakta/ilustrasi-ilustrasi yang relevan (termasuk beberapa bukti/fakta/ilustrasi yang dikemukakan dalam rangsangan video)'],
    ['Memberikan respons yang mudah-mudah berserta sedikit/tanpa huraian, isi-isi utama hampir tidak ditekankan', 'Menyampaikan idea dan pendapat dengan cara yang agak kabur dan tidak koheren', 'Idea dan pendapat hampir tidak disokong dengan bukti-bukti/fakta-fakta/ilustrasi-ilustrasi'],
  ],
  comparison: {
    headings: ['Respons Peribadi', 'Organisasi dan Sokongan Idea'],
    rows: [
      ['Komprehensif, dihuraikan dengan baik dan menekankan isi utama', 'Koheren dan sangat tersusun, dengan sokongan penuh daripada bukti relevan termasuk rangsangan video'],
      ['Agak komprehensif, dengan huraian dan penekanan pada beberapa isi utama', 'Koheren dan boleh dikatakan sangat tersusun, dengan sokongan yang hampir lengkap termasuk daripada rangsangan video'],
      ['Respons mudah dengan beberapa huraian dan cubaan menekankan isi utama', 'Agak koheren dan tersusun, dengan bukti relevan termasuk beberapa bukti daripada rangsangan video'],
      ['Respons mudah dengan sedikit atau tanpa huraian, isi utama hampir tidak ditekankan', 'Agak kabur dan tidak koheren, dengan sokongan bukti yang hampir tiada'],
    ],
  },
};

const discussion = {
  name: 'Pelibatan dalam Perbincangan',
  max: 14,
  ranges: ideaRanges,
  criteria: ['Tahap Pelibatan', 'Kejelasan Idea dan Pendapat', 'Justifikasi'],
  bands: [
    ['Menunjukkan pelibatan di tahap yang tinggi dalam perbincangan', 'Menerangkan idea-idea dan pendapat-pendapat dengan sangat jelas', 'Menyokong pendapat dengan mengemukakan justifikasi-justifikasi yang baik'],
    ['Menunjukkan pelibatan dalam perbincangan', 'Menerangkan idea-idea dan pendapat-pendapat dengan jelas', 'Menyokong pendapat dengan mengemukakan justifikasi-justifikasi yang agak memadai'],
    ['Menunjukkan pelibatan di tahap yang sederhana dalam perbincangan, adakalanya memerlukan rangsangan', 'Menerangkan idea-idea dan pendapat-pendapat dengan agak jelas', 'Menyokong pendapat dengan mengemukakan beberapa justifikasi'],
    ['Menunjukkan pelibatan di tahap yang rendah dalam perbincangan; sentiasa memerlukan rangsangan', 'Menerangkan idea-idea dan pendapat-pendapat dengan kabur', 'Menampakkan sedikit usaha untuk menyokong pendapat; dengan/tanpa justifikasi'],
  ],
  comparison: {
    headings: ['Pelibatan', 'Kejelasan dan Justifikasi'],
    rows: [
      ['Pelibatan tinggi', 'Idea dan pendapat sangat jelas, dengan justifikasi yang baik'],
      ['Melibatkan diri dalam perbincangan', 'Idea dan pendapat jelas, dengan justifikasi yang agak memadai'],
      ['Pelibatan sederhana, adakalanya memerlukan rangsangan', 'Idea dan pendapat agak jelas, dengan beberapa justifikasi'],
      ['Pelibatan rendah, sentiasa memerlukan rangsangan', 'Idea dan pendapat kabur, dengan sedikit usaha menyokong pendapat'],
    ],
  },
};

export function renderOralCriteria(main, route) {
  const isDiscussion = route === 'kriteria-lisan/perbincangan';
  const components = [isDiscussion ? discussion : presentation, language];
  const title = isDiscussion ? 'Perbincangan berdasarkan Penyampaian Lisan' : 'Penyampaian Lisan';
  let componentIndex = 0;
  let band = 0;

  main.innerHTML = `<div class="oral-criteria">
    <section class="hero criteria-hero"><div><h1>Kriteria Lisan</h1><p>Kenali Jalur Pemarkahan</p></div></section>
    <nav class="criteria-sections" aria-label="Bahagian Kriteria Lisan">
      <a href="#kriteria-lisan"${isDiscussion ? '' : ' aria-current="page"'}>Penyampaian Lisan <small>20 markah</small></a>
      <a href="#kriteria-lisan/perbincangan"${isDiscussion ? ' aria-current="page"' : ''}>Perbincangan berdasarkan Penyampaian Lisan <small>20 markah</small></a>
    </nav>
    <h2>${title}</h2>
    <div class="criteria-components" role="group" aria-label="Aspek pemarkahan">${components.map((component, index) => `<button type="button" data-criteria-component="${index}">${component.name}<small>${component.max} markah</small></button>`).join('')}</div>
    <h3 id="criteria-pick">Pilih jalur untuk diterokai</h3>
    <div class="criteria-bands" role="group" aria-labelledby="criteria-pick">${ideaRanges.map((_, index) => `<button type="button" class="criteria-tone-${index}" data-criteria-band="${index}"><strong>Jalur ${index + 1}</strong><small></small></button>`).join('')}</div>
    <article class="panel criteria-detail" aria-live="polite" aria-atomic="true"></article>
    <h3>Apakah perbezaannya?</h3>
    <label class="criteria-compare-label" for="criteria-compare-aspect">Aspek untuk dibandingkan</label>
    <select id="criteria-compare-aspect">${components.map((component, index) => `<option value="${index}">${component.name}</option>`).join('')}</select>
    <div class="criteria-compare criteria-compare-paired" role="group" aria-label="Bandingkan jalur"></div>
  </div>`;

  const panel = main.querySelector('.oral-criteria');
  const detail = panel.querySelector('.criteria-detail');
  const compare = panel.querySelector('.criteria-compare');
  const aspect = panel.querySelector('#criteria-compare-aspect');
  function update() {
    const component = components[componentIndex];
    panel.querySelectorAll('[data-criteria-component]').forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === componentIndex));
    });
    panel.querySelectorAll('.criteria-bands button').forEach((button, index) => {
      button.setAttribute('aria-pressed', String(index === band));
      button.querySelector('small').textContent = `${component.ranges[index]} markah`;
    });
    detail.className = `panel criteria-detail criteria-tone-${band}`;
    detail.innerHTML = `<div class="criteria-detail-head"><div><p>${component.name}</p><h3>Jalur ${band + 1}</h3></div><p class="criteria-score"><strong>${component.ranges[band]}</strong><small>daripada ${component.max} markah</small></p></div>
      <dl>${component.criteria.map((label, index) => `<div><dt>${label}</dt><dd>${component.bands[band][index]}</dd></div>`).join('')}</dl>`;
    aspect.value = String(componentIndex);
    const {headings, rows} = component.comparison;
    compare.innerHTML = `<div class="criteria-compare-head" aria-hidden="true"><span>Jalur</span>${headings.map(label => `<span>${label}</span>`).join('')}</div>` +
      rows.map((row, index) => `<button type="button" class="criteria-tone-${index}" data-criteria-band="${index}" aria-pressed="${index === band}">
        <span><span class="criteria-sr-only">Jalur </span><strong>${index + 1}</strong><small>${component.ranges[index]} markah</small></span>
        ${row.map((value, column) => `<span><span class="criteria-sr-only">${headings[column]}: </span>${value}</span>`).join('')}</button>`).join('');
  }
  aspect.onchange = () => {
    componentIndex = Number(aspect.value);
    update();
  };
  panel.onclick = (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-criteria-component')) componentIndex = Number(button.dataset.criteriaComponent);
    else band = Number(button.dataset.criteriaBand);
    const inComparison = compare.contains(button);
    update();
    if (inComparison) compare.querySelector(`[data-criteria-band="${band}"]`).focus();
  };
  update();
}
