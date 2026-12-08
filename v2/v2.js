(function () {
  var P = window.PROJECTS, IMG = window.IMG_BASE || '../img/', ROOT = window.ROOT_BASE != null ? window.ROOT_BASE : '../';
  var main = document.getElementById('main');
  var bySlug = {}; P.forEach(function (p) { bySlug[p.slug] = p; });

  // Project metadata for the modern layout (category, year, role, brand).
  var META = {
    'zoo-york-30-years': { cat: 'marca', year: '2023', role: 'Project leader, campaña global', brand: 'Zoo York · Sportex', wide: true },
    'editorial-moda': { cat: 'editorial', year: '2023–2026', role: 'Dirección creativa y aprobación', brand: 'Errante · Everlast · NGX · Zoo York', wide: true },
    'zy-x-alone-files': { cat: 'collab', year: '2022', role: 'Concepto, lanzamiento y POP', brand: 'Zoo York × Alonefiles' },
    'errante-x-pablo-del-cielo': { cat: 'collab', year: '2024', role: 'Concepción y gestión de proyecto', brand: 'Errante × Garfield × Pablo Delcielo' },
    'cobranding': { cat: 'collab', year: '2023–2026', role: 'Briefs, licencias y aprobaciones', brand: 'Zoo York · Errante · NGX · Paramount · VIZ Media · Los Pitufos', wide: true },
    'tactica-comercial': { cat: 'marca', year: '2022–2026', role: 'Brief semanal de acciones comerciales', brand: 'Everlast · Zoo York · Errante · NGX · Origin', cover: '04.jpg' },
    'optimizacion': { cat: 'procesos', year: '2023–2026', role: 'Diseño de sistemas, datos e IA', brand: 'Sportex' },
    'gestion-equipos': { cat: 'procesos', year: '2019–2027', role: 'Liderazgo del área de Marketing', brand: 'Sportex · 5 marcas', wide: true, cover: '10.jpg', fit: 'contain' },
    'ia-aplicada': { cat: 'procesos', year: '2024–2026', role: 'Análisis, producción creativa y herramientas con IA', brand: 'Sportex · DERIOS' },
    'ia-creativa': { cat: 'marca', year: '2025–2026', role: 'Sistemas de diseño, dirección creativa e IA', brand: 'Errante · Zoo York · Everlast · NGX · Origin', cover: 'ds-zooyork.jpg' },
    'fun': { cat: 'ilustracion', year: '2012', role: 'Ilustración y animación', brand: 'Absolut Unique' },
    'ripley': { cat: 'ilustracion', year: '—', role: 'Ilustración animada, campaña', brand: 'Ripley.cl' },
    'index': { cat: 'ilustracion', year: '—', role: 'Animación', brand: 'Index' },
    'grolschxfaxxi': { cat: 'ilustracion', year: '—', role: 'Animación', brand: 'Grolsch × Faxxi' },
    'format': { cat: 'ilustracion', year: '—', role: 'Diseño e ilustración', brand: 'FORMAT' }
  };
  var EN = window.LANG === 'en';
  function T(es, en) { return EN ? en : es; }
  // Version of the portfolio (profiles.js): 'exec' at the root, 'creative' in /creativo/.
  var PR = (window.PROFILES || {})[window.PROFILE || 'exec'] || null;
  function L(pair) { return pair ? (EN ? pair[1] : pair[0]) : ''; }
  var ROLE_EN = {
    'zoo-york-30-years': 'Project leader, global campaign', 'editorial-moda': 'Creative direction and approval', 'zy-x-alone-files': 'Concept, launch and POP',
    'errante-x-pablo-del-cielo': 'Concept and project management', 'cobranding': 'Briefs, licensing and approvals', 'tactica-comercial': 'Weekly brief of commercial actions',
    'optimizacion': 'Systems design, data and AI', 'gestion-equipos': 'Head of the Marketing department', 'ia-aplicada': 'Analysis, creative production and tools with AI', 'ia-creativa': 'Design systems, creative direction and AI', 'fun': 'Illustration and animation', 'ripley': 'Animated illustration, campaign',
    'index': 'Animation', 'grolschxfaxxi': 'Animation', 'format': 'Design and illustration'
  };
  if (EN) Object.keys(ROLE_EN).forEach(function (k) { if (META[k]) META[k].role = ROLE_EN[k]; });
  if (EN) { META['cobranding'].brand = 'Zoo York · Errante · NGX · Paramount · VIZ Media · The Smurfs'; META['gestion-equipos'].brand = 'Sportex · 5 brands'; }
  var CATS = EN
    ? [['all', 'All'], ['marca', 'Brand & campaigns'], ['editorial', 'Editorial'], ['collab', 'Collabs'], ['procesos', 'Teams & processes'], ['ilustracion', 'Illustration & animation']]
    : [['all', 'Todo'], ['marca', 'Marca y campañas'], ['editorial', 'Editorial'], ['collab', 'Collabs'], ['procesos', 'Equipos y procesos'], ['ilustracion', 'Ilustración y animación']];
  var WORK = P.filter(function (p) { return !p.hidden && !p.links; });
  if (PR) {
    Object.keys(PR.cats || {}).forEach(function (k) { if (META[k]) META[k].cat = PR.cats[k]; });
    if (PR.wide) Object.keys(META).forEach(function (k) { META[k].wide = PR.wide.indexOf(k) > -1; });
    var CN = PR.catNames || {};
    CATS = CATS.map(function (c) { return CN[c[0]] ? [c[0], L(CN[c[0]])] : c; });
    Object.keys(CN).forEach(function (k) { if (!CATS.some(function (c) { return c[0] === k; })) CATS.splice(1, 0, [k, L(CN[k])]); });
    var ord = PR.order || [], hide = PR.hide || [];
    WORK = WORK.filter(function (p) { return hide.indexOf(p.slug) < 0; }).sort(function (a, b) {
      var ia = ord.indexOf(a.slug), ib = ord.indexOf(b.slug);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    });
  }
  var filter = 'all', lbList = [], lbIdx = 0;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function parse(slug, list) {
    return (list || '').trim().split(/\s+/).filter(Boolean).map(function (s) {
      var m = s.split(':'), wh = m[1].split('x');
      return { src: IMG + slug + '/' + m[0], w: +wh[0], h: +wh[1], video: /\.(mp4|webm)$/i.test(m[0]) };
    });
  }
  function allImages(p) {
    var a = parse(p.slug, p.images);
    (p.blocks || []).forEach(function (b) { a = a.concat(parse(p.slug, b.images)); });
    return a;
  }
  function cover(p) {
    var a = allImages(p).filter(function (x) { return !x.video; });
    if (!a.length) return null;
    var mc = (META[p.slug] || {}).cover;
    if (mc) { var f = a.filter(function (x) { return x.src.split('/').pop() === mc; })[0]; if (f) return f; }
    if ((META[p.slug] || {}).wide) { var l = a.filter(function (x) { return x.w > x.h * 1.15; })[0]; if (l) return l; }
    return a[0];
  }
  function paras(text) {
    return text.split(/\n\n+/).map(function (t) {
      var lines = t.split('\n'), items = lines.filter(function (l) { return /^• /.test(l); });
      if (!items.length) return '<p>' + esc(t) + '</p>';
      return lines.filter(function (l) { return !/^• /.test(l); }).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') +
        '<ul class="bul">' + items.map(function (l) { return '<li>' + esc(l.slice(2)) + '</li>'; }).join('') + '</ul>';
    }).join('');
  }

  // ---------- Home ----------
  function home(anchor) {
    var bio = PR ? L(PR.bio) : (bySlug.inicio ? bySlug.inicio.text : '');
    var v = el('div', 'view');
    if (PR) v.innerHTML =
      '<section class="hero"><div class="hero-txt"><p class="kicker">' + L(PR.kicker) + '</p>' +
      '<h1' + (PR.h1Class ? ' class="' + PR.h1Class + '"' : '') + '>' + L(PR.h1) + '</h1>' +
      '<p class="lede">' + esc(L(PR.lede)) + '</p>' +
      '<div class="ctas"><a class="btn" href="#/trabajo">' + L(PR.cta) + '</a>' +
      (PR.cv ? '<a class="btn ghost" href="' + ROOT + L(PR.cv) + '" target="_blank" rel="noopener">' + L(PR.cta2) + '</a>' : '') + '</div>' +
      '</div><a class="hero-media" href="#/trabajo" aria-label="' + T('Ver proyecto destacado', 'See featured project') + '"></a></section>' +
      '<div class="stats" role="list">' + PR.stats.map(function (s) {
        var shown = (s.pre || '') + s.n.toLocaleString(EN ? 'en-US' : 'es-CL') + (s.suf || '');
        return '<div role="listitem"><b data-count="' + s.n + '" data-prefix="' + (s.pre || '') + '" data-suffix="' + (s.suf || '') + '">' + shown + '</b><span>' + esc(EN ? s.en : s.es) + '</span></div>';
      }).join('') + '</div>';
    else v.innerHTML =
      '<section class="hero"><div class="hero-txt"><p class="kicker">' + T('Santiago de Chile · Disponible para proyectos', 'Santiago, Chile · Open to projects') + '</p>' +
      T('<h1>Diseño, marca y <em>sistemas</em> que hacen crecer el trabajo creativo.</h1>', '<h1>Design, brand and <em>systems</em> that grow creative work.</h1>') +
      '<p class="lede">' + T('Ilustrador, diseñador y Gerente de Marketing. Dirijo campañas, editoriales y collabs para Zoo York, Everlast, Errante y NGX, y diseño los flujos, datos y herramientas de IA que potencian su performance comercial. Mi trabajo es data-based: decido a partir de insights comerciales que reviso de forma regular y continua, en estrecha relación con los canales de venta.',
        'Illustrator, designer and Marketing Manager. I lead campaigns, editorials and collabs for Zoo York, Everlast, Errante and NGX, and design the workflows, data and AI tools that boost their commercial performance. My work is data-based: I decide from commercial insights I review regularly and continuously, in close relationship with the sales channels.') + '</p>' +
      '<a class="btn" href="#/trabajo">' + T('Ver trabajo ↓', 'See work ↓') + '</a></div><a class="hero-media" href="#/errante-x-pablo-del-cielo" aria-label="' + T('Ver proyecto destacado', 'See featured project') + '"></a></section>' +
      '<div class="stats" role="list">' +
      '<div role="listitem"><b data-count="17" data-suffix="+">17+</b><span>' + T('años de diseño y marca', 'years in design and brand') + '</span></div>' +
      '<div role="listitem"><b data-count="300" data-suffix="+">300+</b><span>' + T('sesiones de fotos dirigidas', 'photo shoots directed') + '</span></div>' +
      '<div role="listitem"><b data-count="9000" data-suffix="+">' + T('9.000+', '9,000+') + '</b><span>' + T('imágenes de campaña', 'campaign images') + '</span></div>' +
      '<div role="listitem"><b data-count="4">4</b><span>' + T('marcas lideradas', 'brands led') + '</span></div></div>';
    if (window.CLIENTS) {
      var items = []; window.CLIENTS.forEach(function (g) { g[1].forEach(function (n) { items.push(n); }); });
      items.sort(function (a, b) { return (b[1] ? 1 : 0) - (a[1] ? 1 : 0); });
      var track = items.map(function (n) {
        if (n[1]) {
          // Equal optical weight: same area for every logo, so wide wordmarks render shorter.
          var m = n[1].split(':'), wh = m[1].split('x'), ar = +wh[0] / +wh[1];
          var h = Math.max(26, Math.min(64, Math.sqrt(7000 / ar))), w = Math.round(h * ar);
          return '<span class="lg"><img src="' + IMG + 'logos/' + m[0] + '" alt="" width="' + w + '" height="' + Math.round(h) + '" style="height:' + Math.round(h) + 'px" loading="lazy"></span>';
        }
        return '<span>' + esc(n[0]) + '</span>';
      }).join('');
      var mq = el('section', 'marquee', '<p class="mq-label">' + (PR ? L(PR.marquee) : T('Marcas, licencias e instituciones con las que he trabajado', 'Brands, licenses and institutions I have worked with')) + '</p><div class="mq" aria-hidden="true"><div class="mq-track">' + track + track + '</div></div>' +
        '<ul class="sr">' + window.CLIENTS.map(function (g) { return '<li>' + esc(g[0]) + ': ' + esc(g[1].map(function (n) { return n[0]; }).join(', ')) + '</li>'; }).join('') + '</ul>');
      v.appendChild(mq);
    }
    var work = el('section', 'work'); work.id = 'trabajo';
    var head = el('div', 'work-head', '<h2>' + (PR ? L(PR.workTitle) : T('Trabajo seleccionado', 'Selected work')) + '</h2>');
    var fl = el('div', 'filters'); fl.setAttribute('role', 'group'); fl.setAttribute('aria-label', T('Filtrar proyectos', 'Filter projects'));
    CATS.forEach(function (c) {
      var n = c[0] === 'all' ? WORK.length : WORK.filter(function (p) { return (META[p.slug] || {}).cat === c[0]; }).length;
      if (!n) return;
      var b = el('button', '', esc(c[1]) + '<sup>' + n + '</sup>'); b.type = 'button'; b.dataset.f = c[0];
      b.setAttribute('aria-pressed', c[0] === filter ? 'true' : 'false');
      b.onclick = function () { filter = c[0]; [].forEach.call(fl.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); applyFilter(grid); };
      fl.appendChild(b);
    });
    head.appendChild(fl); work.appendChild(head);
    var grid = el('div', 'grid');
    WORK.forEach(function (p, i) {
      var m = META[p.slug] || {}, c = cover(p);
      var a = el('a', 'card' + (m.wide ? ' wide' : '')); a.href = '#/' + p.slug; a.dataset.cat = m.cat || '';
      var ph = el('div', 'ph');
      if (m.fit === 'contain') ph.classList.add('contain');
      if (c) { var im = new Image(); im.src = c.src; im.alt = ''; im.loading = i < 4 ? 'eager' : 'lazy'; im.decoding = 'async'; ph.appendChild(im); }
      else ph.appendChild(el('div', 'type', '')), ph.style.background = 'var(--accent)';
      ph.appendChild(el('span', 'n', String(i + 1).padStart(2, '0')));
      ph.appendChild(el('span', 'go', '→'));
      a.appendChild(ph);
      a.appendChild(el('h3', '', esc(p.title)));
      a.appendChild(el('p', '', esc((CATS.filter(function (c) { return c[0] === m.cat; })[0] || ['', ''])[1] + (m.year && m.year !== '—' ? ' · ' + m.year : ''))));
      grid.appendChild(a);
    });
    applyFilter(grid);
    work.appendChild(grid); v.appendChild(work);

    var about = el('section', 'about'); about.id = 'sobre';
    about.innerHTML = '<h2>' + (PR ? L(PR.aboutTitle) : T('Sobre mí', 'About')) + '</h2><div class="body">' + paras(bio) +
      '<ul class="skills">' + (PR ? L(PR.skills) : EN ? ['Creative direction', 'Branding', '360 campaigns', 'Art direction', 'Licensing & collabs', 'Illustration & animation', 'Team management', 'UX & processes', 'Data & applied AI'] : ['Dirección creativa', 'Branding', 'Campañas 360', 'Dirección de arte', 'Licencias y collabs', 'Ilustración y animación', 'Gestión de equipos', 'UX y procesos', 'Datos e IA aplicada']).map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>';
    v.appendChild(about);
    v.appendChild(pressSection());
    swap(v);
    counters(v);
    heroReel(v.querySelector('.hero-media'));
    if (anchor) { var t = document.getElementById(anchor); if (t) setTimeout(function () { t.scrollIntoView({ behavior: 'smooth' }); }, 60); }
  }
  // Crossfading reel of highlights in the hero, each linking to its project.
  var REEL = PR && PR.reel ? PR.reel : [['errante-x-pablo-del-cielo', '01.jpg'], ['zoo-york-30-years', '01.jpg'], ['zy-x-alone-files', '02.jpg'], ['errante-x-pablo-del-cielo', '02.jpg'], ['zoo-york-30-years', '02.jpg'], ['zy-x-alone-files', '05.jpg'], ['errante-x-pablo-del-cielo', '03.jpg'], ['zoo-york-30-years', '03.jpg'], ['zy-x-alone-files', '08.jpg']];
  var reelTimer;
  function heroReel(box) {
    if (!box) return; clearInterval(reelTimer);
    var cap = el('span', 'cap'); var slides = [];
    REEL.forEach(function (r, i) {
      if (!bySlug[r[0]]) return;
      var im = new Image(); im.src = IMG + r[0] + '/' + r[1]; im.alt = ''; im.decoding = 'async'; if (i > 1) im.loading = 'lazy';
      im.dataset.slug = r[0]; box.appendChild(im); slides.push(im);
    });
    box.appendChild(cap);
    var k = 0;
    function show(n) { slides.forEach(function (s, j) { s.classList.toggle('on', j === n); }); var p = bySlug[slides[n].dataset.slug]; box.href = '#/' + p.slug; cap.textContent = p.title + ' →'; }
    show(0);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    reelTimer = setInterval(function () { if (!document.body.contains(box)) return clearInterval(reelTimer); k = (k + 1) % slides.length; show(k); }, 3200);
  }
  function applyFilter(grid) {
    [].forEach.call(grid.children, function (c) { c.classList.toggle('hide', filter !== 'all' && c.dataset.cat !== filter); });
  }
  function pressSection() {
    var p = P.filter(function (x) { return x.links; })[0]; var s = el('section', 'press'); s.id = 'prensa';
    if (!p) return s;
    s.innerHTML = '<h2>' + T('Prensa y menciones', 'Press and mentions') + '</h2><ol>' + p.links.map(function (l) {
      return '<li><a href="' + esc(l[3]) + '" target="_blank" rel="noopener"><span class="t">' + esc(l[0]) + '</span><span class="s">' + esc(l[1]) + '</span><span class="d">' + esc(l[2]) + '</span></a></li>';
    }).join('') + '</ol>';
    return s;
  }
  function counters(root) {
    var nums = root.querySelectorAll('[data-count]');
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        var b = e.target, end = +b.dataset.count, suf = b.dataset.suffix || '', pre = b.dataset.prefix || '', t0 = performance.now();
        (function f(t) { var k = Math.min(1, (t - t0) / 1200), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
          b.textContent = pre + v.toLocaleString(EN ? 'en-US' : 'es-CL') + suf; if (k < 1) requestAnimationFrame(f); })(t0);
      });
    }, { threshold: .6 });
    [].forEach.call(nums, function (n) { io.observe(n); });
  }

  // ---------- Project ----------
  function project(p) {
    var m = META[p.slug] || {}, v = el('div', 'view');
    lbList = [];
    var head = el('section', 'proj-head', '<a class="back" href="#/">' + T('← Todo el trabajo', '← All work') + '</a><h1>' + esc(p.title) + '</h1>');
    v.appendChild(head);
    var cat = (CATS.filter(function (c) { return c[0] === m.cat; })[0] || ['', ''])[1];
    var meta = el('dl', 'meta');
    [[T('Año', 'Year'), m.year], [T('Rol', 'Role'), m.role], [T('Marca / cliente', 'Brand / client'), m.brand], [T('Disciplina', 'Discipline'), cat]].forEach(function (r) {
      if (r[1] && r[1] !== '—') meta.appendChild(el('div', '', '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'));
    });
    if (meta.children.length) v.appendChild(meta);
    var sm = PR && PR.summary && PR.summary[p.slug];
    if (sm) {
      var sb = el('section', 'summary', '<h2>' + T('Resumen ejecutivo', 'Executive summary') + '</h2>');
      var sd = el('dl', '');
      sm.forEach(function (r) { sd.appendChild(el('div', '', '<dt>' + esc(EN ? r[1] : r[0]) + '</dt><dd>' + esc(EN ? r[3] : r[2]) + '</dd>')); });
      sb.appendChild(sd); v.appendChild(sb);
    }
    if (p.text) { var intro = el('section', 'intro', '<div></div><div class="lead">' + paras(p.text) + '</div>'); v.appendChild(intro); }
    if (p.videos) {
      var vids = el('div', 'vids');
      p.videos.forEach(function (x) {
        var r = x[1].split(':'), tall = +r[1] > +r[0];
        var w = el('div', 'v' + (tall ? '' : ' h'));
        w.innerHTML = '<iframe src="https://player.vimeo.com/video/' + x[0] + '?dnt=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy" title="Video ' + esc(p.title) + '"></iframe>';
        vids.appendChild(w);
      });
      v.appendChild(vids);
    }
    var imgs = parse(p.slug, p.images);
    if (imgs.length) { var gw = el('div', 'gallery-wrap'); gw.appendChild(gallery(imgs, p.title)); v.appendChild(gw); }
    (p.blocks || []).forEach(function (b, i) {
      var parts = b.text.split(/\n\n+/), title = parts.shift();
      var bl = el('section', 'block');
      bl.innerHTML = '<div class="label"><span class="idx">' + String(i + 1).padStart(2, '0') + '</span><h2>' + esc(title) + '</h2></div>';
      var right = el('div', 'copy', paras(parts.join('\n\n')));
      var bi = parse(p.slug, b.images); if (bi.length) right.appendChild(gallery(bi, title));
      bl.appendChild(right); v.appendChild(bl);
    });
    var idx = WORK.indexOf(p), nx = WORK[(idx + 1) % WORK.length];
    if (idx > -1) v.appendChild(el('a', 'next', '<span>' + T('Siguiente proyecto', 'Next project') + '</span><b>' + esc(nx.title) + ' →</b>')).href = '#/' + nx.slug;
    swap(v);
    document.title = p.title + ' — Clemente del Río';
  }
  function gallery(items, title) {
    var g = el('div', 'gallery');
    if (items.length && items.every(function (x) { return x.w > x.h * 1.3; })) g.classList.add('single');
    items.forEach(function (im) {
      var d = el('div', 'it' + (im.video ? ' clip' : ''));
      d.style.aspectRatio = im.w + ' / ' + im.h;
      if (im.video) {
        var vd = document.createElement('video'); vd.src = im.src; vd.muted = true; vd.loop = true; vd.autoplay = true; vd.playsInline = true; vd.setAttribute('muted', '');
        vd.onloadeddata = function () { d.classList.add('ok'); };
        var s = el('span', 'snd', T('sonido', 'sound'));
        d.onclick = function () { vd.muted = !vd.muted; s.textContent = vd.muted ? T('sonido', 'sound') : T('silenciar', 'mute'); };
        d.appendChild(vd); d.appendChild(s);
      } else {
        var li = lbList.push(im) - 1;
        var img = new Image(); img.alt = title + T(' — imagen ', ' — image ') + (li + 1); img.loading = 'lazy'; img.decoding = 'async'; img.width = im.w; img.height = im.h;
        img.onload = function () { d.classList.add('ok'); }; img.src = im.src;
        d.tabIndex = 0; d.setAttribute('role', 'button'); d.setAttribute('aria-label', T('Ampliar ', 'Enlarge ') + img.alt);
        d.onclick = function () { openLb(li); };
        d.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(li); } };
        d.appendChild(img);
      }
      g.appendChild(d);
    });
    return g;
  }

  // ---------- Router ----------
  function swap(v) { main.innerHTML = ''; main.appendChild(v); }
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    document.querySelectorAll('nav [data-nav]').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === (h === 'sobre' || h === 'prensa' ? h : (h ? '' : 'work'))); });
    closeLb();
    if (bySlug[h] && !bySlug[h].hidden && !bySlug[h].links) { project(bySlug[h]); window.scrollTo(0, 0); }
    else { document.title = PR ? L(PR.title) : T('Clemente del Río — Diseño, marca y procesos', 'Clemente del Río — Design, brand and processes'); home(h === 'sobre' || h === 'prensa' || h === 'trabajo' ? h : null); if (!h) window.scrollTo(0, 0); }
    main.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);

  // ---------- Lightbox ----------
  var lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbCount = lb.querySelector('.lb-count'), lastFocus;
  function show() { var it = lbList[lbIdx]; lbImg.src = it.src; lbImg.alt = ''; lbCount.textContent = (lbIdx + 1) + ' / ' + lbList.length; }
  function openLb(i) { lastFocus = document.activeElement; lbIdx = i; show(); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb-close').focus(); }
  function closeLb() { if (lb.hidden) return; lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  function step(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; show(); }
  lb.querySelector('.lb-close').onclick = closeLb;
  lb.querySelector('.lb-prev').onclick = function () { step(-1); };
  lb.querySelector('.lb-next').onclick = function () { step(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'FIGURE') closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); tx = null; });

  // ---------- Language ----------
  if (EN) {
    [].forEach.call(document.querySelectorAll('[data-en]'), function (n) { n.textContent = n.getAttribute('data-en'); });
    var cvl = document.getElementById('cvlink'); if (cvl) cvl.href = ROOT + 'cv/Clemente-del-Rio-CV-en.pdf';
    document.querySelector('meta[name="description"]').content = 'Clemente del Río (DERIOS): illustrator, designer and marketing manager based in Santiago, Chile. Campaigns, fashion editorials, collabs and workflow optimization with data and AI.';
  }
  if (PR) {
    var cvp = document.getElementById('cvlink'); if (cvp && PR.cv) cvp.href = ROOT + L(PR.cv);
    var md = document.querySelector('meta[name="description"]'); if (md) md.content = L(PR.description);
    var ov = document.getElementById('otherv'); if (ov && PR.other) { ov.href = PR.other.href; ov.textContent = L(PR.other.label); }
  }
  var lgBtn = document.getElementById('lang');
  if (lgBtn) {
    lgBtn.dataset.on = EN ? 'en' : 'es';
    lgBtn.onclick = function () { window.setLang(EN ? 'es' : 'en'); };
  }

  // ---------- Chrome: header, progress, theme ----------
  var hdr = document.getElementById('top'), bar = document.getElementById('progress');
  window.addEventListener('scroll', function () {
    hdr.classList.toggle('scrolled', scrollY > 8);
    var max = document.documentElement.scrollHeight - innerHeight; bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  }, { passive: true });
  var root = document.documentElement, saved = null, TK = window.PROFILE === 'creative' ? 'theme-creative' : 'theme';
  try { saved = localStorage.getItem(TK); } catch (e) {}
  if (saved) root.dataset.theme = saved; else if (PR && PR.darkDefault) root.dataset.theme = 'dark';
  document.getElementById('theme').onclick = function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = t;
    try { localStorage.setItem(TK, t); } catch (e) {}
  };

  route();
})();
