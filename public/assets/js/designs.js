/* =========================================================
   Zenitrax Booth — the design palette, shared by both pages.
   The booth draws the strip from this table and the landing
   gallery draws its swatches from it too, so a design cannot
   look one way in the gallery and another in the booth.
   ========================================================= */
(function (global) {
  'use strict';

  var LOOKS = {
    cozy: { mat: '#f8f1e2', ink: '#123a2a', rail: '#0b2a20', decor: 'lights' },
    sweater: { mat: '#f8eaea', ink: '#7d1420', rail: '#8e1622', decor: 'knit' },
    snowglobe: { mat: '#eef3f6', ink: '#1f4a5c', rail: '#2c6076', decor: 'frost' },
    studio: { mat: '#f9f3e4', ink: '#6d5320', rail: '#4a3717', decor: 'gold' },
    candy: { mat: '#fdf0f1', ink: '#a81325', rail: '#cc1f33', decor: 'candy' },
    gingerbread: { mat: '#f8eddf', ink: '#6d4520', rail: '#8a5a2b', decor: 'icing' },
    santa: { mat: '#f9e9e7', ink: '#8c1a22', rail: '#a41c28', decor: 'velvet' },
    retro: { mat: '#f7ecdd', ink: '#7a3a12', rail: '#8f4517', decor: 'sunburst' },
    // The eight card designs: paper, ribbon rail and ornament set, plus a
    // faint pattern printed on the paper behind the frames.
    noel: { mat: '#0f3a25', ink: '#f6e7c3', rail: '#0a2a1a', decor: 'bow', bg: 'tartan' },
    northpole: { mat: '#10294f', ink: '#eef4fb', rail: '#0a1a33', decor: 'night', bg: 'stars' },
    plaid: { mat: '#e9efe4', ink: '#1d3b2a', rail: '#1c4130', decor: 'plaid', bg: 'tartan' },
    gingham: { mat: '#fbeeea', ink: '#7d1f24', rail: '#c0242f', decor: 'gingham', bg: 'checks' },
    frostman: { mat: '#f3ece1', ink: '#8a4a2b', rail: '#b8402f', decor: 'snowman' },
    penguin: { mat: '#fdeee9', ink: '#a41c28', rail: '#a41c28', decor: 'penguin' },
    baubles: { mat: '#10321f', ink: '#f4ead2', rail: '#0a2417', decor: 'baubles', bg: 'stars' },
    reindeer: { mat: '#fbeee6', ink: '#8e2a22', rail: '#a11d26', decor: 'reindeer' },
    // The ten reference strips: their own card colour, frame colour, corner
    // characters and footer script. `header: false` leaves the top of the card
    // to the design instead of the shared "Merry Christmas" line.
    santacard: {
      mat: '#b3141c', ink: '#fff6ee', rail: '#8f0f16', frame: '#f7e0cf',
      decor: 'santacard', title: 'Merry Christmas!', header: false
    },
    goldgreen: {
      mat: '#0e3a24', ink: '#f4d795', rail: '#082717', frame: '#e3b25e',
      decor: 'goldgreen', title: 'Merry Christmas', header: false
    },
    candysign: {
      mat: '#fbf5e9', ink: '#a6191f', rail: '#d42b31', frame: '#d42b31',
      decor: 'candysign', title: 'Merry Christmas!', header: false
    },
    snowmanblue: {
      mat: '#1b3f8c', ink: '#eef4ff', rail: '#132c66', frame: '#9fc0ea',
      decor: 'snowmanblue', title: 'Merry Christmas!', header: false, bg: 'stars'
    },
    garland: {
      mat: '#fdf6e7', ink: '#a6191f', rail: '#1f5b37', frame: '#d8a94a',
      decor: 'garland', title: 'Merry Christmas!', header: false
    },
    tartanlights: {
      mat: '#a51622', ink: '#fdf6e7', rail: '#1f3d2a', frame: '#fdf6e7',
      decor: 'tartanlights', title: 'Merry Christmas!', header: false, bg: 'tartan'
    },
    hatpine: {
      mat: '#fdf3e2', ink: '#a6191f', rail: '#1f5b37', frame: '#c0242f',
      decor: 'hatpine', title: 'Merry Christmas!', header: false
    },
    penguinnavy: {
      mat: '#162f6e', ink: '#eaf1ff', rail: '#0e214d', frame: '#7fb0e6',
      decor: 'penguinnavy', title: 'Merry Christmas!', header: false, bg: 'stars'
    },
    blackgold: {
      mat: '#0b0a08', ink: '#f0c273', rail: '#050505', frame: '#e3b25e',
      decor: 'blackgold', title: 'Merry Christmas', header: false, bg: 'stars'
    },
    gingerbreadlane: {
      mat: '#e7ab5b', ink: '#7a3c17', rail: '#b9772f', frame: '#f6d18a',
      decor: 'gingerbreadlane', title: 'Merry Christmas!', header: false
    }
  };

  var FALLBACK = { mat: '#f8f2e7', ink: '#123a2a', rail: '#0b2a20', decor: '' };

  function look(key) {
    return LOOKS[key] || FALLBACK;
  }

  function tint(hex, alpha) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (isNaN(n)) return 'rgba(248,242,231,' + alpha + ')';
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
  }

  // Fixed seeds: the same card draws the same way on every load.
  function seeded(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function speckles(ctx, x, y, w, h, seed, count, rMin, rMax, aMin, aMax) {
    var rnd = seeded(seed);
    ctx.save();
    ctx.fillStyle = '#ffffff';
    for (var i = 0; i < count; i += 1) {
      ctx.globalAlpha = aMin + rnd() * (aMax - aMin);
      ctx.beginPath();
      ctx.arc(x + rnd() * w, y + rnd() * h, rMin + rnd() * (rMax - rMin), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // The pattern printed on the paper: tartan, gingham checks or stars.
  function backdrop(ctx, paper, w, h) {
    if (!paper.bg) return;
    if (paper.bg === 'stars') {
      speckles(ctx, 0, 0, w, h, 77031, Math.round((w * h) / 5200), 0.7, 2.2, 0.18, 0.68);
      return;
    }

    var step = paper.bg === 'checks' ? 42 : 84;
    ctx.save();
    ctx.fillStyle = '#c0242f';
    ctx.globalAlpha = paper.bg === 'checks' ? 0.16 : 0.14;
    for (var x = 0; x < w + step; x += step * 2) ctx.fillRect(x, 0, step, h);
    for (var y = 0; y < h + step; y += step * 2) ctx.fillRect(0, y, w, step);

    if (paper.bg === 'tartan') {
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = '#f6e7c3';
      for (var tx = 0; tx < w + step; tx += step * 2) ctx.fillRect(tx + step * 0.45, 0, 3, h);
      for (var ty = 0; ty < h + step; ty += step * 2) ctx.fillRect(0, ty + step * 0.45, w, 3);
    }
    ctx.restore();
  }

  // A four-up strip drawn from the design's own colours. Used as the booth
  // thumbnail and as the gallery preview, so both are the same picture.
  var cache = new Map();

  function swatch(key) {
    if (cache.has(key)) return cache.get(key);

    var paper = look(key);
    var W = 480;
    var H = 600;
    var rail = 26;
    var pad = 62;
    var fw = W - pad * 2;
    var fh = 92;

    var canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    ctx.fillStyle = paper.mat;
    ctx.fillRect(0, 0, W, H);
    backdrop(ctx, paper, W, H);

    ctx.fillStyle = paper.rail;
    ctx.fillRect(0, 0, rail, H);
    ctx.fillRect(W - rail, 0, rail, H);
    ctx.fillStyle = 'rgba(248,242,231,.34)';
    for (var y = 30; y < H - 24; y += 34) {
      ctx.beginPath();
      ctx.arc(rail / 2, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(W - rail / 2, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = tint(paper.ink, 0.92);
    ctx.font = 'italic 500 40px Fraunces, Georgia, serif';
    ctx.fillText('Merry Christmas', W / 2, 66);

    for (var i = 0; i < 4; i += 1) {
      var top = 92 + i * (fh + 18);
      ctx.fillStyle = 'rgba(255,253,248,.92)';
      ctx.fillRect(pad, top, fw, fh);
      ctx.strokeStyle = tint(paper.ink, 0.32);
      ctx.lineWidth = 2;
      ctx.strokeRect(pad + 1, top + 1, fw - 2, fh - 2);
    }

    ctx.fillStyle = tint(paper.ink, 0.45);
    ctx.fillRect(pad, 546, fw, 6);

    var url = canvas.toDataURL('image/png');
    cache.set(key, url);
    return url;
  }

  global.XmasDesigns = {
    LOOKS: LOOKS,
    look: look,
    tint: tint,
    seeded: seeded,
    speckles: speckles,
    backdrop: backdrop,
    swatch: swatch
  };
}(window));
