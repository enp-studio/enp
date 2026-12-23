/* small fix for 2.9.22: when the old server address can't be reached from this computer, use the new one (same server, same data).
   Everybody whose old address works: nothing changes. */
(function (G) {
  'use strict';
  var OLD = 'enp-subs.enptool.workers.dev', NEW = 'api.enptool.com', S = G.Sys, req = S && S.req, h = req && req('https');
  if (!h || G.__enpAddr) return; G.__enpAddr = 1;
  var request = h.request;
  function reach(host) {
    return new Promise(function (res) {
      var done = 0, rq; function end(v) { if (!done) { done = 1; clearTimeout(t); res(v); try { rq.destroy(); } catch (e) {} } }
      var t = setTimeout(function () { end(false); }, 8000);
      try { rq = request.call(h, { hostname: host, path: '/acct/ways', method: 'GET', headers: { 'User-Agent': 'ENP' }, agent: false }, function (r) { var s = ''; r.on('data', function (d) { s += d; }); r.on('end', function () { end(/"ok":true/.test(s)); }); }); rq.on('error', function () { end(false); }); rq.end(); } catch (e) { end(false); }
    });
  }
  function swap() {
    function to(a) {
      if (typeof a === 'string') return a.replace('//' + OLD, '//' + NEW);
      if (a && a.hostname === OLD) { var o = {}; for (var k in a) o[k] = a[k]; o.hostname = NEW; return o; }
      return a;
    }
    h.request = function () { var a = [].slice.call(arguments); a[0] = to(a[0]); return request.apply(h, a); };
    h.get = function () { var r = h.request.apply(h, arguments); r.end(); return r; };
    var u = G.cep && G.cep.util, open = u && u.openURLInDefaultBrowser;
    if (open) u.openURLInDefaultBrowser = function (x) { return open.call(u, to(String(x))); };
    G.__enpAddr = 2;
    try { G.Doctor.note('warn', 'server address: using ' + NEW); } catch (e) {}
  }
  reach(OLD).then(function (ok) { if (!ok) return reach(NEW).then(function (n) { if (n) swap(); }); });
})(window);
ENP_PACK({ id: 'fix-2922-server', kind: 'fix', title: 'تسجيل الدخول على الشبكات اللي بتقفل عنوان السيرفر', v: 1 });
