/* ENP small fix (2.9.22, 2.9.23): scrolling the panel with the mouse over the preview shrank the drawing to a dot, and that size was kept for every scene.
   Now the wheel sizes it only after a click on the preview, never below the slider's own minimum, and a size that already went too small goes back to normal. */
ENP_PACK({ id: 'fix-2923-preview-size', kind: 'fix', title: 'المعاينة مبتختفيش مع لفة الماوس', v: 1, run: function (G) {
  'use strict';
  if (G.__enpWheelFix) return; G.__enpWheelFix = 1;
  /* tool: [object, the slider's minimum, the normal size] */
  var L = { scenes: ['ScenesTab', .4, 1], article: ['ArticleTab', .3, .82], charts: ['ChartsTab', .3, 1], chat: ['ChatTab', .3, .9], emoji: ['EmojiTab', .05, .34], lower: ['LowerTab', .4, 1],
    route: ['RouteTab', .5, 1], social: ['SocialTab', .3, 1], styles: ['StylesTab', .3, 1], weather: ['WeatherTab', .4, 1] };
  function low(o, min) { return o && typeof o.size === 'number' && o.size < min - .001; }
  Object.keys(L).forEach(function (id) {
    var q = L[id], T = G[q[0]]; if (!T || !T._S || !T._c) return;
    if (low(T._S(), q[1])) {
      T._c.set({ size: q[2], x: .5, y: .5 });
      ['size', 'x', 'y'].forEach(function (k) { var c = T._c.ctl[k]; if (c && c.setValue) try { c.setValue(T._S()[k]); } catch (e) {} });
    }
    var load = T.loadEdit; if (!load) return;
    T.loadEdit = function (ns) { if (low(ns, q[1])) { var n = {}, k; for (k in ns) n[k] = ns[k]; n.size = q[2]; n.x = n.y = .5; ns = n; } return load.call(this, ns); };
  });
  var D = G.document, armed = null;
  function cvOf(e) { var t = e.target; return t && t.tagName === 'CANVAS' && t.closest && t.closest('.stage') ? t : null; }
  D.addEventListener('pointerdown', function (e) { armed = cvOf(e); }, true);
  D.addEventListener('pointerout', function (e) { if (armed && e.target === armed && !e.buttons) armed = null; }, true);
  G.addEventListener('wheel', function (e) {
    var cv = cvOf(e); if (!cv || e.altKey || e.ctrlKey) return;
    var tab = cv.closest('[id^="tab-"]'), q = tab && L[tab.id.slice(4)]; if (!q || !G[q[0]] || !G[q[0]]._S) return;
    if (armed !== cv) { e.stopPropagation(); return; }                                    /* the panel scrolls, the drawing stays */
    if (e.deltaY > 0 && G[q[0]]._S().size * .94 < q[1]) { e.preventDefault(); e.stopPropagation(); }
  }, { capture: true, passive: false });
} });
