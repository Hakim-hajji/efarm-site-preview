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

  /* ---------- problems ---------- */
  var problems = [
    {
      t: "ضياع معلومات الأراضي والقطع",
      d: "كل قطعة لها سجل في شاشة الأرض والمحاصيل: اسمها ومساحتها ونوع سقيها ومحصولها، مع المصروف والمدخول والربح محسوباً لكل قطعة. وتُرسم حدود القطعة على صور القمر الصناعي فتبقى معروفة عندك وعند العامل.",
      s: "الشاشة: الأرض والمحاصيل · خريطة الضيعة"
    },
    {
      t: "نسيان العمليات الزراعية",
      d: "التقويم الزراعي يسجّل مواعيد الحرث والسقي والرش والحصاد، وكل سطر فيه يُنشئ مهمة لعضو بتاريخ وأولوية، فتظهر في القائمة أو التقويم وتُبيَّن المتأخرة.",
      s: "الشاشة: الأرض والمحاصيل ← التقويم الزراعي · المهام"
    },
    {
      t: "صعوبة تتبع المحاصيل",
      d: "المحصول يُربط بالقطعة، وتُسجَّل عليه العمليات والحصاد، ويُحسب الربح لكل قطعة من المصروف والمدخول المسجَّلين، لا من التقدير.",
      s: "الشاشة: الأرض والمحاصيل"
    },
    {
      t: "فوضى الأمراض والعلاجات",
      d: "الدواء والجرعة ومن أعطاه، مع فترة سحب اللحم والحليب وموعد اللقاح القادم. وكل ما دخل فترة السحب يظهر في «يحتاج انتباهك»، والتطبيق يمنع بيع الحليب أو اللحم قبل نهايتها. وأمراض المحاصيل تُسجَّل على القطعة مع العلاج وثمنه.",
      s: "الشاشة: الأدوية والتحصينات · الأمراض والآفات"
    },
    {
      t: "ضياع سجلات الحيوانات والولادات",
      d: "لكل رأس بطاقة واحدة، والترقيم يتبع الأم: مولود النعجة 4 يصير 4.2 ثم 4.3. والولادات تُسجَّل بالأم والمولود، والولادات المتوقعة تنبّه قبل الموعد وتخرج من اللائحة وحدها حين تُسجَّل الولادة.",
      s: "الشاشة: بطاقة الرأس · الولادات · الولادات المتوقعة"
    },
    {
      t: "عدم ضبط الأعلاف والمخزون",
      d: "الإطعام يسجّل ما أكلته الضيعة بالكيلوغرام أو الطن أو الشكارة أو البالة، ويُنقص المسجَّل من المخزون. ولكل صنف حد أدنى وتنبيه عند الوصول إليه.",
      s: "الشاشة: الإطعام · الحسابات ← المخزون"
    },
    {
      t: "صعوبة معرفة المصاريف والمداخيل",
      d: "خمس شاشات تحت الحسابات: المبيعات والمشتريات والكريدي والمصاريف والمخزون. وكل بيعة أو شراء له أداء: نقداً، أو بالكريدي مع المبلغ المتبقي وزر «تم الأداء».",
      s: "الشاشة: الحسابات"
    },
    {
      t: "صعوبة إعداد التقارير",
      d: "تسعة تقارير، ولكل واحد مدة وتضييق بالمجموعة أو النوع أو الرأس، مع عرض وطباعة وتنزيل CSV وPDF. ومعه تقرير شامل للمقاييس وتقرير شهري مكتوب.",
      s: "الشاشة: مركز التقارير"
    },
    {
      t: "تشتت المعلومات بين الدفاتر والملفات",
      d: "سجل واحد للضيعة: الرؤوس والأرض والصحة والتغذية والحسابات. وكل تسجيل يحمل تاريخه واسم من سجّله، ويظهر في سجل التغييرات حيث يمكن تصحيحه أو إلغاؤه.",
      s: "الشاشة: سجل التغييرات · التغييرات"
    }
  ];
  var probBtns = document.querySelectorAll(".prob");
  var probTitle = document.getElementById("probTitle");
  var probText = document.getElementById("probText");
  var probScreen = document.getElementById("probScreen");
  var probPanel = document.getElementById("probPanel");
  function setProblem(n) {
    probBtns.forEach(function (b) {
      var on = b.dataset.prob === String(n);
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (probPanel) probPanel.setAttribute("aria-labelledby", "prob-tab-" + n);
    if (probTitle) probTitle.textContent = problems[n].t;
    if (probText) probText.textContent = problems[n].d;
    if (probScreen) probScreen.textContent = problems[n].s;
  }
  probBtns.forEach(function (b) {
    b.addEventListener("click", function () { setProblem(b.dataset.prob); });
  });

  /* ---------- land tabs ---------- */
  var landData = [
    {
      t: "القطع والمحاصيل",
      d: "كل قطعة سطر: اسمها، مساحتها، نوع سقيها (مسقية أو بور)، ومحصولها. وفوق القطع ملخّص الضيعة: عدد القطع، والمساحة الكلية، والمصروف، والمدخول، والربح.",
      l: ["تسجيل المحصول المرتبط بكل قطعة.", "متابعة العمليات الزراعية والحصاد.", "حساب المصروف والمدخول والربح لكل قطعة."],
      n: "الشاشة: الأرض والمحاصيل."
    },
    {
      t: "العمليات والحصاد",
      d: "كل عملية على القطعة تُسجَّل بتاريخها ونوعها، والحصاد يُسجَّل بالكمية، فيُبنى من السجلات ربح القطعة بدل الحساب اليدوي في دفتر.",
      l: ["تسجيل العمليات الزراعية لكل قطعة.", "تسجيل الحصاد وربطه بالمحصول.", "المصروف والمدخول والربح محسوبان من السجلات."],
      n: "الشاشة: الأرض والمحاصيل ← القطعة."
    },
    {
      t: "الأمراض والآفات",
      d: "إصابة المحصول تُسجَّل على القطعة: ما ظهر فيها، والعلاج المستعمل، وثمنه، فتعرف كم كلّفتك كل إصابة ونتيجتها.",
      l: ["تسجيل الحالة على القطعة.", "العلاج وثمنه.", "سجل يعود إليه عند تكرار الإصابة."],
      n: "الشاشة: الأرض والمحاصيل ← الأمراض والآفات."
    },
    {
      t: "المخزون الزراعي",
      d: "البذور والأسمدة والمبيدات: ما دخل وما خرج، وحدّ أدنى لكل مادة، وتنبيه عند الوصول إليه.",
      l: ["مادة جديدة بحدّها الأدنى.", "حركات الدخول والخروج.", "تنبيه عند النزول تحت الحد."],
      n: "الشاشة: الأرض والمحاصيل ← المخزون الزراعي."
    },
    {
      t: "التقويم الزراعي",
      d: "مواعيد الحرث والسقي والرش والحصاد، وكل سطر فيه يُنشئ مهمة لعضو بتاريخ وأولوية وتكرار.",
      l: ["مواعيد لكل قطعة.", "كل سطر يُنشئ مهمة.", "المهام المتأخرة تظهر في القائمة والتقويم."],
      n: "الشاشة: الأرض والمحاصيل ← التقويم الزراعي."
    }
  ];
  var landBtns = document.querySelectorAll(".ltab");
  var landTitle = document.getElementById("landTitle");
  var landText = document.getElementById("landText");
  var landList = document.getElementById("landList");
  var landNote = document.getElementById("landNote");
  var landPanel = document.getElementById("landPanel");
  function setLand(n) {
    landBtns.forEach(function (b) {
      var on = b.dataset.land === String(n);
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (landPanel) landPanel.setAttribute("aria-labelledby", "ltab-" + n);
    landTitle.textContent = landData[n].t;
    landText.textContent = landData[n].d;
    landNote.textContent = landData[n].n;
    landList.innerHTML = "";
    landData[n].l.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      landList.appendChild(li);
    });
  }
  landBtns.forEach(function (b) {
    b.addEventListener("click", function () { setLand(b.dataset.land); });
  });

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

  /* ---------- day timeline ---------- */
  var dayData = [
    { t: "الصباح: تفقد القطيع", d: "افتح المساعد أو التغييرات لترى ما يحتاج انتباهك اليوم: دواء داخل فترة السحب، لقاح مستحق، مخزون تحت الحد، وولادة قريبة. ثم افتح المجموعة وتفقد الرؤوس.", s: "الشاشة: المساعد · المجموعات", img: "img/shots/assistant.webp", alt: "شاشة المساعد: ما يحتاج انتباهك اليوم" },
    { t: "بداية النهار: الأراضي والمحاصيل", d: "افتح الأرض والمحاصيل لترى القطع ومحاصيلها، ومواعيد التقويم الزراعي لليوم: حرث أو سقي أو رش أو حصاد.", s: "الشاشة: الأرض والمحاصيل · التقويم الزراعي", img: "img/shots/land.webp", alt: "شاشة الأرض والمحاصيل: القطع والمحاصيل والربح" },
    { t: "منتصف النهار: تسجيل العمليات", d: "سجّل ما تم في القطعة، أو أضف رؤوساً جديدة بالجملة إن وصلت دفعة: بالعدد أو بلصق قائمة أو بملف، مع معاينة قبل الحفظ.", s: "الشاشة: إدخال رؤوس بالجملة · بطاقة الرأس", img: "img/shots/bulk.webp", alt: "شاشة الإدخال بالجملة مع المعاينة قبل الحفظ" },
    { t: "بعد الظهر: العلف والمخزون", d: "من الإطعام سجّل ما أُعطي للقطيع أو للمجموعة أو للرأس، فيُنقص من المخزون ويُحسب في تقرير العلف. وتخطيط التغذية يحسب المادة الجافة اليومية.", s: "الشاشة: الإطعام · تخطيط التغذية · المخزون", img: "img/shots/group-sheep.webp", alt: "مجموعة الأغنام: عدادات المجموعة وأزرار التقارير" },
    { t: "نهاية النهار: المال والعمليات", d: "من الحسابات سجّل البيعة أو الشراء، نقداً أو بالكريدي، وسجّل المصروف إن كان اليوم فيه أجرة أو فاتورة.", s: "الشاشة: الحسابات: المبيعات والمشتريات والمصاريف", img: "img/shots/sales.webp", alt: "شاشة الحسابات: المبيعات والمدى والأداء" },
    { t: "المساء: الحصيلة والتقارير", d: "افتح تقرير النشاط لترى حصيلة اليوم: ما سُجّل، وما بيع، وما نفق، وما بقي في المخزون. ويمكن تنزيل التقرير أو طباعته.", s: "الشاشة: مركز التقارير", img: "img/shots/reports.webp", alt: "شاشة مركز التقارير: نوع التقرير والمدة وأزرار العرض والتنزيل" }
  ];
  var dayBtns = document.querySelectorAll(".dtime");
  var dayTitle = document.getElementById("dayTitle");
  var dayText = document.getElementById("dayText");
  var dayScreen = document.getElementById("dayScreen");
  var dayImg = document.getElementById("dayImg");
  var dayPanel = document.getElementById("dayPanel");
  function setDay(n) {
    dayBtns.forEach(function (b) {
      var on = b.dataset.day === String(n);
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    var d = dayData[n];
    if (dayPanel) dayPanel.setAttribute("aria-labelledby", "dtab-" + n);
    dayTitle.textContent = d.t;
    dayText.textContent = d.d;
    dayScreen.textContent = d.s;
    if (dayImg) { dayImg.src = d.img; dayImg.alt = d.alt; }
  }
  dayBtns.forEach(function (b) {
    b.addEventListener("click", function () { setDay(b.dataset.day); });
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
