/* Fisioclin · Proposta de site · interações */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => innerWidth <= 768;
  const img = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  /* ---------------- dados ---------------- */
  const UNITS = [
    { name: 'Unidade I · Primo Crosara', addr: 'SHLN Bloco F, Sala 208 · Asa Norte, Brasília-DF', q: 'SHLN Bloco F Asa Norte Brasilia DF', tel: '(61) 3272-7338', telRaw: '+556132727338', wa: '5561983444555' },
    { name: 'Unidade II · Asa Norte', addr: 'SHLN Bl. 03, Conj. B, Unidade A, 1º andar · Asa Norte, Brasília-DF', q: 'SHLN Bloco 3 Asa Norte Brasilia DF', tel: '(61) 3034-7338', telRaw: '+556130347338', wa: '5561983316110' },
    { name: 'Unidade III · Fisioclin Prime', addr: 'CLSW 105, Bloco B, Sala 108 · Sudoeste, Brasília-DF', q: 'CLSW 105 Bloco B Sudoeste Brasilia DF', tel: '(61) 3879-7337', telRaw: '+556138797337', wa: '5561996339385' },
    { name: 'Home Care · atendimento em casa', wa: '5561983444555' }
  ];

  const SPECS = [
    { id: 'pilates', name: 'Pilates', cats: ['postura', 'reab', 'mulher', 'condic'], tag: 'Condicionamento', img: '1747240549807-fc3962949818', desc: 'Aulas com aparelhos e acompanhamento de fisioterapeuta, em pacotes que se adaptam aos seus dias disponíveis. Força, mobilidade e consciência corporal.' },
    { id: 'rpg', name: 'RPG', cats: ['postura', 'condic'], tag: 'Postura', img: '1649751361457-01d3a696c7e6', desc: 'Reeducação Postural Global com profissionais especializados na técnica, para tratar a postura de forma ativa e trazer resultados que duram.' },
    { id: 'uro', name: 'Uroginecologia', cats: ['mulher'], tag: 'Saúde da mulher', img: '1594730036615-a0f77497536f', desc: 'Recursos, equipamentos e atendimento especializado em fisioterapia uroginecológica, com privacidade e acolhimento em cada etapa.' },
    { id: 'homecare', name: 'Home Care', cats: ['casa'], tag: 'Em casa', img: '1765896387403-3e6e0e44d7cc', desc: 'Seu acompanhamento sem sair de casa. Um serviço VIP com o mesmo padrão da clínica, ideal para pós-operatório, idosos e mobilidade reduzida.' },
    { id: 'liberacao', name: 'Liberação Miofascial', cats: ['dor'], tag: 'Alívio da dor', img: '1699523229487-bddb965a3307', desc: 'Técnicas manuais que aplicam pressão em pontos específicos do corpo, ajudando a relaxar e alongar a musculatura e a aliviar tensões.' },
    { id: 'osteopatia', name: 'Osteopatia', cats: ['dor', 'postura'], tag: 'Terapia manual', img: '1768507423533-b87b62769758', desc: 'Método que usa recursos manuais para uma abordagem terapêutica do corpo como um todo, buscando a origem das dores e não apenas o sintoma.' },
    { id: 'quiropraxia', name: 'Quiropraxia', cats: ['postura', 'dor'], tag: 'Coluna', img: '1699523229208-be1e1dd9252d', desc: 'Técnica especializada na coluna vertebral e no alinhamento estrutural do corpo, com ajustes precisos e seguros.' },
    { id: 'acupuntura', name: 'Acupuntura', cats: ['dor'], tag: 'Alívio da dor', img: '1598555763574-dca77e10427e', desc: 'Com agulhas muito finas, o tratamento inativa pontos-gatilho musculares e ajuda a aliviar dores de forma integrativa.' },
    { id: 'dryneedling', name: 'Dry Needling', cats: ['dor', 'reab'], tag: 'Alívio da dor', img: '1700142360833-7ceb10b3f734', desc: 'Técnica minimamente invasiva e de baixo risco, com inserção de agulhas em pontos miofasciais para liberar tensões e devolver função.' },
    { id: 'ventosa', name: 'Ventosaterapia', cats: ['dor'], tag: 'Circulação', img: '1598555748505-ccca0d9b9f7b', desc: 'Aplicação de ventosas no corpo para melhorar a circulação sanguínea local e soltar a musculatura contraída.' },
    { id: 'ortopedia', name: 'Ortopedia', cats: ['reab'], tag: 'Reabilitação', img: '1709880754472-be89c13abc52', desc: 'Profissionais experientes para conduzir sua evolução física e clínica de ossos, músculos, ligamentos e articulações, inclusive no pós-operatório.' },
    { id: 'pelvica', name: 'Fisioterapia Pélvica', cats: ['mulher'], tag: 'Saúde da mulher', img: '1593431763017-c689a61b729a', desc: 'Tratamento para dores e perda de força na região pélvica, com prevenção e cuidado de incontinências urinária e fecal e de disfunções sexuais.' },
    { id: 'kinesio', name: 'Kinesiotaping', cats: ['reab'], tag: 'Reabilitação', img: '1706795034887-be9a24d1ac19', desc: 'Fita elástica aplicada na pele para dar estabilidade e apoio a músculos e articulações durante a reabilitação, sem limitar o movimento.' },
    { id: 'auriculo', name: 'Auriculoterapia', cats: ['dor'], tag: 'Integrativa', img: '1512290923902-8a9f81dc236c', desc: 'Estímulo de pontos específicos da orelha como apoio no controle da dor, da ansiedade e do estresse, em complemento ao tratamento.' }
  ];
  const specById = Object.fromEntries(SPECS.map(s => [s.id, s]));

  const REGIONS = {
    cervical: { t: 'Pescoço e cervical', r: 'Cervical', d: 'Tensão, rigidez, dor de cabeça tensional e a postura de quem passa horas no computador ou no celular.', s: ['quiropraxia', 'osteopatia', 'rpg', 'liberacao', 'acupuntura'] },
    ombro: { t: 'Ombros', r: 'Ombros', d: 'Dor ao levantar o braço, tendinites, bursites e a tensão que se acumula nos trapézios.', s: ['ortopedia', 'liberacao', 'dryneedling', 'kinesio', 'ventosa'] },
    punho: { t: 'Cotovelos, punhos e mãos', r: 'Punhos e mãos', d: 'Tendinites, epicondilite, túnel do carpo e dores de esforço repetitivo no trabalho ou no esporte.', s: ['ortopedia', 'kinesio', 'dryneedling', 'acupuntura'] },
    lombar: { t: 'Coluna e lombar', r: 'Coluna', d: 'Lombalgia, hérnia de disco, escoliose, travamentos e a dor de quem passa o dia sentado.', s: ['rpg', 'pilates', 'osteopatia', 'quiropraxia', 'ventosa'] },
    pelve: { t: 'Quadril e região pélvica', r: 'Pelve e quadril', d: 'Dores no quadril, incontinência urinária, disfunções do assoalho pélvico, gestação e pós-parto.', s: ['pelvica', 'uro', 'osteopatia', 'pilates'] },
    joelho: { t: 'Joelhos', r: 'Joelhos', d: 'Condromalácia, lesões de ligamento e menisco, desgaste articular e reabilitação pós-cirúrgica.', s: ['ortopedia', 'kinesio', 'pilates', 'dryneedling'] },
    pe: { t: 'Tornozelos e pés', r: 'Pés', d: 'Entorses, fascite plantar, esporão e instabilidade ao caminhar ou correr.', s: ['ortopedia', 'kinesio', 'liberacao', 'dryneedling'] },
    geral: { t: 'Corpo todo', r: 'Corpo todo', d: 'Dores difusas, estresse, cansaço muscular, mobilidade reduzida ou dificuldade de sair de casa.', s: ['homecare', 'pilates', 'acupuntura', 'auriculo', 'liberacao'] }
  };

  const PLANS = ['AFEB Brasal', 'AFFEGO', 'AMAI', 'AMHPDF', 'Amil', 'ASETE (ASTE)', 'BACEN', 'CAEME-GO', 'CAESAN', 'Care Plus', 'CASEC (Codevasf)', 'CASEMBRAPA', 'CASSI', 'CNTI', 'DRF', 'Embratel', 'E-VIDA (Eletronorte)', 'FAPES (BNDES)', 'FASCAL', 'FUSEX', 'GEAP', 'Gravia', 'INAS – GDF Saúde', 'Life Empresarial', 'MedSênior', 'Notre Dame', 'Omint Saúde', 'Petrobras', 'Plan Assiste (MPF)', 'Plan Assiste (MPM)', 'Plan Assiste (MPT)', 'PLAS/JMU (STM)', 'Postal Saúde (ECT)', 'Prevent Senior', 'PROASA', 'Pró-Saúde (Câmara dos Deputados)', 'Pró-Saúde (TJDFT)', 'Pró-Social (TRF)', 'Real Grandeza', 'Saúde Caixa', 'Seguros Unimed', 'SERPRO', 'SIS Senado', 'STF-Med (STF)', 'STJ', 'TRE Saúde', 'TRF', 'TRT Saúde', 'TST', 'Unafisco (Sindifisco)'];

  /* ---------------- header / menu ---------------- */
  const head = $('.head');
  const burger = $('.head__burger');
  const menu = $('#menu');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    menu.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('a, button', menu).forEach(el => el.addEventListener('click', () => {
    burger.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    document.body.style.overflow = '';
  }));

  /* ---------------- reveal ---------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });
  const observeReveal = () => $$('.reveal:not(.is-in)').forEach(el => io.observe(el));
  observeReveal();

  /* ---------------- contadores ---------------- */
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; countIO.unobserve(el);
      const to = +el.dataset.count, suf = el.dataset.suffix || '';
      if (el.hasAttribute('data-plain')) {
        const from = to - 30; const t0 = performance.now();
        const step = t => { const p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step); return;
      }
      const t0 = performance.now();
      const step = t => { const p = Math.min(1, (t - t0) / 1500); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : ''); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }, { threshold: .6 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ---------------- órbita do hero ---------------- */
  const orbitLabels = [];
  $$('.orbit__ring').forEach((ring, ri) => {
    const spans = $$('span', ring);
    spans.forEach((s, i) => orbitLabels.push({ el: s, base: (i / spans.length) * Math.PI * 2 + (ri ? .6 : 0), speed: ri ? -.00009 : .00013 }));
  });
  const orbit = t => {
    orbitLabels.forEach(o => {
      const a = o.base + (reduce ? 0 : t * o.speed);
      o.el.style.left = (50 + (isMobile() ? 24 : 50) * Math.cos(a)) + '%';
      o.el.style.top = (50 + 50 * Math.sin(a)) + '%';
    });
    if (!reduce) requestAnimationFrame(orbit);
  };
  requestAnimationFrame(orbit);

  /* ---------------- mapa do corpo ---------------- */
  const card = $('#painCard');
  const painCta = $('#painCta');
  let currentRegion = 'cervical';
  const regionKeys = Object.keys(REGIONS);
  const setRegion = key => {
    const r = REGIONS[key]; if (!r) return;
    currentRegion = key;
    $$('.hs').forEach(h => h.classList.toggle('is-on', h.dataset.region === key));
    $$('.pain__chips button').forEach(b => { const on = b.dataset.region === key; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    $('.pain__num', card).textContent = String(regionKeys.indexOf(key) + 1).padStart(2, '0');
    $('.pain__title', card).textContent = r.t;
    $('.pain__text', card).textContent = r.d;
    $('.pain__list', card).innerHTML = r.s.map((id, i) => `<li style="animation-delay:${i * 70}ms"><img src="${img(specById[id].img, 120)}" alt="" loading="lazy">${specById[id].name}</li>`).join('');
    card.classList.remove('is-swap'); void card.offsetWidth; card.classList.add('is-swap');
  };
  $$('.hs').forEach(h => {
    h.addEventListener('click', () => setRegion(h.dataset.region));
    h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setRegion(h.dataset.region); } });
  });
  $$('.pain__chips button').forEach(b => b.addEventListener('click', () => setRegion(b.dataset.region)));
  painCta.addEventListener('click', e => { e.stopImmediatePropagation(); openForm({ regiao: REGIONS[currentRegion].r }); });
  setRegion('cervical');

  /* ---------------- índice de especialidades ---------------- */
  const list = $('#specList');
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  list.innerHTML = SPECS.map((s, i) => `
    <li class="row" data-cats="${s.cats.join(' ')}" data-img="${s.img}">
      <button class="row__head" aria-expanded="false" aria-controls="sp-${s.id}">
        <span class="row__n">${String(i + 1).padStart(2, '0')}</span>
        <span class="row__name">${s.name}</span>
        <span class="row__tag">${s.tag}</span>
        <span class="row__arrow">${arrow}</span>
      </button>
      <div class="row__body" id="sp-${s.id}"><div class="row__inner"><div class="row__content">
        <img src="${img(s.img, 900)}" alt="${s.name} na Fisioclin" loading="lazy">
        <p>${s.desc}</p>
        <button class="btn btn--ink" data-spec="${s.name}">Agendar ${s.name}</button>
      </div></div></div>
    </li>`).join('');

  $$('.row__head', list).forEach(b => b.addEventListener('click', () => {
    const row = b.closest('.row'); const open = !row.classList.contains('is-open');
    $$('.row.is-open', list).forEach(r => { r.classList.remove('is-open'); $('.row__head', r).setAttribute('aria-expanded', 'false'); });
    row.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
  }));
  $$('[data-spec]', list).forEach(b => b.addEventListener('click', () => openForm({ especialidade: b.dataset.spec })));

  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    $$('.filters button').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.filter;
    $$('.row', list).forEach(r => r.classList.toggle('is-hidden', f !== 'all' && !r.dataset.cats.split(' ').includes(f)));
  }));

  // imagem que segue o cursor
  const cimg = $('.cursor-img'), cimgEl = $('img', cimg);
  let mx = 0, my = 0, cx = 0, cy = 0, following = false;
  const follow = () => { cx += (mx - cx) * .16; cy += (my - cy) * .16; cimg.style.left = cx + 'px'; cimg.style.top = cy + 'px'; if (following) requestAnimationFrame(follow); };
  if (matchMedia('(hover: hover)').matches) {
    $$('.row__head', list).forEach(h => {
      h.addEventListener('mouseenter', e => {
        const row = h.closest('.row'); if (row.classList.contains('is-open')) return;
        cimgEl.src = img(row.dataset.img, 520);
        if (!following) { cx = e.clientX; cy = e.clientY; following = true; requestAnimationFrame(follow); }
        cimg.classList.add('is-on');
      });
      h.addEventListener('mousemove', e => { mx = e.clientX + 170; my = e.clientY; });
      h.addEventListener('mouseleave', () => { cimg.classList.remove('is-on'); following = false; });
      h.addEventListener('click', () => cimg.classList.remove('is-on'));
    });
  }

  /* ---------------- método: dial ---------------- */
  const steps = $$('.step'); const dialBar = $('.dial__bar'); const dialNum = $('#dialNum');
  const C = 2 * Math.PI * 86;
  const stepIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const n = +e.target.dataset.step;
      steps.forEach(s => s.classList.toggle('is-on', s === e.target));
      dialBar.style.strokeDashoffset = C * (1 - n / steps.length);
      dialNum.textContent = String(n).padStart(2, '0');
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => stepIO.observe(s));

  /* ---------------- história: rolagem horizontal ---------------- */
  const story = $('#historia'), track = $('.story__track'), bar = $('.story__bar span');
  let storyDist = 0;
  const sizeStory = () => {
    if (isMobile()) { story.style.height = ''; track.style.transform = ''; storyDist = 0; return; }
    storyDist = Math.max(0, track.scrollWidth - innerWidth + 60);
    story.style.height = (innerHeight + storyDist) + 'px';
  };
  const runStory = () => {
    if (!storyDist) return;
    const top = story.getBoundingClientRect().top;
    const p = Math.min(1, Math.max(0, -top / storyDist));
    track.style.transform = `translate3d(${-p * storyDist}px,0,0)`;
    bar.style.transform = `scaleX(${p})`;
  };

  /* ---------------- manifesto: palavras acendem ---------------- */
  const mt = $('#manifestoText');
  mt.innerHTML = mt.textContent.trim().split(/\s+/).map(w => { const h = /^\*.*\*$/.test(w); return `<span class="w${h ? ' hl' : ''}">${h ? w.slice(1, -1) : w}</span>`; }).join(' ');
  const mWords = $$('.w', mt);
  const runManifesto = () => {
    const r = mt.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
    const lit = Math.round(p * mWords.length);
    mWords.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
  };

  /* ---------------- coluna de navegação ---------------- */
  const spine = $('.spine'); const spineLinks = $$('a', spine);
  const secs = spineLinks.map(a => $(a.getAttribute('href')));
  const navLinks = $$('.head__nav a');
  const runSpine = () => {
    const y = innerHeight * .4; let idx = 0;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= y) idx = i; });
    spineLinks.forEach((a, i) => { a.classList.toggle('is-active', i === idx); a.classList.toggle('is-past', i < idx); });
    spine.classList.toggle('is-shown', scrollY > innerHeight * .6);
    const cur = secs[idx]; spine.classList.toggle('on-dark', !!cur && (cur.id === 'metodo' || cur.id === 'manifesto'));
    const id = cur ? '#' + cur.id : '';
    navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
  };

  /* ---------------- parallax CTA final ---------------- */
  const fImg = $('.final__img'), final = $('.final');
  const runParallax = () => {
    const r = final.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    fImg.style.transform = `translate3d(0,${p * -60}px,0)`;
  };

  /* ---------------- loop de scroll ---------------- */
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      head.classList.toggle('is-scrolled', scrollY > 10);
      runStory(); runManifesto(); runSpine(); if (!reduce) runParallax();
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { sizeStory(); onScroll(); });
  addEventListener('load', () => { sizeStory(); onScroll(); });
  sizeStory(); onScroll();

  /* ---------------- convênios ---------------- */
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const cloud = $('#planCloud');
  cloud.innerHTML = PLANS.map(p => `<span>${p}</span>`).join('');
  $('#planTrack').innerHTML = [...PLANS, ...PLANS].map(p => `<span>${p}</span>`).join('');
  $('#planList').innerHTML = PLANS.map(p => `<option value="${p}">`).join('');
  const chips = $$('span', cloud);
  const pin = $('#planInput'), pres = $('#planResult');
  pin.addEventListener('input', () => {
    const q = norm(pin.value.trim());
    if (!q) { chips.forEach(c => c.classList.remove('is-match', 'is-dim')); pres.innerHTML = ''; return; }
    const hits = PLANS.filter(p => norm(p).includes(q));
    chips.forEach(c => { const m = norm(c.textContent).includes(q); c.classList.toggle('is-match', m); c.classList.toggle('is-dim', !m); });
    if (hits.length) {
      const names = hits.slice(0, 3).join(', ') + (hits.length > 3 ? ` e mais ${hits.length - 3}` : '');
      pres.innerHTML = `<div class="ok"><i>✓</i><span>Boa notícia: atendemos <b>${names}</b>. <button type="button" data-plan="${hits[0]}">Agendar com meu convênio</button></span></div>`;
      $('[data-plan]', pres).addEventListener('click', e => openForm({ plano: e.currentTarget.dataset.plan }));
    } else {
      pres.innerHTML = `<div class="no"><i>?</i><span>Não encontramos “${pin.value.trim()}” na lista. Fale com a gente: confirmamos na hora e também atendemos particular. <button type="button" data-ask>Perguntar pelo WhatsApp</button></span></div>`;
      $('[data-ask]', pres).addEventListener('click', () => openForm({}));
    }
  });

  /* ---------------- unidades ---------------- */
  const setUnit = i => {
    const u = UNITS[i];
    $$('.unit').forEach((b, j) => { b.classList.toggle('is-on', i === j); b.setAttribute('aria-selected', i === j); });
    $('#unitMap').src = `https://www.google.com/maps?q=${encodeURIComponent(u.q)}&output=embed`;
    $('#unitName').textContent = u.name;
    $('#unitAddr').textContent = u.addr;
    const ph = $('#unitPhone'); ph.textContent = u.tel; ph.href = 'tel:' + u.telRaw;
    $('#unitRoute').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(u.q)}`;
    $('#unitWaze').href = `https://waze.com/ul?q=${encodeURIComponent(u.q)}`;
  };
  $$('.unit').forEach(b => b.addEventListener('click', () => { setUnit(+b.dataset.unit); if (isMobile()) $('.units__map').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); }));

  /* ---------------- formulário em pop-up ---------------- */
  const modal = $('#formModal'), form = $('#leadForm'), done = $('#doneBox');
  const fsteps = $$('.fstep', form);
  const prev = $('#prevBtn'), next = $('#nextBtn'), send = $('#sendBtn');
  const progBar = $('#progBar'), progLabel = $('#progLabel');
  const specSelect = $('#specSelect');
  specSelect.insertAdjacentHTML('beforeend', SPECS.map(s => `<option>${s.name}</option>`).join(''));
  let step = 1, lastFocus = null, lastUrl = '';

  const showStep = (n, back = false) => {
    step = n;
    fsteps.forEach(f => { const on = +f.dataset.step === n; f.classList.toggle('is-on', on); f.classList.toggle('is-back', on && back); });
    progBar.style.width = (n / fsteps.length * 100) + '%';
    progLabel.textContent = `Passo ${n} de ${fsteps.length}`;
    prev.disabled = n === 1;
    next.hidden = n === fsteps.length;
    send.hidden = n !== fsteps.length;
  };

  const openForm = (pre = {}) => {
    lastFocus = document.activeElement;
    form.hidden = false; done.hidden = true;
    if (pre.regiao) form.regiao.value = pre.regiao;
    if (pre.especialidade) specSelect.value = pre.especialidade;
    if (pre.plano) { form.pagamento.value = 'Convênio'; form.plano.value = pre.plano; togglePlan(); }
    if (pre.especialidade === 'Home Care') { const r = form.querySelector('input[name="unidade"][value="3"]'); if (r) r.checked = true; }
    showStep(1);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => form.nome.focus({ preventScroll: true }), 80);
  };
  const closeForm = () => {
    modal.hidden = true; document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  window.openForm = openForm;

  $$('[data-open-form]').forEach(b => b.addEventListener('click', () => openForm({})));
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeForm));
  addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeForm();
    if (e.key === 'Tab') { // foco preso no modal
      const f = $$('button:not([hidden]):not([disabled]), input, select, a[href]', modal).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  // máscara de telefone
  form.whats.addEventListener('input', e => {
    let d = e.target.value.replace(/\D/g, '').slice(0, 11);
    let o = d;
    if (d.length > 2) o = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) o = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    e.target.value = o;
  });

  const planField = $('#planField');
  const togglePlan = () => { planField.hidden = form.pagamento.value !== 'Convênio'; };
  $$('input[name="pagamento"]', form).forEach(r => r.addEventListener('change', togglePlan));
  $$('input[name="motivo"]', form).forEach(r => r.addEventListener('change', () => {
    if (r.value === 'Atendimento em casa') { const u = form.querySelector('input[name="unidade"][value="3"]'); u.checked = true; }
  }));

  const validate = n => {
    const fs = fsteps[n - 1]; let ok = true;
    $$('.is-invalid', fs).forEach(x => x.classList.remove('is-invalid'));
    $$('.field__err--block', fs).forEach(x => x.classList.remove('is-shown'));
    if (n === 1) {
      if (form.nome.value.trim().length < 2) { form.nome.closest('.field').classList.add('is-invalid'); ok = false; }
      if (form.whats.value.replace(/\D/g, '').length < 10) { form.whats.closest('.field').classList.add('is-invalid'); ok = false; }
    }
    if (n === 2 && !form.motivo.value) { $('.field__err--block', fs).classList.add('is-shown'); ok = false; }
    if (n === 4 && !form.unidade.value) { $('.field__err--block', fs).classList.add('is-shown'); ok = false; }
    if (!ok) { fs.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 }); }
    return ok;
  };

  next.addEventListener('click', () => { if (validate(step)) showStep(step + 1); });
  prev.addEventListener('click', () => showStep(Math.max(1, step - 1), true));
  form.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && step < fsteps.length) { e.preventDefault(); next.click(); }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(4)) return;
    const u = UNITS[+form.unidade.value];
    const nome = form.nome.value.trim();
    const pag = form.pagamento.value === 'Convênio' ? `Convênio${form.plano.value.trim() ? ' (' + form.plano.value.trim() + ')' : ''}` : 'Particular';
    const lines = [
      'Olá, Fisioclin! Gostaria de agendar uma avaliação.',
      '',
      `*Nome:* ${nome}`,
      `*WhatsApp:* ${form.whats.value}`,
      `*Motivo:* ${form.motivo.value}`,
      form.regiao.value ? `*Região:* ${form.regiao.value}` : '',
      `*Especialidade:* ${form.especialidade.value}`,
      `*Atendimento:* ${pag}`,
      `*Unidade:* ${u.name}`,
      `*Período:* ${form.periodo.value}`
    ].filter((l, i) => l || i === 1);
    lastUrl = `https://wa.me/${u.wa}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(lastUrl, '_blank', 'noopener');
    $('#doneTitle').textContent = `Tudo certo, ${nome.split(' ')[0]}!`;
    const dest = +form.unidade.value === 3 ? 'da nossa equipe de Home Care' : 'da ' + u.name.split(' · ')[0];
    $('#doneText').textContent = `Abrimos o WhatsApp ${dest} com a sua mensagem pronta. É só tocar em enviar.`;
    $('#doneWa').href = lastUrl;
    form.hidden = true; done.hidden = false;
    // reinicia a animação do check
    const chk = $('.done__check', done); const clone = chk.cloneNode(true); chk.replaceWith(clone);
    $('#doneWa').focus({ preventScroll: true });
  });

  $('#redoBtn').addEventListener('click', () => {
    form.reset(); togglePlan();
    $$('.is-invalid', form).forEach(x => x.classList.remove('is-invalid'));
    done.hidden = true; form.hidden = false; showStep(1);
    form.nome.focus({ preventScroll: true });
  });

  // dica do botão flutuante
  const wa = $('.wa-float');
  setTimeout(() => { wa.classList.add('is-hint'); setTimeout(() => wa.classList.remove('is-hint'), 4000); }, 3500);
})();
