/* Shared artwork and helpers for My Exit Ticket. All SVG here is authored markup;
   anything typed by people is always set with textContent via el(). */
(function () {
  'use strict';
  var INK = '#3A2E5C';

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'text') n.textContent = v;
      else if (k === 'style') n.style.cssText = v;
      else if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v; // authored SVG only
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  var HEAD = '<circle cx="38" cy="34" r="18" fill="#C98A55"/><circle cx="122" cy="34" r="18" fill="#C98A55"/><circle cx="80" cy="70" r="48" fill="#C98A55"/><ellipse cx="80" cy="88" rx="22" ry="16" fill="#F6D9B4"/>';
  var CHEEKS = '<ellipse cx="50" cy="86" rx="7" ry="4" fill="#FF8FB1" opacity=".75"/><ellipse cx="110" cy="86" rx="7" ry="4" fill="#FF8FB1" opacity=".75"/>';
  var SVG = {
    teacher: '<svg viewBox="0 0 160 190" style="width:100%;height:auto;overflow:visible"><g stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="30" cy="140" rx="13" ry="24" fill="#C98A55" transform="rotate(-20 30 140)"/><g class="wave"><ellipse cx="134" cy="108" rx="13" ry="26" fill="#C98A55" transform="rotate(40 134 108)"/></g><ellipse cx="80" cy="148" rx="46" ry="40" fill="#C98A55"/><ellipse cx="80" cy="156" rx="28" ry="26" fill="#F6D9B4"/>' + HEAD + '<path d="M72 94 Q80 102 88 94" fill="none"/><path d="M64 114 L80 122 L96 114 L96 130 L80 122 L64 130 Z" fill="#FF6F91"/><circle cx="62" cy="64" r="14" fill="none" stroke="#7C5CFF"/><circle cx="98" cy="64" r="14" fill="none" stroke="#7C5CFF"/><path d="M76 64 L84 64" stroke="#7C5CFF"/></g><circle cx="62" cy="64" r="5" fill="' + INK + '"/><circle cx="98" cy="64" r="5" fill="' + INK + '"/><ellipse cx="80" cy="84" rx="7" ry="5" fill="' + INK + '"/>' + CHEEKS + '</svg>',
    happyBear: '<svg viewBox="0 0 160 190" style="width:100%;height:auto;overflow:visible"><g stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="80" cy="150" rx="46" ry="38" fill="#C98A55"/><ellipse cx="80" cy="156" rx="28" ry="24" fill="#F6D9B4"/>' + HEAD + '<path d="M70 92 Q80 106 90 92" fill="#FF6F91"/></g><circle cx="62" cy="64" r="6" fill="' + INK + '"/><circle cx="98" cy="64" r="6" fill="' + INK + '"/><ellipse cx="80" cy="83" rx="7" ry="5" fill="' + INK + '"/>' + CHEEKS + '</svg>',
    cheerBear: '<svg viewBox="0 0 160 190" style="width:100%;height:auto;overflow:visible"><g stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="28" cy="96" rx="13" ry="26" fill="#C98A55" transform="rotate(-35 28 96)"/><ellipse cx="132" cy="96" rx="13" ry="26" fill="#C98A55" transform="rotate(35 132 96)"/><ellipse cx="80" cy="148" rx="46" ry="40" fill="#C98A55"/><ellipse cx="80" cy="156" rx="28" ry="26" fill="#F6D9B4"/>' + HEAD + '<path d="M68 92 Q80 112 92 92 Z" fill="#FF6F91"/><path d="M54 66 Q62 56 70 66 M90 66 Q98 56 106 66" fill="none"/></g><ellipse cx="80" cy="83" rx="7" ry="5" fill="' + INK + '"/>' + CHEEKS + '</svg>',
    pencil: '<svg viewBox="0 0 70 120" style="width:100%;height:auto;overflow:visible"><g stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><rect x="15" y="6" width="40" height="16" rx="6" fill="#FF8FB1"/><rect x="15" y="20" width="40" height="8" fill="#C9C9D6"/><rect x="15" y="28" width="40" height="62" fill="#FFB84D"/><path d="M15 90 L55 90 L35 116 Z" fill="#F7D9A8"/><path d="M29 108 L41 108 L35 116 Z" fill="' + INK + '"/><path d="M28 66 Q35 73 42 66" fill="none"/><path d="M15 60 L4 50 M55 60 L66 50" fill="none"/></g><circle cx="28" cy="54" r="3.5" fill="' + INK + '"/><circle cx="42" cy="54" r="3.5" fill="' + INK + '"/><ellipse cx="22" cy="64" rx="3.5" ry="2.2" fill="#FF6F91" opacity=".6"/><ellipse cx="48" cy="64" rx="3.5" ry="2.2" fill="#FF6F91" opacity=".6"/></svg>',
    bulb: '<svg viewBox="0 0 90 120" style="width:100%;height:auto;overflow:visible"><g class="glow" opacity="0"><circle cx="45" cy="44" r="44" fill="#FFF59D"/><path d="M45 -6 L45 -14 M12 10 L5 3 M78 10 L85 3 M-2 44 L-10 44 M92 44 L100 44" stroke="#FFAA00" stroke-width="4" stroke-linecap="round"/></g><g stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path class="glass" d="M28 64 A30 30 0 1 1 62 64 L60 80 L30 80 Z" fill="#FFFBE0"/><rect x="30" y="80" width="30" height="10" rx="3" fill="#C9C9D6"/><rect x="32" y="90" width="26" height="9" rx="3" fill="#A9A9BC"/><path d="M37 50 Q45 59 53 50" fill="none"/></g><circle cx="36" cy="40" r="3.6" fill="' + INK + '"/><circle cx="54" cy="40" r="3.6" fill="' + INK + '"/></svg>',
    speech: '<svg viewBox="0 0 110 90" style="width:100%;height:auto;overflow:visible"><path d="M22 8 H88 a14 14 0 0 1 14 14 V50 a14 14 0 0 1 -14 14 H50 L30 84 L33 64 H22 a14 14 0 0 1 -14 -14 V22 a14 14 0 0 1 14 -14 Z" fill="#fff" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/><circle cx="42" cy="32" r="4" fill="' + INK + '"/><circle cx="68" cy="32" r="4" fill="' + INK + '"/><path d="M45 43 Q55 53 65 43" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="33" cy="44" rx="4.5" ry="3" fill="#FF8FB1" opacity=".75"/><ellipse cx="77" cy="44" rx="4.5" ry="3" fill="#FF8FB1" opacity=".75"/></svg>'
  };
  function starSVG(c, stroke) { return '<svg viewBox="0 0 24 24" style="width:100%;height:auto"><path d="M12 0 L15 9 L24 12 L15 15 L12 24 L9 15 L0 12 L9 9 Z" fill="' + c + '"' + (stroke ? ' stroke="' + INK + '" stroke-width="1.5"' : '') + '/></svg>'; }
  function pinSVG(c, w) { return '<svg viewBox="0 0 36 40" style="width:' + (w || 36) + 'px"><path d="M18 22 L18 38" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="14" r="12" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/><circle cx="14" cy="10" r="3.5" fill="#fff" opacity=".85"/></svg>'; }

  var FEELS = {
    happy: { label: 'Happy', color: '#FFD84D', ears: 'M20 22 C12 0 26 -2 27 19 Z M33 19 C34 -2 48 0 40 22 Z', mouth: 'M19 42 Q30 56 41 42 Z', mfill: '#FF6F91', bg: '#FFF3B0', msg: 'Yay! Happy learning makes me smile!' },
    okay: { label: 'Okay', color: '#9EE6A0', ears: 'M12 28 L14 8 L28 20 Z M48 28 L46 8 L32 20 Z', mouth: 'M21 44 Q30 50 39 44', mfill: 'none', bg: '#D6F7CC', msg: 'Okay is good! Thanks for sharing.' },
    unsure: { label: 'Unsure', color: '#C3B2FF', ears: 'M8 22 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 Z M36 22 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 Z', mouth: 'M21 46 Q25.5 43 30 46 T39 46', mfill: 'none', bg: '#E6DDFF', msg: 'It’s fine to feel unsure. We’ll figure it out!' },
    help: { label: 'Need help', color: '#8FD3FF', ears: 'M28.5 19 L28.5 8 L31.5 8 L31.5 19 Z M26 7 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 Z', mouth: 'M21 49 Q30 41 39 49', mfill: 'none', bg: '#D3EDFF', msg: 'Thank you for telling us. Help is on the way!' }
  };
  var LEVELS = {
    can: { emoji: '🟢', label: 'I can do it!', short: 'Can do it', color: '#7BE08A', msg: 'Woohoo! You’re a superstar!' },
    help: { emoji: '🟡', label: 'I need a little help.', short: 'Little help', color: '#FFD23F', msg: 'That’s okay! Your teacher can help.' },
    more: { emoji: '🔴', label: 'I need more practice.', short: 'More practice', color: '#FF7A7A', msg: 'Practice makes us stronger!' }
  };
  function faceSVG(k) {
    var f = FEELS[k] || FEELS.okay;
    return '<svg viewBox="0 0 60 64" style="width:100%;height:auto;overflow:visible"><g stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="' + f.ears + '" fill="' + f.color + '"/><circle cx="30" cy="40" r="22" fill="' + f.color + '"/><path d="' + f.mouth + '" fill="' + f.mfill + '"/></g><circle cx="22" cy="35" r="3.2" fill="' + INK + '"/><circle cx="38" cy="35" r="3.2" fill="' + INK + '"/><circle cx="23" cy="34" r="1" fill="#fff"/><circle cx="39" cy="34" r="1" fill="#fff"/><ellipse cx="16" cy="45" rx="4" ry="2.6" fill="#FF8FB1" opacity=".75"/><ellipse cx="44" cy="45" rx="4" ry="2.6" fill="#FF8FB1" opacity=".75"/></svg>';
  }

  /* Fill [data-svg], [data-pin], [data-star], [data-face] placeholders. */
  function decorate(root) {
    (root || document).querySelectorAll('[data-svg]').forEach(function (n) { n.setAttribute('aria-hidden', 'true'); n.innerHTML = SVG[n.dataset.svg] || ''; });
    (root || document).querySelectorAll('[data-pin]').forEach(function (n) { n.setAttribute('aria-hidden', 'true'); n.innerHTML = pinSVG(n.dataset.pin, n.dataset.w); });
    (root || document).querySelectorAll('[data-star]').forEach(function (n) { n.setAttribute('aria-hidden', 'true'); n.innerHTML = starSVG(n.dataset.star, true); });
    (root || document).querySelectorAll('[data-face]').forEach(function (n) { n.setAttribute('aria-hidden', 'true'); n.innerHTML = faceSVG(n.dataset.face); });
  }

  /* Drifting clouds and twinkling stars behind the page. */
  function sky(container) {
    if (!container) return;
    [['3%', '2%', 170, 0], ['12%', '78%', 210, -3], ['46%', '-3%', 140, -5], ['62%', '86%', 160, -2], ['84%', '40%', 190, -6]].forEach(function (c) {
      container.appendChild(el('div', { class: 'drift', style: 'position:absolute;top:' + c[0] + ';left:' + c[1] + ';width:' + c[2] + 'px;animation-delay:' + c[3] + 's', html: '<svg viewBox="0 0 120 70" style="width:100%;height:auto"><path d="M26 62 a20 20 0 0 1 -2 -40 a28 28 0 0 1 52 -10 a22 22 0 0 1 34 20 a16 16 0 0 1 -4 30 Z" fill="#fff" stroke="#9AD0F2" stroke-width="3"/></svg>' }));
    });
    [['6%', '30%', 26, '#FFE45C'], ['18%', '64%', 20, '#FF8FB1'], ['30%', '92%', 24, '#fff'], ['40%', '6%', 22, '#FFE45C'], ['56%', '50%', 18, '#A98BFF'], ['72%', '12%', 26, '#FF8FB1'], ['78%', '70%', 22, '#FFE45C'], ['90%', '24%', 20, '#fff'], ['8%', '88%', 18, '#7BE08A'], ['50%', '96%', 22, '#FFB23E']].forEach(function (s, i) {
      container.appendChild(el('div', { class: 'twinkle', style: 'position:absolute;top:' + s[0] + ';left:' + s[1] + ';width:' + s[2] + 'px;animation-delay:' + (i * 0.3) + 's', html: starSVG(s[3]) }));
    });
  }

  window.ET = { INK: INK, el: el, SVG: SVG, starSVG: starSVG, pinSVG: pinSVG, FEELS: FEELS, LEVELS: LEVELS, faceSVG: faceSVG, decorate: decorate, sky: sky,
    NOTE_BG: ['#FFE873', '#B5DEFF', '#FFC2DC', '#B8F2A6', '#FFD0A1', '#D9C9FF'],
    PINS: ['#FF5A5A', '#5CC8FF', '#7BE08A', '#FFB23E', '#A98BFF', '#FF6F91'],
    ROTS: [-3, 2, -1.5, 3, -2.5, 1.5, 2.5] };
})();
