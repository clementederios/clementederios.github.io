(function () {
  var P = window.PROJECTS;
  var menu = document.getElementById('menu');
  var content = document.getElementById('content');
  var lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbCount = lb.querySelector('.lb-count');
  var current = [], idx = 0;
  var EN = window.LANG === 'en';
  // Language switch: keep the current project hash when changing language.
  [].forEach.call(document.querySelectorAll('#lang a'), function (a) {
    a.classList.toggle('on', a.dataset.l === (EN ? 'en' : 'es'));
    a.addEventListener('click', function (e) { e.preventDefault(); try { localStorage.setItem('lang', a.dataset.l); } catch (x) {} location.href = location.pathname + location.hash; });
  });
  if (EN) {
    var hi = document.querySelector('[data-i18n="hello"]'); if (hi) hi.textContent = 'Hi!'; var cv = document.getElementById('cvlink'); if (cv) cv.href = (window.ROOT_BASE || '') + 'cv/Clemente-del-Rio-CV-en.pdf';
    document.querySelector('meta[name="description"]').content = 'Clemente del Río (DERIOS) — illustrator, designer and marketing manager based in Santiago, Chile.';
  }

  P.forEach(function (p) {
    if (p.hidden) return;
    var a = document.createElement('a');
    a.href = '#' + p.slug; a.textContent = p.title; a.dataset.slug = p.slug;
    if (p.sep) a.className = 'sep';
    menu.appendChild(a);
  });

  function parse(p, list) {
    return (list === undefined ? (p.images || '') : list).trim().split(/\s+/).filter(Boolean).map(function (s) {
      var m = s.split(':'), wh = m[1].split('x');
      return { src: (window.IMG_BASE || 'img/') + p.slug + '/' + m[0], w: +wh[0], h: +wh[1], video: /\.(mp4|webm)$/i.test(m[0]) };
    });
  }

  function render() {
    var slug = decodeURIComponent(location.hash.slice(1));
    var p = P.filter(function (x) { return x.slug === slug; })[0] || P.filter(function (x) { return x.home; })[0] || P[0];
    [].forEach.call(menu.children, function (a) { a.classList.toggle('on', a.dataset.slug === p.slug); });
    document.title = p.title + ' — Clemente del Río';
    content.innerHTML = '';
    content.className = (p.home || p.big) ? 'home' : '';
    current = [];
    if (p.text) content.appendChild(txt(p.text));
    if (p.home && window.CLIENTS) {
      var band = document.createElement('div'); band.className = 'band';
      window.CLIENTS.forEach(function (g) {
        var row = document.createElement('div'); row.className = 'brow';
        var h = document.createElement('span'); h.className = 'bh'; h.textContent = g[0]; row.appendChild(h);
        var logos = document.createElement('div'); logos.className = 'logos';
        var names = [];
        g[1].forEach(function (it) {
          if (it[1]) {
            var m = it[1].split(':'), wh = m[1].split('x'), ar = +wh[0] / +wh[1];
            var h = Math.round(Math.max(16, Math.min(40, Math.sqrt(2600 / ar))));
            var im = document.createElement('img'); im.src = (window.IMG_BASE || 'img/') + 'logos/' + m[0]; im.alt = it[0]; im.title = it[0];
            im.width = Math.round(h * ar); im.height = h; im.style.height = h + 'px'; im.loading = 'lazy';
            logos.appendChild(im);
          } else names.push(it[0]);
        });
        if (logos.children.length) row.appendChild(logos);
        if (names.length) { var p = document.createElement('p'); p.textContent = names.join(' · '); row.appendChild(p); }
        band.appendChild(row);
      });
      content.appendChild(band);
    }
    if (p.links) {
      var ul = document.createElement('ul'); ul.className = 'press';
      p.links.forEach(function (l) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.href = l[3]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = l[0];
        var m = document.createElement('span'); m.className = 'meta'; m.textContent = l[1] + ' — ' + l[2];
        li.appendChild(a); li.appendChild(m); ul.appendChild(li);
      });
      content.appendChild(ul);
    }
    (p.videos || []).forEach(function (v) {
      var r = v[1].split(':'), tall = +r[1] > +r[0];
      var wrap = document.createElement('div'); wrap.className = 'vid' + (tall ? ' tall' : '');
      var box = document.createElement('div'); box.className = 'box'; box.style.paddingTop = (100 * r[1] / r[0]) + '%';
      var f = document.createElement('iframe');
      f.src = 'https://player.vimeo.com/video/' + v[0] + '?dnt=1&title=0&byline=0&portrait=0';
      f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.loading = 'lazy';
      box.appendChild(f); wrap.appendChild(box); content.appendChild(wrap);
    });
    gal(p, parse(p));
    (p.blocks || []).forEach(function (b) {
      var sec = document.createElement('section'); sec.className = 'post';
      content.appendChild(sec);
      if (b.text) sec.appendChild(txt(b.text));
      gal(p, parse(p, b.images || ''), sec);
    });
    window.scrollTo(0, 0);
  }

  function txt(s) {
    var t = document.createElement('div'); t.className = 'txt';
    s.split(/\n\n+/).forEach(function (para) {
      var lines = para.split('\n'), items = lines.filter(function (l) { return /^• /.test(l); });
      if (items.length) {
        lines.forEach(function (l) { if (!/^• /.test(l)) { var e = document.createElement('p'); e.textContent = l; t.appendChild(e); } });
        var ul = document.createElement('ul');
        items.forEach(function (l) { var li = document.createElement('li'); li.textContent = l.slice(2); ul.appendChild(li); });
        t.appendChild(ul);
      } else { var e = document.createElement('p'); e.textContent = para; t.appendChild(e); }
    });
    return t;
  }

  function gal(p, items, parent) {
    parent = parent || content;
    items.forEach(function (x) { if (!x.video) current.push(x); });
    if (items.length) {
      var g = document.createElement('div'); g.className = 'gal';
      items.forEach(function (im, i) {
        var d = document.createElement('div'); d.className = 'it' + (im.video ? ' clip' : '');
        if (im.video) {
          var v = document.createElement('video');
          v.src = im.src; v.width = im.w; v.height = im.h; v.playsInline = true;
          v.muted = true; v.loop = true; v.autoplay = true; v.preload = 'metadata';
          v.setAttribute('muted', ''); v.title = EN ? 'Click to toggle sound' : 'Clic para activar / silenciar el sonido';
          var s = document.createElement('span'); s.className = 'snd'; s.textContent = EN ? 'sound' : 'sonido';
          d.addEventListener('click', function () { v.muted = !v.muted; s.textContent = v.muted ? (EN ? 'sound' : 'sonido') : (EN ? 'mute' : 'silenciar'); if (v.paused) v.play(); });
          d.appendChild(v); d.appendChild(s);
          if (window.IntersectionObserver) {
            new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause(); }); }, { threshold: 0.25 }).observe(v);
          }
        } else {
          var img = document.createElement('img'), li = current.indexOf(im);
          img.src = im.src; img.width = im.w; img.height = im.h; img.loading = i < 6 ? 'eager' : 'lazy';
          img.alt = p.title + ' ' + (i + 1); img.decoding = 'async';
          d.appendChild(img); d.addEventListener('click', function () { open(li); });
        }
        g.appendChild(d);
      });
      parent.appendChild(g);
    }
  }

  function show() { lbImg.src = current[idx].src; lbCount.textContent = (idx + 1) + ' / ' + current.length; }
  function open(i) { idx = i; show(); lb.hidden = false; }
  function close() { lb.hidden = true; lbImg.removeAttribute('src'); }
  function step(d) { idx = (idx + d + current.length) % current.length; show(); }
  lb.querySelector('.lb-close').onclick = close;
  lb.querySelector('.lb-prev').onclick = function (e) { e.stopPropagation(); step(-1); };
  lb.querySelector('.lb-next').onclick = function (e) { e.stopPropagation(); step(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbImg) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });

  window.addEventListener('hashchange', render);
  render();
})();
