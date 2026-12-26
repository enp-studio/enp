/* ENP small fix (2.9.22, 2.9.23): a scene opened from «عدّل», the library or Ctrl+K lands on its own settings, not on the list of all scenes */
ENP_PACK({ id: 'fix-2923-scene-edit', kind: 'fix', title: 'المشاهد الجاهزة بتفتح على التعديل على طول', v: 1, run: function (G) {
  'use strict';
  var T = G.ScenesTab; if (!T || !T.loadEdit || T.__openOne) return; T.__openOne = 1;
  var st = G.K.store('enp_scenes_ui_'), load = T.loadEdit;
  T.loadEdit = function (ns) {
    var id = ns && ns.sc || T._S().sc;
    try { if (T.syncNames) T.syncNames(); } catch (e) {}
    if (T.NAMES && T.NAMES[id]) { st.set('mode', 'one'); st.set('picked', id); }
    return load.apply(this, arguments);
  };
  /* the remembered scene was the one before the click */
  G.document.addEventListener('click', function (e) {
    var c = e.target && e.target.closest ? e.target.closest('#tab-scenes .stycard') : null; if (c) st.set('picked', T._S().sc);
  });
} });
