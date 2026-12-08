/* SUZU365 予約システム：Googleの予約台帳（Apps Script）とやりとりする部品 */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyq_-sh1gAxS_tpzXB_LagcGyrJeUUfmfShevJgdMWuaxahZ3LNSIdXKkr6tlE3xSmM/exec';
  function call(fn, args) {
    return fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: fn, args: args || [] }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error || 'エラーが起きました'); return j.data; });
  }
  function chain() {
    var ok = function () {}, ng = function () {};
    var p = new Proxy({}, { get: function (t, k) {
      if (k === 'withSuccessHandler') return function (f) { ok = f; return p; };
      if (k === 'withFailureHandler') return function (f) { ng = f; return p; };
      return function () { call(k, Array.prototype.slice.call(arguments)).then(ok, ng); };
    } });
    return p;
  }
  window.google = { script: { run: new Proxy({}, { get: function (t, k) { return chain()[k]; } }) } };
  window.__api = call;
})();
