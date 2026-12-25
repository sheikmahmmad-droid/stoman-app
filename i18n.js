(function () {
  var KEY = "stoman_lang";
  var VALID = ["ps", "ur", "ar", "en"];

  var DICT = {
       "• فرضونه:": { ur: "• فرائض:", ar: "• الفرائض:", en: "• Fard:" },
    "فرضونه:": { ur: "فرائض:", ar: "الفرائض:", en: "Fard:" },
    "احرام (نیت او تلبیه) او د بیت الله طواف (لږ تر لږه څلور چکره فرض، او اووه چکره پوره کول واجب دي).": {
      ur: "احرام (نیت اور تلبیہ) اور بیت اللہ کا طواف (کم از کم چار چکر فرض اور سات چکر مکمل کرنا واجب ہے)۔",
      ar: "الإحرام (النية والتلبية) والطواف بالبيت (أربعة أشواط فرض، وإتمام السبعة واجب).",
      en: "Ihram (intention & Talbiyah) and Tawaf of the Kaaba (four circuits are Fard; completing seven is Wajib)."
    },
    "• واجبات:": { ur: "• واجبات:", ar: "• الواجبات:", en: "• Wajib:" },
    "واجبات:": { ur: "واجبات:", ar: "الواجبات:", en: "Wajib:" },
    "د صفا او مروه تر منځ اووه چکره سعی کول، او سر خرییل (حلق) یا ویښتان لنډول (قصر).": {
      ur: "صفا اور مروہ کے درمیان سات چکر سعی کرنا، اور سر منڈوانا (حلق) یا بال کٹوانا (قصر)۔",
      ar: "السعي سبعة أشواط بين الصفا والمروة، والحلق أو التقصير.",
      en: "Seven circuits of Sa'i between Safa and Marwah, and shaving (Halq) or trimming the hair (Qasr)."
    },  
    "د لمانځه زده‌کړه": {
      ur: "نماز کی تعلیم",
      ar: "تعليم الصلاة",
      en: "Prayer Learning"
    },
    "د اودس، غسل، تیمم او لمانځه لارښود": {
      ur: "وضو، غسل، تیمم اور نماز گائیڈ",
      ar: "دليل الوضوء والغسل والتيمم والصلاة",
      en: "Wudu, Ghusl, Tayammum & Prayer Guide"
    },
    "د جنازې لمونځ، دعاوې او تدفین": {
      ur: "نمازِ جنازہ، دعائیں اور تدفین",
      ar: "صلاة الجنازة والأدعية والدفن",
      en: "Janazah Prayer, Duas & Burial"
    },
    "د حج او عمرې بشپړ لارښود": {
      ur: "حج اور عمرہ کی مکمل گائیڈ",
      ar: "الدليل الشامل للحج والعمرة",
      en: "Complete Hajj & Umrah Guide"
    },
    "د لمانځه او روژې وختونه": {
      ur: "نماز اور روزے کے اوقات",
      ar: "مواقيت الصلاة والصيام",
      en: "Prayer & Fasting Times"
    },
    "تفهم التفاسیر": {
      ur: "تفہیم التفاسیر",
      ar: "تفهيم التفاسير",
      en: "Tafheem-ul-Tafasir"
    },
    "تفهیم التفاسیر": {
      ur: "تفہیم التفاسیر",
      ar: "تفهيم التفاسير",
      en: "Tafheem-ul-Tafasir"
    },
    "شرعي دمونه": {
      ur: "شرعی دم اور رقیہ",
      ar: "الرقية الشرعية",
      en: "Islamic Ruqyah"
    },
    "کتابتون، دعاوې، قبله او درې جنتریانې": {
      ur: "لائبریری، دعائیں، قبلہ اور تین کیلنڈر",
      ar: "المكتبة والأدعية والقبلة والتقاويم الثلاثة",
      en: "Library, Duas, Qibla & 3 Calendars"
    },
    "د جوړوونکي په اړه، عکسونه او اړیکه": {
      ur: "تیار کنندہ کا تعارف، تصاویر اور رابطہ",
      ar: "عن المطور والصور والتواصل",
      en: "About Developer, Photos & Contact"
    },

    "ستومان": { ur: "ستومان", ar: "ستومان", en: "Stoman" },
    "ساعت": { ur: "گھڑی", ar: "الساعة", en: "Clock" },
    "پورټل": { ur: "پورٹل", ar: "البوابة", en: "Portal" },
    "د ساعت پاڼه": { ur: "گھڑی کا صفحہ", ar: "صفحة الساعة", en: "Clock Page" },
    "موضوع، کتاب یا وسیله ولټوئ...": {
      ur: "موضوع، کتاب یا سہولت تلاش کریں...",
      ar: "ابحث عن موضوع أو كتاب أو أداة...",
      en: "Search topic, book, or tool..."
    },
    "د شیخ محمد ستومان اسلامي اپلیکېشن": {
      ur: "شیخ محمد ستومان اسلامی ایپلیکیشن",
      ar: "تطبيق الشيخ محمد ستومان الإسلامي",
      en: "Sheikh Mohammad Stoman Islamic App"
    },
    "ستومان اسلامي اپلیکېشن": {
      ur: "ستومان اسلامی ایپلیکیشن",
      ar: "تطبيق ستومان الإسلامي",
      en: "Stoman Islamic App"
    },
    "قرآن کریم · پښتو ژباړه": {
      ur: "قرآن کریم · اردو ترجمہ",
      ar: "القرآن الكريم · التفسير والترجمة",
      en: "Holy Quran · Translation"
    },
    "قرآن کریم، تفسیر او ترجمه": {
      ur: "قرآن کریم، تفسیر اور ترجمہ",
      ar: "القرآن الكريم والتفسير والترجمة",
      en: "Holy Quran, Tafsir & Translation"
    },
    "د میراث اسانه وېش": {
      ur: "وراثت کی آسان تقسیم",
      ar: "القسمة الميسرة للميراث",
      en: "Easy Inheritance Calculator"
    },
    "د زکات اسانه حسابګر": {
      ur: "زکوٰۃ کا آسان حساب",
      ar: "حاسبة الزكاة الميسرة",
      en: "Easy Zakat Calculator"
    },
    "د ورځې پیغام او روژه": {
      ur: "آج کا پیغام اور روزہ",
      ar: "رسالة اليوم والصيام",
      en: "Daily Message & Fasting"
    },
    "د قضایي لمونځونو او روژو شمېرګر": {
      ur: "قضا نمازوں اور روزوں کا شمار",
      ar: "عداد الصلوات والصيام الفائتة",
      en: "Missed Prayers & Fasts Tracker"
    },
    "د الله تعالی ۹۹ نومونه": {
      ur: "اللہ تعالیٰ کے 99 نام",
      ar: "أسماء الله الحسنى",
      en: "99 Names of Allah"
    },
    "د سهار او ماښام اذکار": {
      ur: "صبح و شام کے اذکار",
      ar: "أذكار الصباح والمساء",
      en: "Morning & Evening Adhkar"
    },
    "د سهار او ماښام اذکار او لمونځ": {
      ur: "صبح و شام کے اذکار اور نماز",
      ar: "أذكار الصباح والمساء والصلاة",
      en: "Adhkar & Prayer Guide"
    },
    "تسبیح شمېرګر": {
      ur: "تسبیح کاؤنٹر",
      ar: "عداد التسبيح",
      en: "Tasbih Counter"
    },
    "د عبادت تعقیب او تسبیح": {
      ur: "عبادت ٹریکر اور تسبیح",
      ar: "متابعة العبادات والتسبيح",
      en: "Worship Tracker & Tasbih"
    },
    "مکه او مدینه په ژوندۍ بڼه": {
      ur: "مکہ اور مدینہ براہِ راست",
      ar: "بث مباشر لمكة والمدينة",
      en: "Makkah & Madinah Live"
    },
    "مکه مکرمه په ژوندۍ بڼه": {
      ur: "مکہ مکرمہ براہِ راست",
      ar: "مكة المكرمة بث مباشر",
      en: "Makkah Live Stream"
    },
    "مدینه منوره په ژوندۍ بڼه": {
      ur: "مدینہ منورہ براہِ راست",
      ar: "المدينة المنورة بث مباشر",
      en: "Madinah Live Stream"
    },
    "د هوا حالات": {
      ur: "موسم کا حال",
      ar: "حالة الطقس",
      en: "Weather Forecast"
    },
    "د هوا حالات او د لمانځه وختونه": {
      ur: "موسم اور نماز کے اوقات",
      ar: "الطقس ومواقيت الصلاة",
      en: "Weather & Prayer Times"
    },
    "انځوریز کارت": { ur: "تصویری کارڈ", ar: "بطاقة دعوية", en: "Image Card" },
    "د عبادت تعقیب": { ur: "عبادت ٹریکر", ar: "متابعة العبادات", en: "Worship Tracker" },
    "د ماشومانو زده‌کړه": { ur: "بچوں کی تعلیم", ar: "تعليم الأطفال", en: "Kids Learning" },
    "اپلیکېشن شریکول": { ur: "ایپ شیئر کریں", ar: "مشاركة التطبيق", en: "Share App" },
    "د حج او عمرې لارښود": { ur: "حج اور عمرہ گائیڈ", ar: "دليل الحج والعمرة", en: "Hajj & Umrah Guide" },
    "د جنازې لمونځ او آداب": { ur: "نمازِ جنازہ اور آداب", ar: "صلاة الجنازة وآدابها", en: "Janazah Prayer & Etiquette" },
    "د طهارت او لمانځه لارښود": { ur: "طہارت اور نماز گائیڈ", ar: "دليل الطهارة والصلاة", en: "Purification & Prayer Guide" },
    "د لمانځه بشپړه زده‌کړه": { ur: "نماز کی مکمل تعلیم", ar: "تعليم الصلاة الكامل", en: "Complete Prayer Guide" },
    "دیني څېړونکی": { ur: "دینی محقق", ar: "الباحث الشرعي", en: "Islamic Researcher" },
    "دیني پوښتنې": { ur: "دینی سوالات", ar: "أسئلة دينية", en: "Islamic Quiz" },
    "دیني پوښتنې او ځوابونه": { ur: "دینی سوالات اور جوابات", ar: "أسئلة وأجوبة دينية", en: "Islamic Quiz" },
    "۱. د بازار نرخ او نصاب (په پاکستانیو روپیو یا ستاسو اسعارو)": {
      ur: "1. بازار کا نرخ اور نصاب (پاکستانی روپے یا آپ کی کرنسی میں)",
      ar: "1. سعر السوق والنصاب (بالروبية الباكستانية أو عملتك)",
      en: "1. Market Rate & Nisab (PKR or Your Currency)"
    },
    "د نصاب معیار (حنفي)": { ur: "نصاب کا معیار (حنفی)", ar: "معيار النصاب (حنفي)", en: "Nisab Standard (Hanafi)" },
    "د ۱ ګرام سرو زرو نرخ": { ur: "1 گرام سونے کا نرخ", ar: "سعر جرام الذهب", en: "Gold Price per Gram" },
    "د ۱ ګرام سپینو زرو نرخ": { ur: "1 گرام چاندی کا نرخ", ar: "سعر جرام الفضة", en: "Silver Price per Gram" },
    "۲. ستاسو شتمني او پورونه": { ur: "2. آپ کا مال اور قرضے", ar: "2. أموالك وديونك", en: "2. Your Assets & Debts" },
    "نغدې پیسې او بانک بیلانس": { ur: "نقد رقم اور بینک بیلنس", ar: "النقد ورصيد البنك", en: "Cash & Bank Balance" },
    "سره زر (په ګرامونو)": { ur: "سونا (گرام میں)", ar: "الذهب (بالجرام)", en: "Gold (in grams)" },
    "سپین زر (په ګرامونو)": { ur: "چاندی (گرام میں)", ar: "الفضة (بالجرام)", en: "Silver (in grams)" },
    "د سوداګرۍ مال او باوري طلب": { ur: "تجارتی مال اور قابلِ وصول رقم", ar: "عروض التجارة والديون المرجوة", en: "Trade Goods & Receivables" },
    "فوري پورونه (منفي کېږي)": { ur: "فوری واجب الادا قرضے (منفی ہوں گے)", ar: "الديون الحالة (تُخصم)", en: "Immediate Debts (Deducted)" },
    "زکات حساب کړئ": { ur: "زکوٰۃ کا حساب کریں", ar: "احسب الزكاة", en: "Calculate Zakat" },
    "د میراث شرعي وېش": { ur: "وراثت کی شرعی تقسیم", ar: "القسمة الشرعية للميراث", en: "Islamic Inheritance Division" },
    "۱. د قضایي لمونځونو حساب": { ur: "1. قضا نمازوں کا حساب", ar: "1. حساب الصلوات الفائتة", en: "1. Missed Prayers Count" },
    "۲. د قضایي روژو حساب": { ur: "2. قضا روزوں کا حساب", ar: "2. حساب الصيام الفائت", en: "2. Missed Fasts Count" },
    "ټول صفر کول": { ur: "سب صفر کریں", ar: "تصفير الكل", en: "Reset All" }
  };

  DICT["د قضايي لمونځونو او روژو شمېرګر"] = DICT["د قضایي لمونځونو او روژو شمېرګر"];
  DICT["د قضایي لمونځونو او روژو شميرګر"] = DICT["د قضایي لمونځونو او روژو شمېرګر"];

  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function mapCode(raw) {
    var s = (raw || "").toLowerCase().trim();
    if (s === "ps" || s === "pashto" || s.indexOf("پښتو") !== -1) return "ps";
    if (s === "ur" || s === "urdu" || s.indexOf("اردو") !== -1) return "ur";
    if (s === "ar" || s === "arabic" || s.indexOf("عرب") !== -1) return "ar";
    if (s === "en" || s === "english" || s.indexOf("english") !== -1) return "en";
    return "";
  }

  function detectClockLang() {
    var byAttr = mapCode(document.documentElement.lang);
    if (byAttr) return byAttr;
    var nodes = document.querySelectorAll("button, span, div, select");
    for (var i = 0; i < nodes.length; i++) {
      var t = norm(nodes[i].textContent).toUpperCase();
      if (t === "PS" || t === "UR" || t === "AR" || t === "EN") {
        return t.toLowerCase();
      }
    }
    return "";
  }

  function detectLang() {
    var fromClock = detectClockLang();
    if (fromClock && document.body && /Language|ژبه|زبان|اللغة/i.test(document.body.textContent || "")) {
      saveLang(fromClock);
        function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function mapCode(raw) {
    var s = (raw || "").toLowerCase().trim();
    if (s === "ps" || s === "pashto" || s.indexOf("پښتو") !== -1) return "ps";
    if (s === "ur" || s === "urdu" || s.indexOf("اردو") !== -1) return "ur";
    if (s === "ar" || s === "arabic" || s.indexOf("عرب") !== -1) return "ar";
    if (s === "en" || s === "english" || s.indexOf("english") !== -1) return "en";
    return "";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(KEY, lang);
      localStorage.setItem("lang", lang);
      localStorage.setItem("appLang", lang);
    } catch (e) {}
  }

  function detectLang() {
    try {
      var saved = mapCode(
        localStorage.getItem(KEY) ||
        localStorage.getItem("lang") ||
        localStorage.getItem("appLang") ||
        ""
      );
      if (VALID.indexOf(saved) !== -1) return saved;
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "";
        if (/lang/i.test(k)) {
          var v = mapCode(localStorage.getItem(k) || "");
          if (VALID.indexOf(v) !== -1) return v;
        }
      }
    } catch (e) {}
    return mapCode(document.documentElement.lang) || "ps";
  }

  function cleanKey(s) {
    return norm(s).replace(/^[•\-–—\s]+/, "").trim();
  }

  function lookupText(raw, lang) {
    if (lang === "ps") return raw;
    var hit = DICT[raw];
    if (!hit) {
      var ck = cleanKey(raw);
      hit = DICT[ck] || DICT["• " + ck];
    }
    return (hit && hit[lang]) ? hit[lang] : raw;
  }

  var busy = false;
  var currentLang = "ps";

  function translateDom(lang) {
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var p = node.parentNode;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE") continue;
      if (!node._stomanOrig) {
        var raw = norm(node.nodeValue);
        var ck = cleanKey(raw);
        if (raw && (DICT[raw] || DICT[ck] || DICT["• " + ck])) {
          node._stomanOrig = raw;
        }
      }
      if (node._stomanOrig) {
        var target = lookupText(node._stomanOrig, lang);
        if (node.nodeValue !== target) node.nodeValue = target;
      }
    }

    var fields = document.querySelectorAll("textarea[placeholder], input[placeholder]");
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!el._stomanPh) {
        var ph = norm(el.getAttribute("placeholder"));
        if (DICT[ph]) el._stomanPh = ph;
      }
      if (el._stomanPh) {
        var nextPh = lookupText(el._stomanPh, lang);
        if (el.getAttribute("placeholder") !== nextPh) el.setAttribute("placeholder", nextPh);
      }
    }
  }

  function applyLang(lang) {
    if (busy) return;
    busy = true;
    try {
      if (VALID.indexOf(lang) === -1) lang = "ps";
      currentLang = lang;
      saveLang(lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
      var back = document.querySelector(".back");
      if (back) back.textContent = lang === "en" ? "←" : "→";
      translateDom(lang);
    } finally {
      busy = false;
    }
  }

  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("a, button, div, section") : null;
    if (!el) return;
    var txt = norm(el.textContent);
    if (txt.indexOf("د هوا حالات") !== -1 && txt.length < 80) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      window.location.href = "./stoman.html";
    }
  }, true);

  window.STOMAN_SET_LANG = applyLang;

  function init() {
    applyLang(detectLang());
    if (window.MutationObserver && document.body) {
      var obs = new MutationObserver(function () {
        if (!busy) translateDom(currentLang);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
