// E-FARM PRO · anonymous counting for the marketing site.
//
// What leaves the page: the event name, the page path, the language, a device
// class, a source class (facebook / whatsapp / google / direct) and a random
// id that lives in sessionStorage and dies with the tab.
//
// What never leaves the page: cookies (there are none), the full referrer URL,
// any query string, any identifier that survives the tab, anything typed in the
// contact form, and anything at all from localhost or a file:// page.
//
// Nothing here can break the page: every call is fire-and-forget, every error
// is swallowed, and a failed request looks exactly like a page with no tracking.

(function () {
  'use strict';

  var API = 'https://e-farmapro.vercel.app/api/track';
  var LIMIT = 1024;
  var EVENTS = ['visit', 'install_click', 'signup_click', 'login_click', 'plan_view', 'faq_open'];

  function isLocal() {
    try {
      var h = location.hostname || '';
      return location.protocol === 'file:' ||
        h === 'localhost' || h === '127.0.0.1' || h === '0.0.0.0' ||
        h === '::1' || h === '[::1]' || /\.local$/.test(h);
    } catch (e) { return true; }
  }

  if (isLocal()) return;

  function session() {
    try {
      var key = 'efarm.sid';
      var id = sessionStorage.getItem(key);
      if (id) return id;
      var raw = '';
      if (window.crypto && window.crypto.randomUUID) {
        raw = String(window.crypto.randomUUID()).replace(/-/g, '');
      } else if (window.crypto && window.crypto.getRandomValues) {
        var bytes = new Uint8Array(6);
        window.crypto.getRandomValues(bytes);
        for (var i = 0; i < bytes.length; i += 1) raw += ('0' + bytes[i].toString(16)).slice(-2);
      } else {
        raw = String(Date.now()) + Math.random().toString(16).slice(2);
      }
      id = raw.slice(0, 10);
      sessionStorage.setItem(key, id);
      return id;
    } catch (e) { return 'unknown'; }
  }

  function device() {
    var ua = navigator.userAgent || '';
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) return 'tablet';
    if (/Android/i.test(ua) && !/Mobile/i.test(ua)) return 'tablet';
    if (/iPhone|iPod|Android|Windows Phone|Mobile/i.test(ua)) return 'mobile';
    return (window.innerWidth || 0) < 620 ? 'mobile' : 'desktop';
  }

  // Only the class, never the address the person came from.
  function source() {
    var ref = '';
    try { ref = document.referrer || ''; } catch (e) { return 'direct'; }
    if (!ref) return 'direct';
    var host = '';
    try { host = new URL(ref).hostname.toLowerCase(); } catch (e) { return 'direct'; }
    if (/(^|\.)(facebook\.com|fb\.com|fb\.me|m\.facebook\.com|l\.facebook\.com)$/.test(host)) return 'facebook';
    if (/(^|\.)(wa\.me|whatsapp\.com|web\.whatsapp\.com)$/.test(host)) return 'whatsapp';
    if (/(^|\.)google\.[a-z.]{2,}$/.test(host)) return 'google';
    return 'direct';
  }

  function page() {
    try {
      var p = location.pathname || '/';
      if (p === '/index.html') p = '/';
      return p.slice(0, 60);
    } catch (e) { return '/'; }
  }

  var LANG = (function () {
    try {
      var l = (document.documentElement.getAttribute('lang') || 'ar').slice(0, 2).toLowerCase();
      return /^(ar|fr|en)$/.test(l) ? l : 'ar';
    } catch (e) { return 'ar'; }
  })();

  function send(event) {
    try {
      if (EVENTS.indexOf(event) === -1) return;
      var body = JSON.stringify({
        event: event,
        page: page(),
        lang: LANG,
        device: device(),
        source: source(),
        session: session()
      });
      if (body.length > LIMIT) return;
      var req = fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
        mode: 'cors',
        credentials: 'omit',
        keepalive: true
      });
      if (req && typeof req.catch === 'function') req.catch(function () {});
    } catch (e) { /* a counter never breaks a page */ }
  }

  function wire() {
    try {
      // One listener for every button and link that means something.
      document.addEventListener('click', function (event) {
        var el = event.target && event.target.closest
          ? event.target.closest('[data-track],[data-install]')
          : null;
        if (!el) return;
        var name = el.getAttribute('data-track');
        if (!name && el.hasAttribute('data-install')) name = 'install_click';
        if (name) send(name);
      }, true);

      // The plans section seen once.
      var plans = document.getElementById('plans');
      if (plans && 'IntersectionObserver' in window) {
        var seen = false;
        var io = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i += 1) {
            if (entries[i].isIntersecting && !seen) {
              seen = true;
              send('plan_view');
              io.disconnect();
              return;
            }
          }
        }, { threshold: 0.35 });
        io.observe(plans);
      }

      // A question opened in the FAQ.
      document.addEventListener('toggle', function (event) {
        var t = event.target;
        if (t && t.tagName === 'DETAILS' && t.open && t.closest && t.closest('.faq')) {
          send('faq_open');
        }
      }, true);
    } catch (e) { /* nothing here is load-bearing */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }
  send('visit');
})();
