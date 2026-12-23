/* E-FARM PRO marketing site */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile nav ---------- */
  var nav = document.querySelector(".nav");
  var toggle = document.getElementById("navToggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
    document.querySelectorAll("#navLinks a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- hero phone rotation ---------- */
  var shots = document.querySelectorAll("#heroPhone .phone__shot");
  if (shots.length > 1 && !reduce) {
    var i = 0;
    setInterval(function () {
      shots[i].classList.remove("is-active");
      i = (i + 1) % shots.length;
      shots[i].classList.add("is-active");
    }, 4500);
  }

  /* ---------- map plots ---------- */
  var plots = [
    { name: "القطعة 1 · الزيتون", area: "5 هكتارات", kind: "بور", crop: "زيتون", op: "حرث، 12 نوفمبر" },
    { name: "القطعة 2 · الفصة", area: "2 هكتار", kind: "مسقية", crop: "فصة", op: "سقي، 18 نوفمبر" },
    { name: "القطعة 3 · القمح الصلب", area: "3 هكتارات", kind: "بور", crop: "قمح صلب", op: "بذر، 2 دجنبر" },
    { name: "القطعة 4 · القطاني", area: "1.5 هكتار", kind: "مسقية", crop: "فول", op: "رش، 20 دجنبر" }
  ];
  var plotEls = document.querySelectorAll(".plot");
  var plotName = document.getElementById("plotName");
  var plotArea = document.getElementById("plotArea");
  var plotKind = document.getElementById("plotKind");
  var plotCrop = document.getElementById("plotCrop");
  var plotOp = document.getElementById("plotOp");
  var plotNote = document.getElementById("plotNote");
  function setPlot(n) {
    var p = plots[n];
    plotEls.forEach(function (el) {
      var on = el.dataset.plot === String(n);
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
    plotName.textContent = p.name;
    plotArea.textContent = p.area;
    plotKind.textContent = p.kind;
    plotCrop.textContent = p.crop;
    plotOp.textContent = p.op;
    plotNote.textContent = "هكذا تُسجَّل القطعة في التطبيق: الاسم والمساحة والمحصول والعمليات. الأرقام هنا توضيحية.";
  }
  plotEls.forEach(function (el) {
    el.setAttribute("role", "button");
    el.addEventListener("click", function () { setPlot(el.dataset.plot); });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setPlot(el.dataset.plot);
      }
    });
  });

  /* ---------- video placeholders ---------- */
  document.querySelectorAll(".video__frame").forEach(function (frame) {
    var video = frame.querySelector("video");
    if (!video) return;
    var src = video.getAttribute("data-src");
    if (src) {
      var source = document.createElement("source");
      source.src = src;
      source.type = "video/mp4";
      video.appendChild(source);
      video.setAttribute("controls", "controls");
      frame.classList.add("is-ready");
    }
    video.addEventListener("click", function () {
      if (!frame.classList.contains("is-ready")) {
        /* no file yet: keep the honest placeholder */
        return;
      }
    });
  });

  /* ---------- year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

/* ===== حياة الصفحة: عدّاد، كشف عند الظهور، پارالاكس خفيف ===== */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window)) return;

  /* الأرقام تعدّ عند الظهور */
  var stats = document.querySelectorAll(".stats b");
  function countUp(el) {
    var raw = el.textContent.trim();
    var target = parseInt(raw, 10);
    if (isNaN(target) || reduce) return;
    var start = null, dur = 1100, done = false;
    el.textContent = "0";
    setTimeout(function () { done = true; el.textContent = raw; }, dur + 400);
    function step(ts) {
      if (done) return;
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = raw;
    }
    requestAnimationFrame(step);
  }
  var ioNum = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { countUp(e.target); ioNum.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  Array.prototype.forEach.call(stats, function (el) { ioNum.observe(el); });

  /* الرسوم تنمو عند الظهور */
  var ioChart = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-live"); ioChart.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  Array.prototype.forEach.call(document.querySelectorAll(".chart-card, .dash__charts"), function (el) { ioChart.observe(el); });

  /* بطاقات الأقسام تدخل بلطف */
  var revealables = document.querySelectorAll(".card, .plan, .chart-card, .shot-card, .faq details");
  if (!reduce) {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add("reveal"); });
    var ioRev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); ioRev.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(revealables, function (el) { ioRev.observe(el); });
  }

  /* پارالاكس طبقات المشهد */
  var scene = document.querySelector(".scene");
  if (scene && !reduce) {
    var far = scene.querySelector(".layer--far"),
        mid = scene.querySelector(".layer--mid"),
        near = scene.querySelector(".layer--near"),
        raf = null, visible = false;
    function paint() {
      raf = null;
      var r = scene.getBoundingClientRect();
      var p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight));
      if (far) far.style.transform = "translateY(" + (p * -10).toFixed(2) + "px)";
      if (mid) mid.style.transform = "translateY(" + (p * -18).toFixed(2) + "px)";
      if (near) near.style.transform = "translateY(" + (p * -26).toFixed(2) + "px)";
    }
    function onScroll() { if (visible && !raf) raf = requestAnimationFrame(paint); }
    var ioScene = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) onScroll();
    }, { threshold: 0 });
    ioScene.observe(scene);
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();

/* ---------- inquiry form: the one place that really sends ---------- */
(function () {
  var form = document.getElementById("inquiryForm");
  if (!form) return;
  var status = document.getElementById("inquiryStatus");
  var fallback = document.getElementById("inquiryFallback");
  var copyBtn = document.getElementById("inquiryCopy");
  var API = "https://e-farmapro.vercel.app/api/inquiry";
  var LINK = /(https?:\/\/|www\.|\.com|t\.me)/i;
  var EMAIL = /^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  function say(t) { if (status) status.textContent = t; }
  function val(n) { var f = form.elements[n]; return f ? String(f.value || "").trim() : ""; }

  function asText() {
    var l = ["الاسم: " + val("name"), "الهاتف: " + val("phone"), "البريد: " + val("email")];
    if (val("farm_size")) l.push("حجم الضيعة: " + val("farm_size"));
    if (val("region")) l.push("الجهة: " + val("region"));
    return l.join("\n") + "\n\n" + val("message");
  }

  function failed(why) {
    say(why + " رسالتك مازالت مكتوبة في الخانات فوق. جرّب مرة أخرى، أو أرسلها من داخل التطبيق، أو اكتب لنا على hakimhajji03@gmail.com.");
    if (fallback) fallback.hidden = false;
  }

  function legacyCopy(text) {
    var a = document.createElement("textarea");
    a.value = text; a.setAttribute("readonly", "");
    a.style.position = "fixed"; a.style.top = "-1000px";
    document.body.appendChild(a); a.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(a);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = asText(), settled = false;
      function finish(fn) { return function () { if (settled) return; settled = true; fn(); }; }
      var done = finish(function () { say("نُسخ نص رسالتك. الصقه في شاشة «أبلغ عن مشكلة» داخل التطبيق."); });
      var manual = finish(function () { say("تعذّر النسخ من المتصفح. اختر النص من الخانات وانسخه بيدك."); });
      function second() { if (legacyCopy(text)) done(); else manual(); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        setTimeout(function () { if (!settled) second(); }, 1200);
        navigator.clipboard.writeText(text).then(done, second);
      } else { second(); }
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = val("name"), phone = val("phone"), email = val("email"), message = val("message");
    if (!name) { say("اكتب اسمك."); if (form.elements.name) form.elements.name.focus(); return; }
    if (phone.replace(/\D/g, "").length < 8) { say("اكتب رقم هاتف صحيحاً (8 أرقام على الأقل)."); if (form.elements.phone) form.elements.phone.focus(); return; }
    if (!EMAIL.test(email)) { say("اكتب بريداً إلكترونياً صحيحاً."); if (form.elements.email) form.elements.email.focus(); return; }
    if (!message) { say("اكتب سؤالك."); if (form.elements.message) form.elements.message.focus(); return; }
    if (LINK.test(name) || LINK.test(message)) { say("لا يمكن إضافة روابط."); return; }

    var btn = form.querySelector('button[type="submit"]');
    var label = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "يتم الإرسال…"; }
    if (fallback) fallback.hidden = true;
    say("يتم الإرسال…");

    var body = JSON.stringify({
      name: name, phone: phone, email: email, message: message,
      farm_size: val("farm_size"), region: val("region"), website: val("website")
    });

    var stop = null, timer = null;
    if (window.AbortController) { stop = new AbortController(); timer = setTimeout(function () { stop.abort(); }, 20000); }

    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "omit",
      body: body,
      signal: stop ? stop.signal : undefined
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      if (r && (r.status === 204 || r.ok)) {
        say("وصلنا طلبك، وسنتصل بك في أقرب وقت. شكراً.");
        if (fallback) fallback.hidden = true;
        form.reset();
      } else if (r && r.status === 429) {
        failed("وصلتنا رسائل كثيرة من نفس الاتصال في وقت قصير.");
      } else {
        failed("تعذّر الإرسال الآن.");
      }
    }).catch(function () {
      if (timer) clearTimeout(timer);
      failed("تعذّر الاتصال بالخادم.");
    }).then(function () {
      if (btn) { btn.disabled = false; btn.textContent = label; }
    });
  });
})();

/* ---------- contact form: copies the words, opens the app ---------- */
(function () {
  var form = document.getElementById("contactForm");
  if (!form) return;
  var status = document.getElementById("contactStatus");
  function say(t) { if (status) status.textContent = t; }
  function val(n) { var f = form.elements[n]; return f ? String(f.value || "").trim() : ""; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = val("name"), contact = val("contact"), message = val("message");
    if (!name) { say("اكتب اسمك."); return; }
    if (!contact) { say("اكتب بريدك أو رقم هاتفك."); return; }
    if (!message) { say("اكتب رسالتك."); return; }
    var text = "الاسم: " + name + "\nوسيلة الاتصال: " + contact + "\n\n" + message;
    function open() {
      window.open("https://e-farmapro.vercel.app/#/feedback", "_blank", "noopener");
      say("نُسخ نص رسالتك وفُتحت شاشة «أبلغ عن مشكلة». الصقه هناك وأرسله.");
    }
    function manual() { say("تعذّر النسخ. اختر النص من الخانات وانسخه بيدك، ثم أرسله من «أبلغ عن مشكلة» داخل التطبيق."); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(open, function () {
        var a = document.createElement("textarea");
        a.value = text; a.style.position = "fixed"; a.style.top = "-1000px";
        document.body.appendChild(a); a.select();
        var ok = false; try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
        document.body.removeChild(a);
        if (ok) open(); else manual();
      });
    } else {
      var a = document.createElement("textarea");
      a.value = text; a.style.position = "fixed"; a.style.top = "-1000px";
      document.body.appendChild(a); a.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      document.body.removeChild(a);
      if (ok) open(); else manual();
    }
  });
})();
