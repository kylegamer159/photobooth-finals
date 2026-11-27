/* Landing-page behaviour: nothing critical, all progressive. */
(function () {
  'use strict';

  // Smooth in-page scrolling that respects the sticky header.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: top, behavior: 'smooth' });
      history.replaceState(null, '', id);
    });
  });

  // Every gallery card shows the same four-up strip the booth builds, painted
  // by the same code (booth.js exposes it as ZenitraxArt). Cards below the fold
  // are painted as they scroll in, so the first screen stays quick.
  var stripArt = window.ZenitraxArt;

  function paintSwatch(box) {
    if (box.dataset.painted) return;
    box.dataset.painted = '1';
    var key = box.dataset.design;
    var img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    if (stripArt && stripArt.stripPreview) {
      var canvas = stripArt.stripPreview(key, 240, 1);
      img.src = canvas.toDataURL('image/png');
      img.width = canvas.width;
      img.height = canvas.height;
    } else {
      img.src = window.XmasDesigns.swatch(key);
      img.width = 480;
      img.height = 600;
    }
    box.appendChild(img);
  }

  // Painted in document order in short slices, so the cards the reader is
  // looking at fill in first without blocking the page for half a second.
  var swatchQueue = Array.prototype.slice.call(document.querySelectorAll('.style-swatch[data-design]'));

  function paintSlice() {
    var started = Date.now();
    while (swatchQueue.length && Date.now() - started < 40) {
      paintSwatch(swatchQueue.shift());
    }
    if (swatchQueue.length) setTimeout(paintSlice, 0);
  }

  setTimeout(paintSlice, 0);

  // Only one FAQ answer open at a time.
  var items = document.querySelectorAll('.faq details');
  items.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      items.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
}());
