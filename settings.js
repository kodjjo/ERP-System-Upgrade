/* Shared ERP settings: loaded by every page. Keeps branding + stock thresholds in sync. */
(function () {
  var DEF = { company: 'ERP Prototype', tagline: 'Enterprise Suite', userName: 'Admin User', userRole: 'Inventory Manager', lowStock: 5, medStock: 20 };
  function load() {
    var s = {};
    try { var v = JSON.parse(localStorage.getItem('settings') || 'null'); if (v && typeof v === 'object') s = v; } catch (e) {}
    var o = {}; for (var k in DEF) o[k] = s[k] != null && s[k] !== '' ? s[k] : DEF[k];
    o.lowStock = Number(o.lowStock); o.medStock = Number(o.medStock);
    if (!(o.lowStock >= 0)) o.lowStock = DEF.lowStock;
    if (!(o.medStock > o.lowStock)) o.medStock = Math.max(DEF.medStock, o.lowStock + 1);
    return o;
  }
  function set(sel, txt) { document.querySelectorAll(sel).forEach(function (n) { n.textContent = txt; }); }
  function apply() {
    var s = window.ERP_SETTINGS, ini = (s.userName.match(/\b\w/g) || ['A']).slice(0, 2).join('').toUpperCase();
    set('.logo-text,.logo b', s.company); set('.logo-sub,.logo small', s.tagline);
    set('.sb-uname,.foot b', s.userName); set('.sb-urole,.foot small', s.userRole); set('.sb-avatar,.av', ini);
    document.title = document.title.replace(/ERP Prototype/, s.company);
  }
  window.ERP_SETTINGS = load();
  window.ERP_DEFAULTS = DEF;
  window.ERP_APPLY = function () { window.ERP_SETTINGS = load(); apply(); };
  document.addEventListener('DOMContentLoaded', apply);
})();
