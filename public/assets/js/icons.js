/* =========================================================
   Zenitrax Booth — the little drawn Christmas icons.
   One hidden sprite is injected once, then any element with
   data-icon="name" gets that symbol as an inline SVG. Strokes
   use currentColor, so an icon takes the colour of its spot.
   ========================================================= */
(function (global) {
  'use strict';

  var SPRITE = [
    '<symbol id="i-snowflake" viewBox="0 0 24 24">',
    '<path d="M12 3.2v17.6M4.4 7.6l15.2 8.8M19.6 7.6 4.4 16.4"/>',
    '<path d="M12 6.6 9.7 4.8M12 6.6l2.3-1.8M12 17.4l-2.3 1.8M12 17.4l2.3 1.8"/>',
    '</symbol>',

    '<symbol id="i-star" viewBox="0 0 24 24">',
    '<path d="M12 3.4l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.8l6-.9z"/>',
    '</symbol>',

    '<symbol id="i-bell" viewBox="0 0 24 24">',
    '<path d="M6.4 16.4c0-4.3.9-7.2 5.6-7.2s5.6 2.9 5.6 7.2z"/>',
    '<path d="M4.6 16.4h14.8"/>',
    '<path d="M10 19.1a2.1 2.1 0 0 0 4 0"/>',
    '<path d="M12 9.2V6.6"/><circle cx="12" cy="5.2" r="1.2"/>',
    '</symbol>',

    '<symbol id="i-gift" viewBox="0 0 24 24">',
    '<rect x="3.6" y="9.4" width="16.8" height="4.4" rx="1.1"/>',
    '<path d="M5.2 13.8v6.3h13.6v-6.3M12 9.4v10.7"/>',
    '<path d="M12 9.4C10 9.4 7.6 8.7 7.6 7.1c0-1.6 1.7-2.6 3.1-1.8 1 .6 1.3 2 1.3 4.1Zm0 0c2 0 4.4-.7 4.4-2.3 0-1.6-1.7-2.6-3.1-1.8-1 .6-1.3 2-1.3 4.1Z"/>',
    '</symbol>',

    '<symbol id="i-mistletoe" viewBox="0 0 24 24">',
    '<path d="M11.7 15.4C10 14.6 6.8 12 5 8.4c3.2.1 5.8 2.3 6.7 7Z"/>',
    '<path d="M12.3 15.4c1.7-.8 4.9-3.4 6.7-7-3.2.1-5.8 2.3-6.7 7Z"/>',
    '<circle cx="9.8" cy="17.3" r="1.3"/><circle cx="14.2" cy="17.3" r="1.3"/>',
    '<circle cx="12" cy="20.2" r="1.2"/>',
    '</symbol>',

    '<symbol id="i-tree" viewBox="0 0 24 24">',
    '<path d="M12 3.4 7.9 9.6h8.2z"/>',
    '<path d="M12 7.6 6.4 14.6h11.2z"/>',
    '<path d="M12 12.1 4.8 19.6h14.4z"/>',
    '<path d="M12 19.6v1.8"/>',
    '</symbol>',

    '<symbol id="i-bauble" viewBox="0 0 24 24">',
    '<circle cx="12" cy="14.4" r="5.8"/>',
    '<circle cx="12" cy="5.3" r="1.1"/>',
    '<path d="M9.9 8.1h4.2v1.9H9.9zM12 6.4v1.7"/>',
    '<path d="M9.5 11.9c.7-.8 1.5-1.2 2.4-1.3"/>',
    '</symbol>',

    '<symbol id="i-candy" viewBox="0 0 24 24">',
    '<path d="M9.9 20.8V9.7a3.4 3.4 0 0 1 6.8 0v2"/>',
    '<path d="M8.9 12.9 11 11.6M8.9 16.7 11 15.4M8.9 20.2 11 18.9"/>',
    '</symbol>',

    '<symbol id="i-sparkle" viewBox="0 0 24 24">',
    '<path d="M10.4 3.6l1.5 4.4 4.4 1.5-4.4 1.5-1.5 4.4-1.5-4.4L4.5 9.5l4.4-1.5z"/>',
    '<path d="M17.3 14.4l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z"/>',
    '</symbol>',

    '<symbol id="i-snowman" viewBox="0 0 24 24">',
    '<circle cx="12" cy="7.4" r="2.8"/><circle cx="12" cy="15.8" r="5"/>',
    '<path d="M8.5 4.6h7M10.2 4.6V2.8h3.6v1.8"/>',
    '<path d="M10.9 7.3h.01M13.1 7.3h.01"/>',
    '<path d="M8.6 11.7c2.3.9 4.5.9 6.8 0"/>',
    '<path d="M12 8.4l1.1.8-1.1.7"/>',
    '</symbol>'
  ].join('');

  function mount() {
    var host = document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    host.setAttribute('class', 'icon-sprite');
    host.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + SPRITE + '</svg>';
    document.body.insertBefore(host, document.body.firstChild);

    var slots = document.querySelectorAll('[data-icon]');
    Array.prototype.forEach.call(slots, function (el) {
      if (el.querySelector('svg')) return;
      var name = el.getAttribute('data-icon');
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'icon');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#i-' + name);
      svg.appendChild(use);
      el.appendChild(svg);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  global.ZenitraxIcons = { mount: mount };
}(window));
