/* =========================================================
   Zenitrax Booth — camera, four-shot session, film strip, AI pass.
   No dependencies. Everything but the AI call is local.
   ========================================================= */
(function () {
  'use strict';

  // Palette, paper patterns and swatch art all come from designs.js, which the
  // landing gallery loads too, so the two pages cannot drift apart.
  var DESIGNS = window.XmasDesigns;
  var tint = DESIGNS.tint;
  var seeded = DESIGNS.seeded;
  var drawBackdrop = DESIGNS.backdrop;

  var STYLES = [
    {
      key: 'cozy',
      name: 'Cozy Cabin',
      hint: 'wood · lights · cocoa',
      thumb: 'assets/img/styles/cozy-sm.jpg',
      filter: 'sepia(0.18) saturate(1.16) contrast(1.06) brightness(1.05)',
      accent: '#a4562a'
    },
    {
      key: 'sweater',
      name: 'Ugly Sweater',
      hint: 'red velvet · tinsel',
      thumb: 'assets/img/styles/sweater-sm.jpg',
      filter: 'saturate(1.45) contrast(1.14) hue-rotate(-8deg)',
      accent: '#b01f2e'
    },
    {
      key: 'snowglobe',
      name: 'Snow Globe',
      hint: 'blue hour · snow',
      thumb: 'assets/img/styles/snowglobe-sm.jpg',
      filter: 'saturate(0.82) brightness(1.09) contrast(1.03)',
      accent: '#3d7d99'
    },
    {
      key: 'studio',
      name: 'Studio Gold',
      hint: 'flash · gold set',
      thumb: 'assets/img/styles/studio-sm.jpg',
      filter: 'sepia(0.26) saturate(1.22) contrast(1.1) brightness(1.02)',
      accent: '#9c7a34'
    },
    {
      key: 'candy',
      name: 'Candy Cane',
      hint: 'peppermint · stripes',
      thumb: 'assets/img/styles/candy-sm.jpg',
      filter: 'saturate(1.5) contrast(1.12) brightness(1.04)',
      accent: '#cc1f33'
    },
    {
      key: 'gingerbread',
      name: 'Gingerbread',
      hint: 'icing · warm spice',
      thumb: 'assets/img/styles/gingerbread-sm.jpg',
      filter: 'sepia(0.32) saturate(1.12) contrast(1.05) brightness(1.03)',
      accent: '#8a5a2b'
    },
    {
      key: 'santa',
      name: 'Santa Suit',
      hint: 'velvet · fur trim',
      thumb: 'assets/img/styles/santa-sm.jpg',
      filter: 'saturate(1.32) contrast(1.12) hue-rotate(-4deg)',
      accent: '#a41c28'
    },
    {
      key: 'retro',
      name: 'Retro 70s',
      hint: 'wood panel · tinsel',
      thumb: 'assets/img/styles/retro-sm.jpg',
      filter: 'sepia(0.38) saturate(0.92) contrast(0.96) brightness(1.05)',
      accent: '#c05a1e'
    },
    {
      key: 'noel',
      name: 'Golden Noel',
      hint: 'forest · gold bow',
      thumb: '',
      filter: 'sepia(0.14) saturate(1.2) contrast(1.07) brightness(1.02)',
      accent: '#e3b25e'
    },
    {
      key: 'northpole',
      name: 'North Pole',
      hint: 'navy · moon',
      thumb: '',
      filter: 'saturate(0.94) brightness(1.06) contrast(1.04)',
      accent: '#9fc7e8'
    },
    {
      key: 'plaid',
      name: 'Winter Plaid',
      hint: 'tartan · pine',
      thumb: '',
      filter: 'saturate(1.18) contrast(1.08) brightness(1.03)',
      accent: '#b0242f'
    },
    {
      key: 'gingham',
      name: 'Gingham Bear',
      hint: 'checks · bow',
      thumb: '',
      filter: 'saturate(1.3) contrast(1.08) brightness(1.04)',
      accent: '#c0242f'
    },
    {
      key: 'frostman',
      name: 'Frosty',
      hint: 'snowman · cream',
      thumb: '',
      filter: 'saturate(1.04) contrast(1.05) brightness(1.07)',
      accent: '#b8402f'
    },
    {
      key: 'penguin',
      name: 'Penguin Pals',
      hint: 'penguin · gifts',
      thumb: '',
      filter: 'saturate(1.36) contrast(1.1) brightness(1.02)',
      accent: '#a41c28'
    },
    {
      key: 'baubles',
      name: 'Bauble Gold',
      hint: 'ornaments · stars',
      thumb: '',
      filter: 'sepia(0.2) saturate(1.25) contrast(1.08)',
      accent: '#e3b25e'
    },
    {
      key: 'reindeer',
      name: 'Rudolph',
      hint: 'snow · reindeer',
      thumb: '',
      filter: 'saturate(1.24) contrast(1.1) brightness(1.02)',
      accent: '#a11d26'
    },
    {
      key: 'santacard',
      name: 'Santa Card',
      hint: 'santa · snow',
      thumb: '',
      filter: 'saturate(1.3) contrast(1.08)',
      accent: '#f7e0cf'
    },
    {
      key: 'goldgreen',
      name: 'Gold & Green',
      hint: 'gold bow · gifts',
      thumb: '',
      filter: 'sepia(0.16) saturate(1.2) contrast(1.06)',
      accent: '#e3b25e'
    },
    {
      key: 'candysign',
      name: 'Candy Sign',
      hint: 'stripes · reindeer',
      thumb: '',
      filter: 'saturate(1.3) contrast(1.1) brightness(1.01)',
      accent: '#d42b31'
    },
    {
      key: 'snowmanblue',
      name: 'Snowman Blue',
      hint: 'navy · snow hill',
      thumb: '',
      filter: 'saturate(0.95) brightness(1.06) contrast(1.04)',
      accent: '#9fc0ea'
    },
    {
      key: 'garland',
      name: 'Garland & Bells',
      hint: 'pine · red bow',
      thumb: '',
      filter: 'sepia(0.14) saturate(1.12) contrast(1.06)',
      accent: '#c0242f'
    },
    {
      key: 'tartanlights',
      name: 'Tartan Lights',
      hint: 'plaid · fairy lights',
      thumb: '',
      filter: 'saturate(1.22) contrast(1.08)',
      accent: '#e3b25e'
    },
    {
      key: 'hatpine',
      name: 'Hat & Pine',
      hint: 'santa hat · sign',
      thumb: '',
      filter: 'sepia(0.12) saturate(1.15) contrast(1.07)',
      accent: '#c0242f'
    },
    {
      key: 'penguinnavy',
      name: 'Penguin Navy',
      hint: 'penguin · snow',
      thumb: '',
      filter: 'saturate(1.05) brightness(1.05) contrast(1.02)',
      accent: '#9fc7e8'
    },
    {
      key: 'blackgold',
      name: 'Black & Gold',
      hint: 'gold stars · script',
      thumb: '',
      filter: 'sepia(0.22) saturate(1.25) contrast(1.1)',
      accent: '#e3b25e'
    },
    {
      key: 'gingerbreadlane',
      name: 'Gingerbread Lane',
      hint: 'gingerbread · candy',
      thumb: '',
      filter: 'sepia(0.25) saturate(1.2) contrast(1.05)',
      accent: '#b9752f'
    }
  ];

  /*
    Layouts. Every template places the same four frames, only the grid and the
    frame size change, so the session, the uploads and the AI pass are
    untouched. Photo sizes are chosen so each frame stays the largest thing on
    the page at the width the booth actually displays.
  */
  var TEMPLATES = [
    { key: 'strip', name: 'Strip', hint: '4 up', cols: 1, rows: 4, rail: 26, pad: 16, pw: 556, ph: 556, gap: 18, head: 96, foot: 104 },
    { key: 'square', name: 'Square', hint: '2 × 2', cols: 2, rows: 2, rail: 22, pad: 14, pw: 277, ph: 277, gap: 14, head: 84, foot: 106 },
    { key: 'wide', name: 'Film', hint: '4 across', cols: 4, rows: 1, rail: 26, pad: 16, pw: 367, ph: 367, gap: 16, head: 128, foot: 112 },
    // Portrait frames, a widescreen reel and two prints-with-a-border forms:
    // same four shots, different shape, spacing and angle on the page.
    { key: 'tower', name: 'Tower', hint: '3:4 duo', cols: 2, rows: 2, rail: 22, pad: 14, pw: 264, ph: 352, gap: 14, head: 84, foot: 106 },
    { key: 'cinema', name: 'Cinema', hint: '16:9', cols: 1, rows: 4, rail: 26, pad: 16, pw: 560, ph: 315, gap: 16, head: 96, foot: 104 },
    { key: 'polaroid', name: 'Polaroid', hint: '2 × 2 · lip', cols: 2, rows: 2, rail: 22, pad: 14, pw: 268, ph: 244, lip: 46, gap: 16, head: 84, foot: 106 },
    { key: 'scatter', name: 'Scatter', hint: 'tilted', cols: 2, rows: 2, rail: 22, pad: 14, pw: 264, ph: 264, gap: 40, tilt: 3.2, trim: 9, head: 84, foot: 106 }
  ];

  function template() {
    for (var i = 0; i < TEMPLATES.length; i += 1) {
      if (TEMPLATES[i].key === state.template) return TEMPLATES[i];
    }
    return TEMPLATES[0];
  }

  // A diagram of the frame arrangement, shown on each layout button so the
  // shape can be judged before picking it. Drawn to the template's real
  // proportions, so a tall strip looks tall and a film reel looks wide.
  function layoutFigure(t) {
    var lip = t.lip || 0;
    var cellH = t.ph + lip;
    var W = t.rail * 2 + t.pad * 2 + t.cols * t.pw + (t.cols - 1) * t.gap;
    var H = t.head + t.rows * cellH + (t.rows - 1) * t.gap + t.foot;
    var s = Math.min(40 / W, 30 / H);
    var ox = (44 - W * s) / 2;
    var oy = (34 - H * s) / 2;
    var round = function (n) { return Math.round(n * 100) / 100; };
    var frames = '';
    for (var i = 0; i < 4; i += 1) {
      var x = ox + (t.rail + t.pad + (i % t.cols) * (t.pw + t.gap)) * s;
      var y = oy + (t.head + Math.floor(i / t.cols) * (cellH + t.gap)) * s;
      var w = t.pw * s;
      var h = (t.ph + lip) * s;
      var turn = t.tilt ? ' transform="rotate(' + (i % 2 === 0 ? -t.tilt : t.tilt) + ' ' + round(x + w / 2) + ' ' + round(y + h / 2) + ')"' : '';
      frames += '<rect x="' + round(x) + '" y="' + round(y) + '" width="' + round(w) + '" height="' + round(h) + '" rx="0.8"' + turn + '/>';
    }
    return '<svg class="layout-opt__fig" viewBox="0 0 44 34" width="44" height="34" aria-hidden="true" focusable="false">' +
      '<rect class="layout-opt__card" x="1" y="1" width="42" height="32" rx="3"/>' + frames + '</svg>';
  }

  function metricsFor(t) {
    // `pw`/`ph` set the frame shape, `lip` is the white paper under a
    // polaroid print, `trim` the white edge around a tilted one.
    var pw = t.pw;
    var ph = t.ph;
    var lip = t.lip || 0;
    var cellH = ph + lip;
    var cells = [];
    for (var i = 0; i < 4; i += 1) {
      cells.push({
        x: t.rail + t.pad + (i % t.cols) * (pw + t.gap),
        y: t.head + Math.floor(i / t.cols) * (cellH + t.gap)
      });
    }
    return {
      t: t,
      pw: pw,
      ph: ph,
      lip: lip,
      W: t.rail * 2 + t.pad * 2 + t.cols * pw + (t.cols - 1) * t.gap,
      H: t.head + t.rows * cellH + (t.rows - 1) * t.gap + t.foot,
      cells: cells,
      block: {
        x: t.rail + t.pad,
        y: t.head,
        w: t.cols * pw + (t.cols - 1) * t.gap,
        h: t.rows * cellH + (t.rows - 1) * t.gap
      }
    };
  }

  function metrics() {
    return metricsFor(template());
  }

  var SHOT_SIZE = 720;

  function look() {
    return DESIGNS.look(state.styleKey);
  }

  var NO_KEY_HINT =
    'No image-model key on the server yet. Set OPENAI_API_KEY (an image-capable one) and restart it — everything else here works without it.';
  var TODAY = (function () {
    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, '0'); };
    return pad(d.getDate()) + ' · ' + pad(d.getMonth() + 1) + ' · ' + d.getFullYear();
  }());

  var els = {
    video: document.getElementById('video'),
    stage: document.querySelector('.stage'),
    placeholder: document.getElementById('stagePlaceholder'),
    stageMessage: document.getElementById('stageMessage'),
    fallback: document.getElementById('stageFallback'),
    retry: document.getElementById('retryCamera'),
    fallbackUpload: document.getElementById('fallbackUpload'),
    countdown: document.getElementById('countdown'),
    flash: document.getElementById('flash'),
    tapStart: document.getElementById('tapStart'),
    switchCam: document.getElementById('switchCam'),
    retakeRow: document.getElementById('retakeRow'),
    styleLabel: document.getElementById('styleLabel'),
    dots: document.getElementById('dots'),
    status: document.getElementById('status'),
    styleList: document.getElementById('styleList'),
    start: document.getElementById('startBtn'),
    single: document.getElementById('singleBtn'),
    upload: document.getElementById('uploadBtn'),
    reset: document.getElementById('resetBtn'),
    fileInput: document.getElementById('fileInput'),
    download: document.getElementById('downloadBtn'),
    story: document.getElementById('storyBtn'),
    print: document.getElementById('printBtn'),
    countdownChips: document.getElementById('countdownChips'),
    share: document.getElementById('shareBtn'),
    caption: document.getElementById('captionInput'),
    ai: document.getElementById('aiBtn'),
    aiHint: document.getElementById('aiHint'),
    hint: document.getElementById('panelHint'),
    strip: document.getElementById('strip'),
    stripWrap: document.querySelector('.output__strip'),
    output: document.querySelector('.output'),
    templateList: document.getElementById('templateList'),
    metaExport: document.getElementById('metaExport'),
    stripEmpty: document.getElementById('stripEmpty'),
    outputTitle: document.getElementById('outputTitle'),
    outputText: document.getElementById('outputText'),
    viewToggle: document.getElementById('viewToggle'),
    metaSet: document.getElementById('metaSet'),
    metaFrames: document.getElementById('metaFrames'),
    stepLabel: document.getElementById('stepLabel'),
    outputUsing: document.getElementById('outputUsing')
  };

  var state = {
    styleKey: 'cozy',
    template: 'strip',
    countdown: 3,
    photos: [],
    caption: '',
    aiPhotos: null,
    view: 'original',
    cameraReady: false,
    previewReady: false,
    facing: 'user',
    running: false,
    runToken: 0,
    aiBusy: false
  };

  var stream = null;
  var cameraToken = 0;
  var imageCache = new Map();
  var grain = null;
  var composeSeq = 0;
  var noImageKey = false;

  /* ---------------- helpers ---------------- */

  function styleForKey(key) {
    for (var i = 0; i < STYLES.length; i++) {
      if (STYLES[i].key === key) return STYLES[i];
    }
    return STYLES[0];
  }

  function currentStyle() {
    return styleForKey(state.styleKey);
  }

  // One design as a real four-up strip, painted at thumbnail size. The chooser
  // shows the actual strip rather than a colour chip, so the choice is made on
  // the artwork you will get.
  function stripPreview(key, width, dpr) {
    dpr = dpr || Math.min(window.devicePixelRatio || 1, 2);
    var m = metricsFor(TEMPLATES[0]);
    m.preview = true;
    var scale = (width * dpr) / m.W;
    var canvas = document.createElement('canvas');
    canvas.width = Math.round(m.W * scale);
    canvas.height = Math.round(m.H * scale);
    canvas.getContext('2d').scale(scale, scale);
    paintStrip(canvas.getContext('2d'), m, DESIGNS.look(key), styleForKey(key), [null, null, null, null], '');
    return canvas;
  }

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function setStatus(text) {
    els.status.textContent = text;
  }

  function setHint(el, text, warn) {
    el.textContent = text;
    el.classList.toggle('is-warn', Boolean(warn));
  }

  function letterSpacing(ctx, value) {
    try { ctx.letterSpacing = value; } catch (err) { /* not supported, fine */ }
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Captions are typed by hand and drawn with the canvas, so they have to be
  // shortened to whatever room the footer has rather than overflow the strip.
  function fitText(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    var cut = text;
    while (cut.length > 1 && ctx.measureText(cut + '\u2026').width > maxWidth) {
      cut = cut.slice(0, -1);
    }
    return cut.replace(/\s+$/, '') + '\u2026';
  }

  function drawCaption(ctx, opt) {
    var text = String(opt.text || '').trim();
    var room = opt.right - opt.left;
    if (!text || room < 70) return;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = opt.color;
    ctx.font = opt.font;
    letterSpacing(ctx, '0px');
    ctx.fillText(fitText(ctx, text, room), opt.left + room / 2, opt.y);
    ctx.restore();
  }

  function loadImage(src) {
    if (imageCache.has(src)) return imageCache.get(src);
    var p = new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('image failed')); };
      img.src = src;
    });
    imageCache.set(src, p);
    return p;
  }

  // One crop rule for every source, so a landscape upload, a portrait upload and
  // a live camera frame all get a sensible square: the middle of a landscape
  // frame, but the upper part of a portrait one, which is where the head and
  // shoulders actually sit. Phones hand over plenty of both.
  function coverCrop(iw, ih) {
    var side = Math.min(iw, ih);
    var portrait = ih > iw * 1.02;
    return {
      sx: (iw - side) / 2,
      sy: portrait ? (ih - side) * 0.2 : (ih - side) / 2,
      side: side
    };
  }

  function drawCover(ctx, img, x, y, w, h) {
    var iw = img.naturalWidth || img.width;
    var ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    var scale = Math.max(w / iw, h / ih);
    var dw = iw * scale;
    var dh = ih * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function grainPattern(ctx) {
    if (grain) return grain;
    var tile = document.createElement('canvas');
    tile.width = tile.height = 128;
    var gx = tile.getContext('2d');
    var data = gx.createImageData(128, 128);
    for (var i = 0; i < data.data.length; i += 4) {
      var v = (Math.random() * 255) | 0;
      data.data[i] = v;
      data.data[i + 1] = v;
      data.data[i + 2] = v;
      data.data[i + 3] = 34;
    }
    gx.putImageData(data, 0, 0);
    grain = ctx.createPattern(tile, 'repeat');
    return grain;
  }

  /* ---------------- styles UI ---------------- */

  function renderStyles() {
    els.styleList.textContent = '';
    STYLES.forEach(function (style) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'style-opt';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(style.key === state.styleKey));
      btn.dataset.key = style.key;

      var art = stripPreview(style.key, 64);
      art.className = 'style-opt__art';
      art.setAttribute('role', 'presentation');

      var label = document.createElement('span');
      label.className = 'style-opt__name';
      label.textContent = style.name;
      var small = document.createElement('small');
      small.textContent = style.hint;
      label.appendChild(small);

      btn.appendChild(art);
      btn.appendChild(label);
      btn.addEventListener('click', function () { setStyle(style.key); });
      els.styleList.appendChild(btn);
    });
  }

  function renderTemplates() {
    els.templateList.textContent = '';
    TEMPLATES.forEach(function (tpl) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'layout-opt';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(tpl.key === state.template));
      btn.dataset.template = tpl.key;

      btn.insertAdjacentHTML('afterbegin', layoutFigure(tpl));

      var name = document.createElement('strong');
      name.textContent = tpl.name;
      var hint = document.createElement('span');
      hint.textContent = tpl.hint;

      btn.appendChild(name);
      btn.appendChild(hint);
      btn.addEventListener('click', function () { setTemplate(tpl.key); });
      els.templateList.appendChild(btn);
    });
  }

  function setTemplate(key) {
    state.template = key;
    Array.prototype.forEach.call(els.templateList.children, function (btn) {
      btn.setAttribute('aria-checked', String(btn.dataset.template === key));
    });
    updateUi();
    // Redraw even with an empty strip, so the new shape is visible before the
    // first shot rather than only after four frames are in.
    compose();
  }

  function setStyle(key) {
    state.styleKey = key;
    var style = currentStyle();

    els.styleLabel.textContent = style.name;
    els.metaSet.textContent = style.name;
    els.video.style.filter = style.filter;
    if (els.outputUsing) els.outputUsing.textContent = ' · ' + style.name + ' · ' + template().name;

    Array.prototype.forEach.call(els.styleList.children, function (child) {
      child.setAttribute('aria-checked', String(child.dataset.key === key));
    });

    // With a long rail of strips, a set picked from the URL or the keyboard may
    // sit out of view: nudge the rail just enough to show it.
    var picked = els.styleList.querySelector('[aria-checked="true"]');
    if (picked) {
      var box = els.styleList;
      var pr = picked.getBoundingClientRect();
      var br = box.getBoundingClientRect();
      if (pr.left < br.left) box.scrollLeft -= (br.left - pr.left) + 10;
      else if (pr.right > br.right) box.scrollLeft += (pr.right - br.right) + 10;
    }

    // The paper and decoration change with the design, so redraw the empty
    // strip too: browsing every card should not need a photo first.
    compose();
  }

  /* ---------------- camera ---------------- */

  function stopStream() {
    if (!stream) return;
    stream.getTracks().forEach(function (track) {
      try { track.stop(); } catch (err) { /* already gone */ }
    });
    stream = null;
  }

  function updateCameraChrome() {
    var rear = state.facing === 'environment';
    els.stage.classList.toggle('is-rear', rear);
    els.switchCam.hidden = !state.cameraReady;
    var label = rear ? 'Switch to the front camera' : 'Switch to the back camera';
    els.switchCam.setAttribute('aria-label', label);
    els.switchCam.title = label;
  }

  // A portrait phone camera needs a portrait stage, and the square crop has to
  // lean towards the top of the frame or the heads fall out of the shot.
  function syncStageOrientation() {
    var vw = els.video.videoWidth;
    var vh = els.video.videoHeight;
    els.stage.classList.toggle('is-portrait', Boolean(vw && vh && vh > vw * 1.05));
  }

  // iOS Safari hands over a stream but can leave the <video> paused, or frozen
  // on a black first frame, until the page has had a real tap. Detect that
  // instead of showing a dead rectangle the visitor cannot explain.
  async function startPreview() {
    if (!stream) return false;
    els.video.muted = true;
    els.video.setAttribute('playsinline', '');
    els.video.setAttribute('webkit-playsinline', '');
    try { await els.video.play(); } catch (err) { /* a gesture is required */ }
    await wait(90);
    syncStageOrientation();

    var playing = !els.video.paused && els.video.readyState >= 2;
    if (playing) {
      els.tapStart.hidden = true;
      els.stage.classList.remove('needs-tap');
      els.stage.classList.add('is-live');
      state.previewReady = true;
    } else {
      els.tapStart.hidden = false;
      els.stage.classList.remove('is-live');
      els.stage.classList.add('needs-tap');
      state.previewReady = false;
    }
    updateUi();
    return playing;
  }

  async function initCamera(facing) {
    if (facing) state.facing = facing;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraFailed('This browser cannot open a camera. Upload four photos instead.');
      return;
    }
    var token = ++cameraToken;
    setStatus('Asking for the camera…');
    els.stageMessage.textContent = 'Waiting for the camera…';
    els.fallback.hidden = true;
    els.tapStart.hidden = true;
    state.cameraReady = false;
    state.previewReady = false;
    els.stage.classList.remove('is-live', 'needs-tap');
    stopStream();
    updateCameraChrome();

    try {
      var media = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: state.facing },
          width: { ideal: 1280 },
          height: { ideal: 1280 }
        },
        audio: false
      });

      // A newer attempt owns the camera now, so release this late one instead
      // of overwriting the live preview and the status line.
      if (token !== cameraToken) {
        media.getTracks().forEach(function (track) { track.stop(); });
        return;
      }

      stream = media;
      // Phones hand the camera to whoever asks; say so instead of freezing.
      var track = stream.getVideoTracks()[0];
      if (track) {
        track.addEventListener('ended', function () {
          if (stream !== media) return;
          cameraFailed('The camera went to another app. Open the camera again to keep shooting.');
        });
      }
      els.video.srcObject = stream;
      state.cameraReady = true;
      updateCameraChrome();
      els.video.style.filter = currentStyle().filter;
      var playing = await startPreview();
      setStatus(playing ? 'Camera on' : 'Tap the preview to start it');
      updateUi();
    } catch (err) {
      if (token !== cameraToken) return;
      var name = err && err.name ? err.name : '';
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        cameraFailed('Camera access was blocked. Allow it in the address bar, or upload photos.');
      } else if (name === 'NotFoundError' || name === 'OverconstrainedError') {
        cameraFailed('No camera was found on this device. Upload four photos instead.');
      } else {
        cameraFailed('The camera did not start. Upload four photos instead.');
      }
    }
  }

  function switchCamera() {
    if (state.running || !state.cameraReady) return;
    initCamera(state.facing === 'user' ? 'environment' : 'user');
  }

  function cameraFailed(message) {
    state.cameraReady = false;
    state.previewReady = false;
    els.stage.classList.remove('is-live', 'needs-tap');
    els.tapStart.hidden = true;
    els.switchCam.hidden = true;
    els.stageMessage.textContent = message;
    els.fallback.hidden = false;
    setStatus('Camera off');
    updateUi();
  }

  /* ---------------- capture ---------------- */

  function captureFromVideo() {
    var video = els.video;
    var vw = video.videoWidth;
    var vh = video.videoHeight;
    if (!vw || !vh || video.readyState < 2) return null;

    var crop = coverCrop(vw, vh);
    if (!crop.side) return null;

    var canvas = document.createElement('canvas');
    canvas.width = canvas.height = SHOT_SIZE;
    var ctx = canvas.getContext('2d');
    // Only the front camera is mirrored, and so is the preview.
    if (state.facing === 'user') {
      ctx.translate(SHOT_SIZE, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, crop.sx, crop.sy, crop.side, crop.side, 0, 0, SHOT_SIZE, SHOT_SIZE);
    return canvas.toDataURL('image/jpeg', 0.92);
  }

  function flash() {
    els.flash.classList.remove('fire');
    void els.flash.offsetWidth;
    els.flash.classList.add('fire');
  }

  function fireCountdown(token) {
    // The length is a visitor choice: a group needs longer to arrange itself,
    // and a single person shooting alone wants no wait at all.
    var total = state.countdown;
    if (!total) return Promise.resolve(token === state.runToken);
    return new Promise(function (resolve) {
      var n = total;
      function step() {
        if (token !== state.runToken) { resolve(false); return; }
        if (n === 0) { resolve(true); return; }
        els.countdown.textContent = String(n);
        els.countdown.classList.remove('tick');
        void els.countdown.offsetWidth;
        els.countdown.classList.add('tick');
        n -= 1;
        setTimeout(step, 850);
      }
      step();
    });
  }

  async function runSession() {
    if (state.running) { stopSession(); return; }

    if (!state.cameraReady) {
      setHint(els.hint, 'The camera is not running, so there is nothing to shoot. Upload four photos instead.', true);
      return;
    }

    var token = ++state.runToken;
    state.running = true;
    state.aiPhotos = null;
    state.view = 'original';
    state.photos = [];
    updateUi();

    els.start.textContent = 'Stop';
    setStatus('Shooting · frame 1 of 4');

    for (var i = 0; i < 4; i += 1) {
      var ready = await fireCountdown(token);
      if (!ready) break;

      flash();
      var shot = captureFromVideo();
      if (!shot) {
        setHint(els.hint, 'The preview is not playing yet. Tap it once, then take the shots.', true);
        break;
      }
      state.photos.push(shot);
      updateUi();
      setStatus('Frame ' + (i + 1) + ' of 4');

      if (i < 3) await wait(1000);
      if (token !== state.runToken) break;
    }

    state.running = false;
    els.start.textContent = 'Take 4 shots';
    updateUi();

    if (state.photos.length === 4) {
      setStatus('Strip ready');
      setHint(els.hint, 'Four frames in. Download the PNG, or try the AI makeover.', false);
    } else if (state.photos.length) {
      setStatus('Session stopped · ' + state.photos.length + ' of 4');
    } else {
      setStatus('Camera on');
    }
  }

  function stopSession() {
    state.runToken += 1;
    state.running = false;
    els.start.textContent = 'Take 4 shots';
    els.countdown.classList.remove('tick');
    updateUi();
    setStatus('Session stopped');
  }

  // Replace one frame and leave the other three exactly as they are.
  async function retakeFrame(index) {
    if (state.running || !state.cameraReady || !state.photos[index]) return;

    var token = ++state.runToken;
    state.running = true;
    updateUi();
    setStatus('Retaking frame ' + (index + 1) + ' of 4');

    var ready = await fireCountdown(token);
    if (!ready) {
      state.running = false;
      updateUi();
      return;
    }

    flash();
    var shot = captureFromVideo();
    state.running = false;

    if (!shot) {
      updateUi();
      setHint(els.hint, 'The preview is not playing yet. Tap it once, then retake.', true);
      setStatus('Camera on');
      return;
    }

    state.photos[index] = shot;
    state.aiPhotos = null;
    setView('original');
    setHint(els.hint, 'Frame ' + (index + 1) + ' replaced. The other three are untouched.', false);
    setStatus('Frame ' + (index + 1) + ' retaken');
  }

  /* ---------------- uploads ---------------- */

  async function addFiles(files) {
    var list = Array.prototype.slice.call(files).filter(function (file) {
      return file && /^image\//.test(file.type);
    });
    if (!list.length) return;

    if (state.photos.length >= 4 || list.length >= 4) state.photos = [];
    list = list.slice(0, 4 - state.photos.length);

    setStatus('Reading photos…');

    for (var i = 0; i < list.length; i += 1) {
      try {
        var dataUrl = await readAsDataURL(list[i]);
        state.photos.push(await squareImage(dataUrl));
        updateUi();
      } catch (err) {
        setHint(els.hint, 'One of those files could not be read. Try a JPEG or PNG.', true);
      }
    }

    state.aiPhotos = null;
    state.view = 'original';
    updateUi();
    setStatus(state.photos.length === 4 ? 'Strip ready' : state.photos.length + ' of 4 frames');
  }

  function readAsDataURL(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(reader.error); };
      reader.readAsDataURL(file);
    });
  }

  function squareImage(dataUrl) {
    return loadImage(dataUrl).then(function (img) {
      var iw = img.naturalWidth || img.width;
      var ih = img.naturalHeight || img.height;
      var crop = coverCrop(iw, ih);
      if (!crop.side) throw new Error('empty image');

      var canvas = document.createElement('canvas');
      canvas.width = canvas.height = SHOT_SIZE;
      var ctx = canvas.getContext('2d');
      // Browsers apply the EXIF rotation of a phone photo on decode, so the
      // crop below already works on the upright picture.
      ctx.drawImage(img, crop.sx, crop.sy, crop.side, crop.side, 0, 0, SHOT_SIZE, SHOT_SIZE);
      return canvas.toDataURL('image/jpeg', 0.92);
    });
  }

  /* ---------------- strip composition ---------------- */

  async function compose() {
    var seq = ++composeSeq;
    var isAi = state.view === 'ai' && state.aiPhotos && state.aiPhotos.length === 4;
    var source = isAi ? state.aiPhotos : state.photos;

    var items = [];
    for (var i = 0; i < 4; i += 1) {
      items.push(source[i] ? { src: source[i], filter: isAi ? 'none' : currentStyle().filter } : null);
    }

    var loaded = await Promise.all(items.map(function (item) {
      if (!item) return Promise.resolve(null);
      return loadImage(item.src).then(function (img) {
        return { img: img, filter: item.filter };
      }).catch(function () { return null; });
    }));

    if (seq !== composeSeq) return;
    drawStrip(loaded);
  }

  /* ---------------- per-set decoration ---------------- */

  // Every decoration is deterministic: the same set always draws the same
  // card, and nothing here needs an asset or a network request.
  var DECOR_SEED = 20261225;

  function decorRandom(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function hollyLeaf(ctx, x, y, len, angle, fill) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(len * 0.5, 0, len * 0.5, len * 0.27, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(len * 0.06, 0);
    ctx.lineTo(len * 0.94, 0);
    ctx.stroke();
    ctx.restore();
  }

  function hollySprig(ctx, x, y, size, mirror) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(mirror ? -1 : 1, 1);
    hollyLeaf(ctx, 0, 0, size, -0.6, '#1f6b3a');
    hollyLeaf(ctx, 0, 0, size, 0.12, '#247f47');
    hollyLeaf(ctx, 0, 0, size * 0.86, 0.78, '#1a5a32');
    var berries = [[0.62, 0.24], [0.8, 0.04], [0.56, -0.06]];
    for (var i = 0; i < berries.length; i += 1) {
      ctx.fillStyle = i === 1 ? '#d52330' : '#b41c26';
      ctx.beginPath();
      ctx.arc(berries[i][0] * size, berries[i][1] * size, size * 0.11, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Frost creeps in from the four edges of the block: each gradient starts
  // solid at its edge and fades out towards the middle.
  function frostEdges(ctx, geo, depth, alpha) {
    var solid = 'rgba(255,255,255,' + alpha + ')';
    var clear = 'rgba(255,255,255,0)';
    var strips = [
      { box: [geo.x, geo.y, geo.w, depth], from: [0, geo.y, 0, geo.y + depth] },
      { box: [geo.x, geo.y + geo.h - depth, geo.w, depth], from: [0, geo.y + geo.h, 0, geo.y + geo.h - depth] },
      { box: [geo.x, geo.y, depth, geo.h], from: [geo.x, 0, geo.x + depth, 0] },
      { box: [geo.x + geo.w - depth, geo.y, depth, geo.h], from: [geo.x + geo.w, 0, geo.x + geo.w - depth, 0] }
    ];
    ctx.save();
    for (var i = 0; i < strips.length; i += 1) {
      var s = strips[i];
      var g = ctx.createLinearGradient(s.from[0], s.from[1], s.from[2], s.from[3]);
      g.addColorStop(0, solid);
      g.addColorStop(1, clear);
      ctx.fillStyle = g;
      ctx.fillRect(s.box[0], s.box[1], s.box[2], s.box[3]);
    }
    ctx.restore();
  }

  function snowOverlay(ctx, geo, seed, count) {
    ctx.save();
    ctx.beginPath();
    roundRect(ctx, geo.x, geo.y, geo.w, geo.h, 5);
    ctx.clip();
    DESIGNS.speckles(ctx, geo.x, geo.y, geo.w, geo.h, seed, count, 0.8, 3.2, 0.22, 0.77);
    ctx.restore();
  }

  // A patterned band around the photo block: diagonal candy stripes, tartan
  // checks or gingham checks. The frames themselves are never covered.
  function bandRing(ctx, geo, opts) {
    var ox = geo.x - opts.width;
    var oy = geo.y - opts.width;
    var ow = geo.w + opts.width * 2;
    var oh = geo.h + opts.width * 2;
    ctx.save();
    ctx.beginPath();
    roundRect(ctx, ox, oy, ow, oh, opts.radius || 10);
    ctx.rect(geo.x, geo.y, geo.w, geo.h);
    ctx.clip('evenodd');
    ctx.fillStyle = opts.base;
    ctx.fillRect(ox, oy, ow, oh);
    ctx.globalAlpha = opts.alpha === undefined ? 0.55 : opts.alpha;
    ctx.fillStyle = opts.accent;
    var i;
    if (opts.diagonal) {
      for (i = -oh; i < ow + oh; i += opts.step * 2) {
        ctx.beginPath();
        ctx.moveTo(ox + i, oy);
        ctx.lineTo(ox + i + opts.step, oy);
        ctx.lineTo(ox + i + opts.step - oh, oy + oh);
        ctx.lineTo(ox + i - oh, oy + oh);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      for (i = ox; i < ox + ow; i += opts.step * 2) ctx.fillRect(i, oy, opts.step, oh);
      for (i = oy; i < oy + oh; i += opts.step * 2) ctx.fillRect(ox, i, ow, opts.step);
    }
    ctx.globalAlpha = 1;
    if (opts.edge) {
      ctx.strokeStyle = opts.edge;
      ctx.lineWidth = 2;
      roundRect(ctx, ox + opts.width * 0.4, oy + opts.width * 0.4, ow - opts.width * 0.8, oh - opts.width * 0.8, 8);
      ctx.stroke();
    }
    ctx.restore();
  }

  function knitBand(ctx, geo, y, direction) {
    // Both bands sit inside the photo block so the strip header above it keeps
    // its own clear space.
    var h = 18;
    var top = direction > 0 ? y : y - h;
    ctx.save();
    ctx.beginPath();
    ctx.rect(geo.x, top, geo.w, h);
    ctx.clip();
    ctx.fillStyle = 'rgba(176,31,46,.88)';
    ctx.fillRect(geo.x, top, geo.w, h);
    ctx.strokeStyle = 'rgba(248,242,231,.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    var mid = top + h * 0.58;
    ctx.moveTo(geo.x - 6, mid);
    for (var i = 0; i <= geo.w + 12; i += 14) {
      ctx.lineTo(geo.x + i, mid + ((i / 14) % 2 === 0 ? -5 : 5));
    }
    ctx.stroke();
    ctx.restore();
  }

  function goldBrackets(ctx, geo, len, color) {
    var corners = [
      [geo.x, geo.y, 1, 1],
      [geo.x + geo.w, geo.y, -1, 1],
      [geo.x, geo.y + geo.h, 1, -1],
      [geo.x + geo.w, geo.y + geo.h, -1, -1]
    ];
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'butt';
    for (var i = 0; i < corners.length; i += 1) {
      var c = corners[i];
      ctx.beginPath();
      ctx.moveTo(c[0] + c[2] * 5, c[1] + c[3] * len);
      ctx.lineTo(c[0] + c[2] * 5, c[1] + c[3] * 5);
      ctx.lineTo(c[0] + c[2] * len, c[1] + c[3] * 5);
      ctx.stroke();
    }
    ctx.restore();
  }

  function flare(ctx, x, y, radius) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, 'rgba(255,247,222,.42)');
    g.addColorStop(0.45, 'rgba(255,241,205,.16)');
    g.addColorStop(1, 'rgba(255,241,205,0)');
    ctx.save();
    ctx.fillStyle = g;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    ctx.restore();
  }

  // A wire sagging across the top of the block, with bulbs hanging from it.
  // The bulb height comes from the same quadratic the wire is drawn with.
  function stringLights(ctx, geo) {
    var bulbs = 7;
    var sag = 24;
    var wireY = geo.y - 14;
    var colors = ['#e3b25e', '#c0242f', '#3d7d99'];

    ctx.save();
    ctx.strokeStyle = 'rgba(26,58,42,.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(geo.x - 4, wireY);
    ctx.quadraticCurveTo(geo.x + geo.w / 2, wireY + sag, geo.x + geo.w + 4, wireY);
    ctx.stroke();

    for (var i = 0; i < bulbs; i += 1) {
      var t = (i + 0.5) / bulbs;
      var bx = geo.x + geo.w * t;
      var by = wireY + 2 * t * (1 - t) * sag + 8;

      var glow = ctx.createRadialGradient(bx, by, 0, bx, by, 16);
      glow.addColorStop(0, 'rgba(255,236,190,.55)');
      glow.addColorStop(1, 'rgba(255,236,190,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(bx - 16, by - 16, 32, 32);

      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.ellipse(bx, by, 3.6, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function icingBand(ctx, geo, y, direction, color, radius) {
    var r = radius || 9;
    ctx.save();
    ctx.fillStyle = color || 'rgba(255,253,248,.94)';
    for (var x = geo.x; x < geo.x + geo.w - 1; x += r * 2) {
      ctx.beginPath();
      ctx.arc(x + r, y, r, direction > 0 ? Math.PI : 0, direction > 0 ? Math.PI * 2 : Math.PI);
      ctx.fill();
    }
    ctx.strokeStyle = color || 'rgba(255,253,248,.94)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(geo.x, y);
    ctx.lineTo(geo.x + geo.w, y);
    ctx.stroke();
    ctx.restore();
  }

  /* ------- winter ornaments for the card designs ------- */

  function starShape(ctx, x, y, r, color, points) {
    var n = points || 5;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    for (var i = 0; i < n * 2; i += 1) {
      var rad = i % 2 === 0 ? r : r * 0.44;
      var a = (Math.PI / n) * i - Math.PI / 2;
      var px = x + Math.cos(a) * rad;
      var py = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function goldBow(ctx, x, y, size, base, deep) {
    var body = base || '#e3b25e';
    var dark = deep || '#c9963f';
    ctx.save();
    ctx.translate(x, y);

    // Two loose tails, then the loops, then the knot on top.
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-size * 0.1, size * 0.14);
    ctx.lineTo(-size * 0.5, size * 0.98);
    ctx.lineTo(-size * 0.12, size * 0.8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(size * 0.1, size * 0.14);
    ctx.lineTo(size * 0.5, size * 0.98);
    ctx.lineTo(size * 0.12, size * 0.8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = body;
    ctx.strokeStyle = 'rgba(90,62,18,.35)';
    ctx.lineWidth = Math.max(1, size * 0.02);
    ctx.beginPath();
    ctx.ellipse(-size * 0.36, 0, size * 0.38, size * 0.24, -0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(size * 0.36, 0, size * 0.38, size * 0.24, 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f0c979';
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.15, size * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function bauble(ctx, x, y, r, color, drop) {
    ctx.save();
    ctx.strokeStyle = 'rgba(227,178,94,.8)';
    ctx.lineWidth = Math.max(1, r * 0.13);
    ctx.beginPath();
    ctx.moveTo(x, y - r - drop);
    ctx.lineTo(x, y - r * 1.1);
    ctx.stroke();

    ctx.fillStyle = '#e3b25e';
    ctx.fillRect(x - r * 0.24, y - r * 1.3, r * 0.48, r * 0.3);

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 0.42;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.32, y - r * 0.34, r * 0.26, r * 0.38, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function pineTree(ctx, x, baseY, h, color) {
    ctx.save();
    ctx.fillStyle = color;
    for (var i = 0; i < 3; i += 1) {
      var w = h * (0.42 - i * 0.09);
      var top = baseY - h + i * h * 0.27;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x - w, top + h * 0.42);
      ctx.lineTo(x + w, top + h * 0.42);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(90,55,26,.85)';
    ctx.fillRect(x - h * 0.05, baseY - h * 0.1, h * 0.1, h * 0.1);
    ctx.restore();
  }

  function snowmanIcon(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#fdfbf6';
    ctx.strokeStyle = 'rgba(82,70,58,.22)';
    ctx.lineWidth = Math.max(1, s * 0.02);
    var balls = [[s * 0.42, s * 0.44], [0, s * 0.33], [-s * 0.42, s * 0.26]];
    for (var i = 0; i < balls.length; i += 1) {
      ctx.beginPath();
      ctx.arc(0, balls[i][0], balls[i][1], 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#b8402f';
    ctx.fillRect(-s * 0.24, -s * 0.85, s * 0.48, s * 0.1);
    ctx.fillRect(-s * 0.16, -s * 1.06, s * 0.32, s * 0.22);
    ctx.fillStyle = '#2f6b45';
    ctx.fillRect(-s * 0.2, -s * 0.5, s * 0.4, s * 0.08);
    ctx.fillStyle = '#3a2b22';
    ctx.beginPath();
    ctx.arc(-s * 0.09, -s * 0.6, s * 0.035, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.09, -s * 0.6, s * 0.035, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d1622b';
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.52);
    ctx.lineTo(s * 0.26, -s * 0.46);
    ctx.lineTo(0, -s * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function penguinIcon(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#1d232b';
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.42, s * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fdf7ef';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.06, s * 0.3, s * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d232b';
    ctx.beginPath();
    ctx.arc(-s * 0.1, -s * 0.33, s * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.1, -s * 0.33, s * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d1622b';
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.36);
    ctx.lineTo(s * 0.18, -s * 0.3);
    ctx.lineTo(0, -s * 0.24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c0242f';
    ctx.beginPath();
    ctx.moveTo(-s * 0.2, -s * 0.5);
    ctx.lineTo(s * 0.2, -s * 0.5);
    ctx.lineTo(s * 0.05, -s * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fdf7ef';
    ctx.beginPath();
    ctx.arc(s * 0.06, -s * 0.78, s * 0.07, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function reindeerIcon(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#8a5a2b';
    ctx.lineWidth = Math.max(1.4, s * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-s * 0.16, -s * 0.44);
    ctx.lineTo(-s * 0.26, -s * 0.78);
    ctx.lineTo(-s * 0.42, -s * 0.88);
    ctx.moveTo(-s * 0.24, -s * 0.66);
    ctx.lineTo(-s * 0.4, -s * 0.7);
    ctx.moveTo(s * 0.16, -s * 0.44);
    ctx.lineTo(s * 0.26, -s * 0.78);
    ctx.lineTo(s * 0.42, -s * 0.88);
    ctx.moveTo(s * 0.24, -s * 0.66);
    ctx.lineTo(s * 0.4, -s * 0.7);
    ctx.stroke();
    ctx.fillStyle = '#a9743f';
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.38, s * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a5a2b';
    ctx.beginPath();
    ctx.ellipse(-s * 0.36, -s * 0.2, s * 0.14, s * 0.08, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(s * 0.36, -s * 0.2, s * 0.14, s * 0.08, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f6e6cf';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.24, s * 0.22, s * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a2b22';
    ctx.beginPath();
    ctx.arc(-s * 0.14, -s * 0.1, s * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.14, -s * 0.1, s * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c0242f';
    ctx.beginPath();
    ctx.arc(0, s * 0.24, s * 0.075, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Navy night: stars, a moon with a soft halo, and two snowy pines.
  function nightSky(ctx, geo) {
    ctx.save();
    ctx.beginPath();
    roundRect(ctx, geo.x - 10, geo.y - 10, geo.w + 20, geo.h + 20, 10);
    ctx.clip();
    var rnd = decorRandom(424242);
    for (var i = 0; i < 70; i += 1) {
      ctx.globalAlpha = 0.2 + rnd() * 0.7;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(geo.x - 10 + rnd() * (geo.w + 20), geo.y - 10 + rnd() * (geo.h + 20), 0.7 + rnd() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    var mx = geo.x + geo.w - 74;
    var my = geo.y + 62;
    var glow = ctx.createRadialGradient(mx, my, 6, mx, my, 66);
    glow.addColorStop(0, 'rgba(238,244,251,.5)');
    glow.addColorStop(1, 'rgba(238,244,251,0)');
    ctx.save();
    ctx.fillStyle = glow;
    ctx.fillRect(mx - 66, my - 66, 132, 132);
    ctx.fillStyle = '#f3f6fb';
    ctx.beginPath();
    ctx.arc(mx, my, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(16,41,79,.92)';
    ctx.beginPath();
    ctx.arc(mx + 11, my - 8, 23, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    pineTree(ctx, geo.x + 52, geo.y + geo.h - 6, 92, 'rgba(7,26,44,.85)');
    pineTree(ctx, geo.x + 106, geo.y + geo.h - 6, 68, 'rgba(10,32,54,.85)');
    snowOverlay(ctx, geo, 991, 70);
  }

  function warmRays(ctx, geo) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(geo.x, geo.y + geo.h * 0.72, geo.w, geo.h * 0.28);
    ctx.clip();
    ctx.translate(geo.x + geo.w / 2, geo.y + geo.h + 40);
    ctx.fillStyle = 'rgba(192,90,30,.16)';
    for (var i = 0; i < 18; i += 2) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, geo.h, (i / 18) * Math.PI - Math.PI, ((i + 1) / 18) * Math.PI - Math.PI);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = 'rgba(192,90,30,.5)';
    ctx.lineWidth = 2;
    roundRect(ctx, geo.x - 4, geo.y - 4, geo.w + 8, geo.h + 8, 6);
    ctx.stroke();
    ctx.restore();
  }

  /* ---------------- reference strip ornaments ---------------- */

  function snowflake(ctx, x, y, r, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.2, r * 0.16);
    ctx.lineCap = 'round';
    for (var i = 0; i < 3; i += 1) {
      var a = (Math.PI / 3) * i + 0.25;
      var dx = Math.cos(a) * r;
      var dy = Math.sin(a) * r;
      ctx.beginPath();
      ctx.moveTo(x - dx, y - dy);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.5, y + dy * 0.5);
      ctx.lineTo(x + dx * 0.5 + Math.cos(a + 0.9) * r * 0.34, y + dy * 0.5 + Math.sin(a + 0.9) * r * 0.34);
      ctx.moveTo(x + dx * 0.5, y + dy * 0.5);
      ctx.lineTo(x + dx * 0.5 + Math.cos(a - 0.9) * r * 0.34, y + dy * 0.5 + Math.sin(a - 0.9) * r * 0.34);
      ctx.stroke();
    }
    ctx.restore();
  }

  function santaHat(ctx, x, y, s, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle || 0);
    ctx.fillStyle = '#e0222c';
    ctx.beginPath();
    ctx.moveTo(-s * 0.46, s * 0.16);
    ctx.quadraticCurveTo(-s * 0.12, -s * 0.82, s * 0.5, -s * 0.52);
    ctx.quadraticCurveTo(s * 0.6, -s * 0.34, s * 0.46, s * 0.16);
    ctx.closePath();
    ctx.fill();
    // Outlined, so the hat still reads on a red card.
    ctx.strokeStyle = 'rgba(96,10,16,.42)';
    ctx.lineWidth = Math.max(1.5, s * 0.04);
    ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,.1)';
    ctx.beginPath();
    ctx.ellipse(s * 0.2, s * 0.02, s * 0.26, s * 0.14, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff7ef';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.19, s * 0.53, s * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.52, -s * 0.56, s * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function santaHead(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#fffaf2';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.2, s * 0.46, s * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7c9a8';
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.04, s * 0.3, s * 0.27, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a2b22';
    ctx.beginPath();
    ctx.arc(-s * 0.1, -s * 0.09, s * 0.032, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.1, -s * 0.09, s * 0.032, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8a07f';
    ctx.beginPath();
    ctx.arc(0, s * 0.02, s * 0.055, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffaf2';
    ctx.beginPath();
    ctx.ellipse(-s * 0.09, s * 0.11, s * 0.11, s * 0.045, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(s * 0.09, s * 0.11, s * 0.11, s * 0.045, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c1121f';
    ctx.beginPath();
    ctx.ellipse(0, s * 0.32, s * 0.3, s * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    santaHat(ctx, 0, -s * 0.34, s * 0.86, -0.1);
    ctx.restore();
  }

  function giftBox(ctx, x, y, s, box, ribbon) {
    ctx.save();
    ctx.fillStyle = box || '#c0242f';
    ctx.fillRect(x - s * 0.4, y - s * 0.36, s * 0.8, s * 0.62);
    ctx.fillStyle = ribbon || '#f6d98a';
    ctx.fillRect(x - s * 0.07, y - s * 0.36, s * 0.14, s * 0.62);
    ctx.fillRect(x - s * 0.4, y - s * 0.16, s * 0.8, s * 0.11);
    ctx.beginPath();
    ctx.arc(x - s * 0.13, y - s * 0.42, s * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + s * 0.13, y - s * 0.42, s * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // A snow bank tucked under the bottom frame, like the reference cards. It
  // stops at the frame edge so it never runs into the rails or the footer.
  function snowDrift(ctx, geo, height, color) {
    var baseY = geo.y + geo.h;
    var left = geo.x - 4;
    var right = geo.x + geo.w + 4;
    var steps = 4;
    var step = (right - left) / steps;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(left, baseY + 6);
    ctx.lineTo(left, baseY - height * 0.34);
    for (var i = 0; i < steps; i += 1) {
      var x0 = left + step * i;
      ctx.quadraticCurveTo(x0 + step * 0.5, baseY - height * (i % 2 === 0 ? 1 : 0.6), x0 + step, baseY - height * 0.36);
    }
    ctx.lineTo(right, baseY + 6);
    ctx.closePath();
    ctx.fillStyle = color || '#fdfbf6';
    ctx.fill();
    ctx.restore();
  }

  function pineGarland(ctx, geo, side) {
    var x = side < 0 ? geo.x - 9 : geo.x + geo.w + 9;
    var dir = side < 0 ? 1 : -1;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1f5b37';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, geo.y - 10);
    for (var y = geo.y + 34; y < geo.y + geo.h + 10; y += 34) {
      ctx.quadraticCurveTo(x + dir * 9, y - 17, x, y);
    }
    ctx.stroke();
    for (var ny = geo.y + 4; ny < geo.y + geo.h; ny += 14) {
      for (var k = 0; k < 3; k += 1) {
        ctx.strokeStyle = k === 1 ? 'rgba(44,122,75,.95)' : 'rgba(24,72,45,.95)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(x, ny + k * 2);
        ctx.lineTo(x + dir * (8 + k * 5), ny - 7 + k * 5);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#c0242f';
    for (var by = geo.y + 30; by < geo.y + geo.h; by += 68) {
      ctx.beginPath();
      ctx.arc(x, by, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function woodSign(ctx, x, y, w, h, angle, label) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle || 0);
    ctx.fillStyle = '#bd7f45';
    roundRect(ctx, -w / 2, -h / 2, w, h, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,50,20,.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,240,214,.55)';
    ctx.fillRect(-w / 2 + 6, -h / 2 + 5, w - 12, 3);
    ctx.fillStyle = '#7d1f24';
    ctx.font = 'italic 600 ' + Math.round(h * 0.36) + 'px Fraunces, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label || 'Merry Christmas!', 0, 2);
    ctx.restore();
  }

  function bells(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    [-1, 1].forEach(function (dir) {
      ctx.fillStyle = '#e3b25e';
      ctx.beginPath();
      ctx.moveTo(dir * s * 0.04, -s * 0.2);
      ctx.quadraticCurveTo(dir * s * 0.5, -s * 0.04, dir * s * 0.42, s * 0.4);
      ctx.quadraticCurveTo(dir * s * 0.2, s * 0.54, dir * s * 0.02, s * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#c99042';
      ctx.beginPath();
      ctx.arc(dir * s * 0.21, s * 0.46, s * 0.08, 0, Math.PI * 2);
      ctx.fill();
    });
    goldBow(ctx, 0, -s * 0.34, s * 0.6, '#c0242f', '#931c25');
    ctx.restore();
  }

  function candyCaneIcon(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#fff7ef';
    ctx.lineWidth = Math.max(3, s * 0.17);
    ctx.beginPath();
    ctx.moveTo(0, s * 0.55);
    ctx.lineTo(0, -s * 0.06);
    ctx.quadraticCurveTo(0, -s * 0.5, s * 0.3, -s * 0.44);
    ctx.stroke();
    ctx.strokeStyle = '#c0242f';
    ctx.lineWidth = Math.max(1.6, s * 0.07);
    for (var i = 0; i < 5; i += 1) {
      var vy = s * 0.5 - i * s * 0.19;
      ctx.beginPath();
      ctx.moveTo(-s * 0.08, vy);
      ctx.lineTo(s * 0.08, vy - s * 0.07);
      ctx.stroke();
    }
    ctx.restore();
  }

  function gingerbreadMan(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#b9752f';
    ctx.beginPath();
    ctx.arc(0, -s * 0.5, s * 0.26, 0, Math.PI * 2);
    ctx.fill();
    roundRect(ctx, -s * 0.25, -s * 0.28, s * 0.5, s * 0.56, s * 0.14);
    ctx.fill();
    roundRect(ctx, -s * 0.6, -s * 0.24, s * 0.34, s * 0.15, s * 0.07);
    ctx.fill();
    roundRect(ctx, s * 0.26, -s * 0.24, s * 0.34, s * 0.15, s * 0.07);
    ctx.fill();
    roundRect(ctx, -s * 0.2, s * 0.22, s * 0.17, s * 0.38, s * 0.08);
    ctx.fill();
    roundRect(ctx, s * 0.03, s * 0.22, s * 0.17, s * 0.38, s * 0.08);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,246,230,.9)';
    ctx.lineWidth = Math.max(1.4, s * 0.032);
    ctx.beginPath();
    ctx.arc(0, -s * 0.5, s * 0.19, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#5a3216';
    [-0.09, 0.09].forEach(function (dx) {
      ctx.beginPath();
      ctx.arc(s * dx, -s * 0.55, s * 0.03, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(0, -s * 0.13, s * 0.035, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, s * 0.04, s * 0.035, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function gingerbreadHouse(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#b9752f';
    ctx.fillRect(-s * 0.34, -s * 0.08, s * 0.68, s * 0.52);
    ctx.fillStyle = '#8e5724';
    ctx.beginPath();
    ctx.moveTo(-s * 0.46, -s * 0.04);
    ctx.lineTo(0, -s * 0.52);
    ctx.lineTo(s * 0.46, -s * 0.04);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fff6e6';
    ctx.lineWidth = Math.max(2, s * 0.05);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-s * 0.43, -s * 0.02);
    ctx.lineTo(0, -s * 0.47);
    ctx.lineTo(s * 0.43, -s * 0.02);
    ctx.stroke();
    ctx.fillStyle = '#6b3a16';
    roundRect(ctx, -s * 0.09, s * 0.14, s * 0.18, s * 0.3, s * 0.04);
    ctx.fill();
    ctx.fillStyle = '#f6d98a';
    ctx.fillRect(s * 0.1, s * 0.06, s * 0.14, s * 0.13);
    ctx.fillStyle = '#c0242f';
    [-1, 1].forEach(function (dir) {
      ctx.beginPath();
      ctx.arc(dir * s * 0.4, -s * 0.02, s * 0.06, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawDecor(ctx, decor, geo) {
    switch (decor) {
      case 'velvet':
        ctx.save();
        ctx.strokeStyle = 'rgba(164,28,40,.5)';
        ctx.lineWidth = 7;
        roundRect(ctx, geo.x - 8, geo.y - 8, geo.w + 16, geo.h + 16, 10);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,253,248,.72)';
        ctx.lineWidth = 2;
        roundRect(ctx, geo.x - 2.5, geo.y - 2.5, geo.w + 5, geo.h + 5, 5);
        ctx.stroke();
        ctx.restore();
        hollySprig(ctx, geo.x + 24, geo.y + 24, 44, false);
        hollySprig(ctx, geo.x + geo.w - 24, geo.y + 24, 44, true);
        hollySprig(ctx, geo.x + 24, geo.y + geo.h - 24, 44, false);
        hollySprig(ctx, geo.x + geo.w - 24, geo.y + geo.h - 24, 44, true);
        break;
      case 'frost':
        frostEdges(ctx, geo, 56, 0.6);
        snowOverlay(ctx, geo, DECOR_SEED, 90);
        break;
      case 'candy':
        bandRing(ctx, geo, { width: 12, radius: 8, base: '#cc1f33', accent: '#fbf6ec', step: 15, alpha: 1, diagonal: true });
        break;
      case 'knit':
        knitBand(ctx, geo, geo.y, 1);
        knitBand(ctx, geo, geo.y + geo.h, -1);
        break;
      case 'gold':
        goldBrackets(ctx, geo, 92, 'rgba(227,178,94,.95)');
        flare(ctx, geo.x + geo.w * 0.82, geo.y + geo.h * 0.1, 190);
        break;
      case 'lights':
        stringLights(ctx, geo);
        break;
      case 'icing':
        icingBand(ctx, geo, geo.y, 1);
        icingBand(ctx, geo, geo.y + geo.h, -1);
        break;
      case 'sunburst':
        warmRays(ctx, geo);
        break;
      case 'bow':
        goldBrackets(ctx, geo, 110, 'rgba(227,178,94,.9)');
        goldBow(ctx, geo.x + 52, geo.y + 46, 62);
        bauble(ctx, geo.x + 54, geo.y + 74, 22, '#c0242f', 40);
        bauble(ctx, geo.x + geo.w - 54, geo.y + 74, 22, '#2f6b45', 40);
        bauble(ctx, geo.x + 136, geo.y + 56, 14, '#e3b25e', 30);
        bauble(ctx, geo.x + geo.w - 136, geo.y + 56, 14, '#c0242f', 30);
        starShape(ctx, geo.x + 40, geo.y + geo.h - 34, 13, 'rgba(227,178,94,.8)', 5);
        break;
      case 'night':
        nightSky(ctx, geo);
        break;
      case 'plaid':
        bandRing(ctx, geo, { width: 14, base: '#1c4130', accent: '#b0242f', step: 16, alpha: 0.55, edge: 'rgba(255,255,255,.32)' });
        pineTree(ctx, geo.x + 56, geo.y + geo.h - 4, 96, '#1c4130');
        starShape(ctx, geo.x + geo.w - 44, geo.y + 34, 18, '#e3b25e', 5);
        break;
      case 'gingham':
        bandRing(ctx, geo, { width: 16, base: '#fdf6f1', accent: '#c0242f', step: 18, alpha: 0.6, edge: 'rgba(255,255,255,.32)' });
        goldBow(ctx, geo.x + geo.w - 56, geo.y + 42, 54, '#c0242f', '#931c25');
        break;
      case 'snowman':
        icingBand(ctx, geo, geo.y, 1, 'rgba(255,253,248,.95)', 11);
        icingBand(ctx, geo, geo.y + geo.h, -1, 'rgba(255,253,248,.95)', 11);
        ctx.save();
        ctx.strokeStyle = 'rgba(184,64,47,.45)';
        ctx.lineWidth = 3;
        roundRect(ctx, geo.x - 6, geo.y - 6, geo.w + 12, geo.h + 12, 9);
        ctx.stroke();
        ctx.restore();
        snowmanIcon(ctx, geo.x + 58, geo.y + geo.h - 66, 78);
        break;
      case 'penguin':
        icingBand(ctx, geo, geo.y, 1, 'rgba(255,248,244,.96)', 10);
        icingBand(ctx, geo, geo.y + geo.h, -1, 'rgba(255,248,244,.96)', 10);
        penguinIcon(ctx, geo.x + 56, geo.y + geo.h - 56, 84);
        starShape(ctx, geo.x + geo.w - 34, geo.y + 28, 13, '#ffffff', 4);
        break;
      case 'baubles':
        goldBrackets(ctx, geo, 120, 'rgba(227,178,94,.95)');
        bauble(ctx, geo.x + 58, geo.y + 70, 24, '#c0242f', 36);
        bauble(ctx, geo.x + 134, geo.y + 58, 16, '#2f6b45', 28);
        bauble(ctx, geo.x + geo.w - 58, geo.y + 70, 24, '#e3b25e', 36);
        bauble(ctx, geo.x + geo.w - 134, geo.y + 58, 16, '#c0242f', 28);
        starShape(ctx, geo.x + geo.w - 40, geo.y + geo.h - 34, 16, 'rgba(227,178,94,.85)', 5);
        starShape(ctx, geo.x + 40, geo.y + geo.h - 30, 12, 'rgba(227,178,94,.7)', 5);
        break;
      case 'santacard':
        snowflake(ctx, geo.x + geo.w - 56, geo.y + 34, 18, 'rgba(255,255,255,.9)');
        snowflake(ctx, geo.x + 40, geo.y + geo.h * 0.36, 13, 'rgba(255,255,255,.62)');
        snowflake(ctx, geo.x + geo.w - 40, geo.y + geo.h * 0.62, 15, 'rgba(255,255,255,.6)');
        santaHat(ctx, geo.x + 76, geo.y + 30, 112, -0.16);
        snowDrift(ctx, geo, 50, '#fdfbf6');
        santaHead(ctx, geo.x + 82, geo.y + geo.h - 78, 112);
        giftBox(ctx, geo.x + geo.w - 66, geo.y + geo.h - 46, 70, '#1f6b3a', '#e3b25e');
        giftBox(ctx, geo.x + geo.w - 130, geo.y + geo.h - 34, 48, '#c0242f', '#fdfbf6');
        break;
      case 'goldgreen':
        goldBow(ctx, geo.x + geo.w / 2, geo.y - 16, 96);
        goldBrackets(ctx, geo, 112, 'rgba(227,178,94,.95)');
        bauble(ctx, geo.x + 44, geo.y + 86, 26, '#e3b25e', 44);
        bauble(ctx, geo.x + geo.w - 44, geo.y + 86, 26, '#c0242f', 44);
        starShape(ctx, geo.x + geo.w - 44, geo.y + geo.h - 100, 16, 'rgba(227,178,94,.9)', 5);
        pineTree(ctx, geo.x + 64, geo.y + geo.h + 8, 104, '#0a2a1a');
        giftBox(ctx, geo.x + geo.w - 72, geo.y + geo.h - 28, 66, '#c0242f', '#e3b25e');
        giftBox(ctx, geo.x + geo.w - 136, geo.y + geo.h - 18, 46, '#1f6b3a', '#e3b25e');
        break;
      case 'candysign':
        bandRing(ctx, geo, { width: 17, radius: 8, base: '#fbf5e9', accent: '#d42b31', step: 15, alpha: 1, diagonal: true });
        woodSign(ctx, geo.x + geo.w - 104, geo.y + 12, 176, 52, -0.04, 'Merry Christmas!');
        reindeerIcon(ctx, geo.x + 74, geo.y + geo.h - 64, 100);
        candyCaneIcon(ctx, geo.x + geo.w - 38, geo.y + geo.h - 44, 76);
        giftBox(ctx, geo.x + geo.w - 102, geo.y + geo.h - 30, 52, '#1f6b3a', '#fdfbf6');
        break;
      case 'snowmanblue':
        snowflake(ctx, geo.x + 42, geo.y + 42, 15, 'rgba(255,255,255,.85)');
        snowflake(ctx, geo.x + geo.w - 44, geo.y + 96, 12, 'rgba(255,255,255,.65)');
        snowmanIcon(ctx, geo.x + 84, geo.y + 8, 112);
        snowDrift(ctx, geo, 44, '#f4f8ff');
        pineTree(ctx, geo.x + geo.w - 58, geo.y + geo.h, 84, '#0f2a55');
        giftBox(ctx, geo.x + geo.w - 116, geo.y + geo.h - 32, 56, '#c0242f', '#fdfbf6');
        break;
      case 'garland':
        pineGarland(ctx, geo, -1);
        pineGarland(ctx, geo, 1);
        bauble(ctx, geo.x + 40, geo.y + 46, 21, '#c0242f', 28);
        bauble(ctx, geo.x + geo.w - 40, geo.y + 46, 21, '#e3b25e', 28);
        goldBrackets(ctx, geo, 100, 'rgba(216,169,74,.9)');
        hollySprig(ctx, geo.x + 32, geo.y + geo.h - 22, 42, false);
        bells(ctx, geo.x + geo.w - 68, geo.y + geo.h - 46, 92);
        break;
      case 'tartanlights':
        stringLights(ctx, geo);
        hollySprig(ctx, geo.x + 26, geo.y + 28, 50, false);
        starShape(ctx, geo.x + geo.w - 42, geo.y + 30, 16, '#e3b25e', 5);
        snowDrift(ctx, geo, 28, 'rgba(253,251,246,.94)');
        pineTree(ctx, geo.x + 58, geo.y + geo.h + 4, 98, '#123a26');
        giftBox(ctx, geo.x + geo.w - 66, geo.y + geo.h - 28, 62, '#c0242f', '#e3b25e');
        break;
      case 'hatpine':
        pineGarland(ctx, geo, -1);
        pineGarland(ctx, geo, 1);
        santaHat(ctx, geo.x + 68, geo.y + 24, 100, -0.2);
        goldBrackets(ctx, geo, 92, 'rgba(192,36,47,.9)');
        woodSign(ctx, geo.x + 100, geo.y + geo.h - 28, 176, 48, 0.02, 'Merry Christmas!');
        giftBox(ctx, geo.x + geo.w - 58, geo.y + geo.h - 26, 54, '#c0242f', '#fdfbf6');
        break;
      case 'penguinnavy':
        snowflake(ctx, geo.x + geo.w - 50, geo.y + 44, 13, 'rgba(255,255,255,.75)');
        penguinIcon(ctx, geo.x + 76, geo.y + 6, 108);
        snowDrift(ctx, geo, 42, '#eef4ff');
        giftBox(ctx, geo.x + geo.w - 70, geo.y + geo.h - 28, 58, '#c0242f', '#fdfbf6');
        giftBox(ctx, geo.x + geo.w - 130, geo.y + geo.h - 20, 44, '#1f6b3a', '#e3b25e');
        break;
      case 'blackgold':
        goldBrackets(ctx, geo, 120, 'rgba(227,178,94,.95)');
        bauble(ctx, geo.x + 46, geo.y + 84, 26, '#e3b25e', 42);
        bauble(ctx, geo.x + 122, geo.y + 60, 17, '#c0242f', 30);
        bauble(ctx, geo.x + geo.w - 46, geo.y + 84, 26, '#e3b25e', 42);
        bauble(ctx, geo.x + geo.w - 122, geo.y + 60, 17, '#1f6b3a', 30);
        starShape(ctx, geo.x + 40, geo.y + geo.h - 46, 16, 'rgba(227,178,94,.9)', 5);
        starShape(ctx, geo.x + geo.w - 44, geo.y + geo.h - 84, 20, 'rgba(227,178,94,.85)', 5);
        giftBox(ctx, geo.x + geo.w - 86, geo.y + geo.h - 26, 62, '#5a4526', '#f0c273');
        break;
      case 'gingerbreadlane':
        goldBrackets(ctx, geo, 92, 'rgba(255,247,232,.82)');
        gingerbreadMan(ctx, geo.x + geo.w - 70, geo.y + 86, 112);
        gingerbreadHouse(ctx, geo.x + geo.w - 70, geo.y + geo.h - 22, 118);
        candyCaneIcon(ctx, geo.x + 34, geo.y + geo.h - 38, 72);
        break;
      case 'reindeer':
        ctx.save();
        ctx.strokeStyle = 'rgba(161,29,38,.5)';
        ctx.lineWidth = 6;
        roundRect(ctx, geo.x - 7, geo.y - 7, geo.w + 14, geo.h + 14, 9);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,253,248,.78)';
        ctx.lineWidth = 2;
        roundRect(ctx, geo.x - 2, geo.y - 2, geo.w + 4, geo.h + 4, 5);
        ctx.stroke();
        ctx.restore();
        snowOverlay(ctx, geo, DECOR_SEED, 40);
        reindeerIcon(ctx, geo.x + 62, geo.y + geo.h - 62, 86);
        break;
      default:
        break;
    }
  }

  /* ---------------- frames ---------------- */

  // One frame, in whatever shape the layout asked for. A polaroid gets its
  // white lip, a tilted layout gets a white print edge and a rotation, and a
  // plain frame keeps the thin border the original strips had.
  function drawFrame(ctx, item, m, index, paper) {
    var t = m.t;
    var cell = m.cells[index];
    var pw = m.pw;
    var ph = m.ph;
    var lip = m.lip;
    var trim = t.trim || 0;
    var angle = t.tilt ? (index % 2 === 0 ? -t.tilt : t.tilt) : 0;
    var cx = cell.x + pw / 2;
    var cy = cell.y + (ph + lip) / 2;

    ctx.save();
    if (angle) {
      ctx.translate(cx, cy);
      ctx.rotate((angle * Math.PI) / 180);
      ctx.translate(-cx, -cy);
    }

    if (lip || trim) {
      var cardX = cell.x - trim;
      var cardY = cell.y - trim;
      var cardW = pw + trim * 2;
      var cardH = ph + lip + trim * 2;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,.3)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = '#fffdf8';
      roundRect(ctx, cardX, cardY, cardW, cardH, 3);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(23,19,16,.1)';
      ctx.lineWidth = 1;
      roundRect(ctx, cardX + 0.5, cardY + 0.5, cardW - 1, cardH - 1, 3);
      ctx.stroke();
    }

    if (item && item.img) {
      ctx.save();
      roundRect(ctx, cell.x, cell.y, pw, ph, lip ? 1 : 4);
      ctx.clip();
      ctx.filter = item.filter || 'none';
      drawCover(ctx, item.img, cell.x, cell.y, pw, ph);
      ctx.filter = 'none';
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = 0.06;
      ctx.fillStyle = grainPattern(ctx);
      ctx.fillRect(cell.x, cell.y, pw, ph);
      ctx.restore();

      ctx.strokeStyle = lip ? 'rgba(23,19,16,.18)' : (paper.frame || tint(paper.ink, 0.32));
      ctx.lineWidth = paper.frame ? 3 : 1;
      roundRect(ctx, cell.x + 0.5, cell.y + 0.5, pw - 1, ph - 1, lip ? 1 : 4);
      ctx.stroke();
    } else {
      ctx.save();
      roundRect(ctx, cell.x, cell.y, pw, ph, 4);
      // A thumbnail has to read at 70 px wide, so it shows the empty frame as
      // white paper with a heavier trim instead of the faint in-card tone.
      ctx.fillStyle = m.preview ? 'rgba(255,253,248,.94)' : tint(paper.ink, 0.045);
      ctx.fill();
      if (!paper.frame && !m.preview) ctx.setLineDash([9, 9]);
      ctx.strokeStyle = paper.frame || tint(paper.ink, m.preview ? 0.55 : 0.2);
      ctx.lineWidth = (paper.frame ? 3 : 1.5) * (m.preview ? 3.4 : 1);
      ctx.stroke();
      ctx.restore();

      if (!m.preview) {
        ctx.fillStyle = tint(paper.ink, 0.34);
        ctx.font = 'italic 500 ' + Math.round(Math.min(22, pw * 0.085)) + 'px Fraunces, Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Frame ' + (index + 1), cell.x + pw / 2, cell.y + ph / 2 + 8);
      }
    }

    if (lip) {
      // The polaroid lip: a rule and a small frame number, like a real print.
      ctx.strokeStyle = 'rgba(23,19,16,.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cell.x + 10, cell.y + ph + lip * 0.66);
      ctx.lineTo(cell.x + pw - 10, cell.y + ph + lip * 0.66);
      ctx.stroke();
      ctx.fillStyle = 'rgba(23,19,16,.38)';
      ctx.font = '600 ' + Math.round(lip * 0.26) + 'px ui-monospace, Menlo, monospace';
      letterSpacing(ctx, '2px');
      ctx.textAlign = 'center';
      ctx.fillText('NO. ' + (index + 1), cell.x + pw / 2, cell.y + ph + lip * 0.66 - 7);
      letterSpacing(ctx, '0px');
    }

    ctx.restore();
  }

  // Paints a whole strip into any 2d context at the layout's own pixel
  // geometry. drawStrip uses it for the big preview, and the set chooser uses
  // it to show every design as the four-up strip it actually produces.
  function paintStrip(ctx, m, paper, style, items, caption) {
    var t = m.t;
    var W = m.W;
    var H = m.H;
    var RAIL = t.rail;
    var PAD = t.pad;

    ctx.fillStyle = paper.mat;
    ctx.fillRect(0, 0, W, H);
    drawBackdrop(ctx, paper, W, H);

    // Sprocket rails run down the sides of a tall strip and along the top and
    // bottom once the frames run across.
    var vertical = t.rows > 1;
    ctx.strokeStyle = tint(paper.ink, 0.16);
    ctx.lineWidth = 1;
    if (vertical) {
      ctx.strokeRect(RAIL + 7.5, 7.5, W - (RAIL + 8) * 2, H - 15);
    } else {
      ctx.strokeRect(7.5, RAIL + 7.5, W - 15, H - (RAIL + 8) * 2);
    }

    ctx.fillStyle = paper.rail;
    if (vertical) {
      ctx.fillRect(0, 0, RAIL, H);
      ctx.fillRect(W - RAIL, 0, RAIL, H);
    } else {
      ctx.fillRect(0, 0, W, RAIL);
      ctx.fillRect(0, H - RAIL, W, RAIL);
    }

    ctx.fillStyle = 'rgba(248,242,231,.3)';
    var i;
    if (vertical) {
      for (var ry = 26; ry < H - 20; ry += 30) {
        ctx.beginPath();
        ctx.arc(RAIL / 2, ry, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(W - RAIL / 2, ry, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      for (var rx = 26; rx < W - 20; rx += 30) {
        ctx.beginPath();
        ctx.arc(rx, RAIL / 2, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(rx, H - RAIL / 2, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    if (paper.header !== false) {
      ctx.fillStyle = paper.ink;
      ctx.font = 'italic 500 28px Fraunces, Georgia, serif';
      ctx.fillText('Merry Christmas', W / 2, Math.round(t.head * 0.6));

      ctx.fillStyle = tint(paper.ink, 0.52);
      ctx.font = '600 8px ui-monospace, Menlo, monospace';
      letterSpacing(ctx, '3px');
      ctx.fillText('Z E N I T R A X   ·   P H O T O B O O T H', W / 2, Math.round(t.head * 0.82));
      letterSpacing(ctx, '0px');
    }

    for (i = 0; i < 4; i += 1) {
      drawFrame(ctx, items[i], m, i, paper);
    }

    drawDecor(ctx, paper.decor, m.block);

    var fy = H - t.foot + 26;
    ctx.strokeStyle = tint(paper.ink, 0.18);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(RAIL + PAD, fy);
    ctx.lineTo(W - RAIL - PAD, fy);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = paper.ink;
    ctx.font = paper.title
      ? 'italic 600 26px Fraunces, Georgia, serif'
      : 'italic 500 19px Fraunces, Georgia, serif';
    var label = paper.title || style.name;
    var nameW = ctx.measureText(label).width;
    ctx.fillText(label, RAIL + PAD, fy + 40);

    ctx.textAlign = 'right';
    ctx.fillStyle = style.accent;
    ctx.font = '600 9px ui-monospace, Menlo, monospace';
    letterSpacing(ctx, '2.5px');
    var dateW = ctx.measureText(TODAY).width;
    ctx.fillText(TODAY, W - RAIL - PAD, fy + 38);
    letterSpacing(ctx, '0px');

    // The caption sits between the set name and the date, centred, and is
    // clipped to the room those two leave rather than being allowed to overlap.
    drawCaption(ctx, {
      text: caption || '',
      left: RAIL + PAD + nameW + 20,
      right: W - RAIL - PAD - dateW - 20,
      y: fy + 40,
      font: 'italic 500 17px Fraunces, Georgia, serif',
      color: paper.ink
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = tint(paper.ink, 0.38);
    ctx.font = '500 7px ui-monospace, Menlo, monospace';
    letterSpacing(ctx, '3px');
    ctx.fillText('Z E N I T R A X   ·   4   F R A M E S', W / 2, fy + 66);
    letterSpacing(ctx, '0px');
  }

  function drawStrip(items) {
    var canvas = els.strip;
    var m = metrics();
    canvas.width = m.W;
    canvas.height = m.H;
    paintStrip(canvas.getContext('2d'), m, look(), currentStyle(), items, state.caption);
  }

  /* ---------------- ui state ---------------- */

  function updateUi() {
    var n = state.photos.length;
    var isAi = state.view === 'ai' && state.aiPhotos && state.aiPhotos.length === 4;

    Array.prototype.forEach.call(els.dots.children, function (dot, index) {
      dot.classList.toggle('filled', index < n);
    });

    var hasStrip = n > 0;
    els.stripWrap.classList.toggle('has-strip', hasStrip);
    els.stripEmpty.classList.toggle('is-hidden', hasStrip);

    els.download.disabled = n < 4;
    els.story.disabled = n < 4;
    els.print.disabled = n < 4;
    els.share.disabled = n < 4;
    els.ai.disabled = n < 4 || state.aiBusy;

    var hasAi = Boolean(state.aiPhotos && state.aiPhotos.length === 4);
    els.viewToggle.hidden = !hasAi;
    var aiChip = els.viewToggle.querySelector('button[data-view="ai"]');
    if (aiChip) aiChip.disabled = !hasAi;
    els.single.disabled = !state.cameraReady || state.running;

    if (n === 0) {
      els.outputTitle.textContent = 'Waiting for frame one';
      els.outputText.textContent = 'Pick a set, then take four shots. The strip is built as you go, and the date is stamped from your own clock.';
    } else if (n < 4) {
      els.outputTitle.textContent = (4 - n) + ' frame' + (4 - n === 1 ? '' : 's') + ' to go';
      els.outputText.textContent = 'The strip fills in as you shoot. You can also upload the missing frames instead.';
    } else {
      els.outputTitle.textContent = isAi ? 'AI version, ready' : 'Your strip is ready';
      els.outputText.textContent = isAi
        ? 'Each frame was repainted in the set you chose, then composed back into the same strip. The original is one tap away.'
        : 'Download the PNG, or send the frames through the AI makeover for a second version.';
    }

    els.switchCam.hidden = !state.cameraReady;
    els.retakeRow.hidden = n === 0;
    Array.prototype.forEach.call(els.retakeRow.querySelectorAll('button[data-frame]'), function (btn) {
      var index = Number(btn.dataset.frame);
      var filled = Boolean(state.photos[index]);
      btn.disabled = !filled || state.running || !state.cameraReady;
      btn.classList.toggle('is-filled', filled);
    });

    els.metaFrames.textContent = n + ' / 4';

    var m = metrics();
    els.metaExport.textContent = m.W + ' × ' + m.H + ' PNG';
    els.output.classList.toggle('is-wide', state.template === 'wide');
    Array.prototype.forEach.call(els.templateList.children, function (btn) {
      btn.setAttribute('aria-checked', String(btn.dataset.template === state.template));
    });
    els.stepLabel.textContent = n === 0 ? 'Step 1 · pick a set' : n < 4 ? 'Step 2 · shooting' : 'Step 3 · keep it';
    if (els.outputUsing) els.outputUsing.textContent = ' · ' + currentStyle().name + ' · ' + m.t.name;

    Array.prototype.forEach.call(els.countdownChips.children, function (chip) {
      var on = Number(chip.dataset.countdown) === state.countdown;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-checked', String(on));
    });

    if (hasStrip) compose();
    saveSession();
  }

  function setView(view) {
    state.view = view;
    Array.prototype.forEach.call(els.viewToggle.children, function (btn) {
      btn.classList.toggle('is-active', btn.dataset.view === view);
    });
    updateUi();
  }

  /* ---------------- export, share, download ---------------- */

  var canShareFiles = false;

  // The booth hands the PNG to the OS share sheet where one exists, so a phone
  // can post straight to a story instead of going through Downloads. Desktops
  // and older browsers keep the plain download and never see a dead button.
  function probeShare() {
    try {
      canShareFiles = Boolean(
        navigator.share &&
        navigator.canShare &&
        navigator.canShare({ files: [new File([new Blob(['x'])], 'x.png', { type: 'image/png' })] })
      );
    } catch (err) {
      canShareFiles = false;
    }

    els.share.hidden = !canShareFiles;
    if (canShareFiles) {
      els.share.classList.add('btn--primary');
      els.download.classList.remove('btn--primary');
      els.download.classList.add('btn--ghost');
    }
  }

  function stripFilename() {
    return 'zenitrax-' + state.template + '-' + (state.view === 'ai' ? 'ai' : 'original') + '-' + Date.now() + '.png';
  }

  function saveBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function download() {
    if (state.photos.length < 4) return;
    els.strip.toBlob(function (blob) {
      if (!blob) {
        setStatus('Could not export the PNG');
        return;
      }
      saveBlob(blob, stripFilename());
      setStatus('Strip downloaded');
    }, 'image/png');
  }

  /*
    A 640 x 2478 ribbon is the wrong shape for a story, where the frame is 9:16.
    This lays the finished strip on a pine card with the caption and the set
    name, so the exported picture drops straight into Instagram or WhatsApp
    without the strip being cropped in half.
  */
  var STORY = { w: 1080, h: 1920, frame: 28 };

  function buildStory() {
    var canvas = document.createElement('canvas');
    canvas.width = STORY.w;
    canvas.height = STORY.h;

    var ctx = canvas.getContext('2d');
    var W = STORY.w;
    var H = STORY.h;
    var style = currentStyle();

    var bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
    bg.addColorStop(0, '#0e3a2b');
    bg.addColorStop(0.55, '#0b2a20');
    bg.addColorStop(1, '#05140f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    var rand = seeded(20261225);
    ctx.fillStyle = '#f8f2e7';
    for (var i = 0; i < 140; i += 1) {
      ctx.globalAlpha = 0.08 + rand() * 0.36;
      ctx.beginPath();
      ctx.arc(rand() * W, rand() * H, 1 + rand() * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    var vignette = ctx.createRadialGradient(W / 2, H * 0.44, H * 0.12, W / 2, H * 0.44, H * 0.78);
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, 'rgba(0,0,0,.46)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, W, H);

    // The card borrows the set's accent, so a Santa story and a Snow Globe
    // story are recognisably different even before the strip is read.
    var glow = ctx.createRadialGradient(W / 2, 940, 60, W / 2, 940, 540);
    glow.addColorStop(0, tint(style.accent, 0.34));
    glow.addColorStop(1, tint(style.accent, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 380, W, 1120);

    ctx.strokeStyle = 'rgba(248,242,231,.14)';
    ctx.lineWidth = 2;
    ctx.strokeRect(STORY.frame + 0.5, STORY.frame + 0.5, W - STORY.frame * 2 - 1, H - STORY.frame * 2 - 1);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = 'rgba(248,242,231,.6)';
    ctx.font = '600 24px ui-monospace, Menlo, monospace';
    letterSpacing(ctx, '7px');
    ctx.fillText('X M A S   B O O T H', W / 2, 134);
    letterSpacing(ctx, '0px');

    ctx.fillStyle = '#f8f2e7';
    ctx.font = 'italic 500 84px Fraunces, Georgia, serif';
    ctx.fillText('Merry Christmas', W / 2, 234);

    ctx.fillStyle = style.accent;
    ctx.fillRect(W / 2 - 34, 262, 68, 3);

    // The strip's shape depends on the chosen layout: fit it inside a box and
    // centre the strip plus its caption in the space under the headline.
    var boxW = 940;
    var boxH = 1230;
    var aspect = els.strip.width / els.strip.height;
    var stripW = Math.min(boxW, boxH * aspect);
    var stripH = stripW / aspect;
    var groupH = stripH + 236;
    var sx = (W - stripW) / 2;
    var sy = 268 + Math.max(14, (1624 - groupH) / 2);

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.55)';
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 20;
    ctx.fillStyle = '#f8f2e7';
    roundRect(ctx, sx - 12, sy - 12, stripW + 24, stripH + 24, 8);
    ctx.fill();
    ctx.restore();

    ctx.drawImage(els.strip, sx, sy, stripW, stripH);

    var footY = sy + stripH;
    ctx.strokeStyle = 'rgba(248,242,231,.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(92, footY + 66);
    ctx.lineTo(W - 92, footY + 66);
    ctx.stroke();

    var caption = state.caption.trim();
    if (caption) {
      ctx.fillStyle = '#f8f2e7';
      ctx.font = 'italic 500 50px Fraunces, Georgia, serif';
      ctx.fillText(fitText(ctx, caption, W - 184), W / 2, footY + 146);
    }

    ctx.fillStyle = 'rgba(248,242,231,.66)';
    ctx.font = '600 26px ui-monospace, Menlo, monospace';
    letterSpacing(ctx, '5px');
    ctx.fillText(style.name.toUpperCase(), W / 2, footY + (caption ? 206 : 140));
    letterSpacing(ctx, '0px');

    return canvas;
  }

  function exportStory() {
    if (state.photos.length < 4) return;
    buildStory().toBlob(function (blob) {
      if (!blob) {
        setStatus('Could not export the story image');
        return;
      }
      saveBlob(blob, 'zenitrax-story-' + Date.now() + '.png');
      setStatus('Story image downloaded');
    }, 'image/png');
  }

  function shareStrip() {
    if (state.photos.length < 4) return;
    var priorStatus = els.status.textContent;

    els.strip.toBlob(async function (blob) {
      if (!blob) {
        setStatus('Could not export the PNG');
        return;
      }

      var file;
      try {
        file = new File([blob], 'zenitrax.png', { type: 'image/png' });
      } catch (err) {
        saveBlob(blob, stripFilename());
        setStatus('Sharing is not available here — strip downloaded');
        return;
      }

      if (!(navigator.canShare && navigator.canShare({ files: [file] }))) {
        saveBlob(blob, stripFilename());
        setStatus('Sharing is not available here — strip downloaded');
        return;
      }

      try {
        var caption = state.caption.trim();
        await navigator.share({
          files: [file],
          title: 'Zenitrax Booth',
          text: caption || 'Merry Christmas from Zenitrax Booth'
        });
        setStatus('Strip shared');
      } catch (err) {
        // Dismissing the sheet is not a failure, so nothing changes for the visitor.
        if (err && err.name === 'AbortError') {
          setStatus(priorStatus);
          return;
        }
        saveBlob(blob, stripFilename());
        setStatus('Sharing failed — strip downloaded instead');
      }
    }, 'image/png');
  }

  /* ---------------- saved session ---------------- */

  // A reload, or a phone locking itself mid-party, used to lose the four shots.
  // The frames are kept, shrunk a little, in this browser so the strip comes
  // back on the next visit. Nothing leaves the device, and Reset clears it.
  var SESSION_KEY = 'zenitrax:session:v1';
  var SESSION_SHOT = 640;
  var saveTimer = 0;
  var savedRefs = [];
  var savedSmall = [];

  function readSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      return data && typeof data === 'object' ? data : null;
    } catch (err) {
      return null;
    }
  }

  function shrinkShot(dataUrl) {
    return loadImage(dataUrl).then(function (img) {
      var side = Math.min(SESSION_SHOT, img.naturalWidth || SESSION_SHOT);
      if (!side) return dataUrl;
      var canvas = document.createElement('canvas');
      canvas.width = canvas.height = side;
      canvas.getContext('2d').drawImage(img, 0, 0, side, side);
      return canvas.toDataURL('image/jpeg', 0.82);
    }).catch(function () { return dataUrl; });
  }

  function saveSession() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      var shots = state.photos.slice(0, 4);
      var changed = shots.length !== savedRefs.length || shots.some(function (shot, i) {
        return shot !== savedRefs[i];
      });
      var ready = changed ? Promise.all(shots.map(shrinkShot)) : Promise.resolve(savedSmall);

      ready.then(function (small) {
        if (changed) { savedRefs = shots.slice(); savedSmall = small; }
        // An empty booth is not worth storing: Reset really does clear it.
        if (!small.length && !state.caption.trim()) {
          try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* nothing stored */ }
          return;
        }
        try {
          localStorage.setItem(SESSION_KEY, JSON.stringify({
            styleKey: state.styleKey,
            template: state.template,
            countdown: state.countdown,
            caption: state.caption,
            photos: small
          }));
        } catch (err) {
          /* private mode or a full quota: the booth works without the save */
        }
      });
    }, 450);
  }

  function clearSession() {
    clearTimeout(saveTimer);
    savedRefs = [];
    savedSmall = [];
    try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* nothing to clear */ }
  }

  function countdownHint() {
    if (!state.countdown) return 'No countdown: every shot fires the moment you tap. Four frames, then the strip.';
    return state.countdown + '-second countdown per frame. You can stop at any time.';
  }

  // The strip on paper, with the page chrome left off. Handy where the laptop
  // is wired to a printer; the browser's own dialog handles the paper choice.
  function printStrip() {
    if (state.photos.length < 4) return;

    els.strip.toBlob(function (blob) {
      if (!blob) {
        setStatus('Could not prepare the print');
        return;
      }

      var url = URL.createObjectURL(blob);
      var sheet = document.createElement('div');
      sheet.className = 'print-sheet';
      var img = new Image();
      img.alt = 'Your photobooth strip';
      img.src = url;
      sheet.appendChild(img);

      var done = function () {
        document.body.classList.remove('is-printing');
        if (sheet.parentNode) sheet.parentNode.removeChild(sheet);
        URL.revokeObjectURL(url);
        window.removeEventListener('afterprint', done);
      };

      document.body.appendChild(sheet);
      document.body.classList.add('is-printing');
      window.addEventListener('afterprint', done);
      setStatus('Print dialog open');
      window.print();
    }, 'image/png');
  }

  /* ---------------- AI ---------------- */

  async function aiMakeover() {
    if (state.photos.length < 4 || state.aiBusy) return;

    state.aiBusy = true;
    els.ai.disabled = true;
    var originalLabel = els.ai.innerHTML;
    var priorStatus = els.status.textContent;
    setHint(els.aiHint, 'Sending frames to the image model…', false);

    var result = [];

    try {
      for (var i = 0; i < state.photos.length; i += 1) {
        els.ai.innerHTML = '<span class="spark" aria-hidden="true">✦</span> Repainting ' + (i + 1) + ' of 4…';
        setStatus('AI frame ' + (i + 1) + ' of 4');

        var response = await fetch('/api/ai-christmas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: state.photos[i], style: state.styleKey })
        });

        var data = {};
        try { data = await response.json(); } catch (err) { /* non-JSON error page */ }

        if (response.status === 501) {
          noImageKey = true;
          setHint(els.aiHint, NO_KEY_HINT, false);
          setStatus(priorStatus);
          return;
        }
        if (!response.ok) {
          throw new Error(aiErrorMessage(response.status, data));
        }
        if (!data.image || typeof data.image !== 'string') {
          throw new Error('The model replied without an image.');
        }
        result.push(data.image);
      }

      state.aiPhotos = result;
      setHint(els.aiHint, 'Done. Switch between the original and the AI version above the strip.', false);
      setView('ai');
      setStatus('AI strip ready');
    } catch (err) {
      // The strip is untouched by a failed pass, so the status line goes back
      // to whatever it was already saying.
      setHint(els.aiHint, err.message || 'The AI pass failed.', true);
      setStatus(priorStatus);
    } finally {
      state.aiBusy = false;
      els.ai.innerHTML = originalLabel;
      updateUi();
    }
  }

  function aiErrorMessage(status, data) {
    if (data && data.error === 'endpoint_not_found') {
      return 'That AI base URL does not serve /images/edits. Set AI_BASE_URL in .env to an OpenAI-compatible image API.';
    }
    if (status === 404) {
      return 'The AI endpoint is not running. Start the site with "node server.mjs" instead of opening the HTML file directly.';
    }
    var detail = data && (data.message || data.error);
    return 'The AI pass failed (' + status + ')' + (detail ? ': ' + String(detail).slice(0, 180) : '.');
  }

  /* ---------------- wiring ---------------- */

  function wire() {
    els.start.addEventListener('click', runSession);

    els.single.addEventListener('click', function () {
      if (!state.cameraReady || state.running) return;
      // A full strip is never thrown away by a stray tap now that any single
      // frame can be replaced on its own.
      if (state.photos.length >= 4) {
        setHint(els.hint, 'All four frames are in. Use Retake above to swap just one of them.', false);
        return;
      }
      flash();
      var shot = captureFromVideo();
      if (!shot) {
        setHint(els.hint, 'The preview is not playing yet. Tap it once, then try again.', true);
        return;
      }
      state.photos.push(shot);
      updateUi();
      setStatus('Frame ' + state.photos.length + ' of 4');
    });

    els.switchCam.addEventListener('click', switchCamera);

    els.tapStart.addEventListener('click', function () {
      startPreview().then(function (playing) {
        if (playing) setStatus('Camera on');
      });
    });

    els.retakeRow.addEventListener('click', function (event) {
      var btn = event.target.closest('button[data-frame]');
      if (!btn || btn.disabled) return;
      retakeFrame(Number(btn.dataset.frame));
    });

    els.upload.addEventListener('click', function () { els.fileInput.click(); });
    els.fallbackUpload.addEventListener('click', function () { els.fileInput.click(); });
    els.fileInput.addEventListener('change', function (event) {
      addFiles(event.target.files);
      event.target.value = '';
    });

    els.reset.addEventListener('click', function () {
      stopSession();
      state.photos = [];
      state.aiPhotos = null;
      state.view = 'original';
      els.stripWrap.classList.remove('has-strip');
      els.viewToggle.hidden = true;
      clearSession();
      setHint(els.hint, 'Cleared. The four frames are gone from this browser; set and caption are kept.', false);
      setHint(els.aiHint, noImageKey ? NO_KEY_HINT : 'Sends the four frames to your server’s image model, then rebuilds the strip.', false);
      setStatus(state.cameraReady ? 'Camera on' : 'Camera off');
      updateUi();
    });

    els.download.addEventListener('click', download);
    els.story.addEventListener('click', exportStory);
    els.print.addEventListener('click', printStrip);
    els.share.addEventListener('click', shareStrip);

    els.countdownChips.addEventListener('click', function (event) {
      var chip = event.target.closest('button[data-countdown]');
      if (!chip) return;
      state.countdown = Number(chip.dataset.countdown);
      updateUi();
      setHint(els.hint, countdownHint(), false);
    });

    // Redrawing is cheap (the four frames are already decoded and cached), so the
    // caption follows the keyboard as it is typed.
    els.caption.addEventListener('input', function () {
      state.caption = els.caption.value;
      compose();
    });
    els.ai.addEventListener('click', aiMakeover);
    els.retry.addEventListener('click', function () { initCamera(); });

    els.viewToggle.addEventListener('click', function (event) {
      var btn = event.target.closest('button[data-view]');
      if (!btn || btn.disabled) return;
      setView(btn.dataset.view);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (state.running) stopSession();
        return;
      }
      // Phones pause the video element while the tab is in the background.
      if (stream && els.video.paused) startPreview();
    });

    window.addEventListener('pageshow', function (event) {
      if (event.persisted && stream && els.video.paused) startPreview();
    });

    window.addEventListener('orientationchange', function () {
      setTimeout(syncStageOrientation, 320);
    });
  }

  // The server knows whether an image key is configured, so the panel can say
  // so up front rather than waiting for a click to fail.
  async function checkAiAvailability() {
    try {
      var response = await fetch('/api/health', { cache: 'no-store' });
      var data = response.ok ? await response.json() : null;
      if (data && data.ai === false) {
        noImageKey = true;
        setHint(els.aiHint, NO_KEY_HINT, false);
      }
    } catch (err) {
      /* cosmetic probe: the booth works without it */
    }
  }

  async function boot() {
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('style');
    if (requested && STYLES.some(function (s) { return s.key === requested; })) {
      state.styleKey = requested;
    }

    // Pick up the last session: a reload should not cost four shots. A set
    // named in the URL still wins over the stored one.
    var saved = readSession();
    var restored = 0;
    if (saved) {
      if (!requested && STYLES.some(function (s) { return s.key === saved.styleKey; })) {
        state.styleKey = saved.styleKey;
      }
      if (TEMPLATES.some(function (t) { return t.key === saved.template; })) {
        state.template = saved.template;
      }
      if (typeof saved.caption === 'string') {
        state.caption = saved.caption.slice(0, 40);
        els.caption.value = state.caption;
      }
      if (saved.countdown === 0 || saved.countdown === 3 || saved.countdown === 5) {
        state.countdown = saved.countdown;
      }
      if (Array.isArray(saved.photos)) {
        state.photos = saved.photos.filter(function (src, i) {
          return i < 4 && typeof src === 'string' && src.indexOf('data:image/') === 0;
        });
        restored = state.photos.length;
      }
    }

    renderStyles();
    renderTemplates();
    setStyle(state.styleKey);
    wire();
    probeShare();
    updateUi();
    // updateUi has already painted the restored frames; only an empty booth
    // needs the blank paper drawn explicitly.
    if (!restored) drawStrip([null, null, null, null]);
    setHint(els.hint, countdownHint(), false);
    if (restored) {
      setHint(els.hint, 'Your last ' + restored + ' frame' + (restored === 1 ? '' : 's') +
        ' came back from this browser. Reset clears the saved copy.', false);
    }
    checkAiAvailability();
    await initCamera();
    updateUi();
    if (restored && state.cameraReady) setStatus('Back where you left off');
  }

  // The landing page reuses this painter for its gallery, so both pages show the
  // same strip. Without the booth's canvas there is nothing left to boot.
  window.ZenitraxArt = { stripPreview: stripPreview, looks: DESIGNS.LOOKS };
  if (!document.getElementById('strip')) return;

  boot();
}());
