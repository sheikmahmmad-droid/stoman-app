(function () {
  var KEY = "stoman_lang";
  var VALID = ["ps", "ur", "ar", "en"];

  var DICT = {
    "ستومان": { ur: "ستومان", ar: "ستومان", en: "Stoman" },
    "★ ستومان": { ur: "★ ستومان", ar: "★ ستومان", en: "★ Stoman" },
    "ساعت": { ur: "گھڑی", ar: "الساعة", en: "Clock" },
    "پورټل": { ur: "پورٹل", ar: "البوابة", en: "Portal" },
    "د ساعت پاڼه": { ur: "گھڑی کا صفحہ", ar: "صفحة الساعة", en: "Clock Page" },
    "موضوع، کتاب یا وسیله ولټوئ...": {
      ur: "موضوع، کتاب یا سہولت تلاش کریں...",
      ar: "ابحث عن موضوع أو كتاب أو أداة...",
      en: "Search topic, book, or tool..."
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
    "د عبادت تعقیب": { ur: "عبادت ٹریکر", ar: "متابعة العبادات", en: "Worship Tracker" },
    "د ماشومانو زده‌کړه": { ur: "بچوں کی تعلیم", ar: "تعليم الأطفال", en: "Kids Learning" },
    "انځوریز کارت": { ur: "تصویری کارڈ", ar: "بطاقة دعوية", en: "Image Card" },
    "مکه او مدینه په ژوندۍ بڼه": {
      ur: "مکہ اور مدینہ براہِ راست",
      ar: "بث مباشر لمكة والمدينة",
      en: "Makkah & Madinah Live"
    },
    "د هوا حالات": { ur: "موسم کا حال", ar: "حالة الطقس", en: "Weather Forecast" },
    "د لمانځه زده‌کړه": { ur: "نماز کی تعلیم", ar: "تعليم الصلاة", en: "Prayer Learning" },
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
    "د حج او عمرې لارښود": {
      ur: "حج اور عمرہ گائیڈ",
      ar: "دليل الحج والعمرة",
      en: "Hajj & Umrah Guide"
    },
    "د لمانځه او روژې وختونه": {
      ur: "نماز اور روزے کے اوقات",
      ar: "مواقيت الصلاة والصيام",
      en: "Prayer & Fasting Times"
    },
    "تفهیم التفاسیر": { ur: "تفہیم التفاسیر", ar: "تفهيم التفاسير", en: "Tafheem-ul-Tafasir" },
    "تفهم التفاسیر": { ur: "تفہیم التفاسیر", ar: "تفهيم التفاسير", en: "Tafheem-ul-Tafasir" },
    "شرعي دمونه": { ur: "شرعی دم اور رقیہ", ar: "الرقية الشرعية", en: "Islamic Ruqyah" },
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
    "اپلیکېشن شریکول": { ur: "ایپ شیئر کریں", ar: "مشاركة التطبيق", en: "Share App" },
    "عمره": { ur: "عمرہ", ar: "العمرة", en: "Umrah" },
    "د حج ورځې": { ur: "حج کے دن", ar: "أيام الحج", en: "Days of Hajj" },
    "دعاوې": { ur: "دعائیں", ar: "الأدعية", en: "Duas" },
    "فرضونه:": { ur: "فرائض:", ar: "الفرائض:", en: "Fard:" },
    "واجبات:": { ur: "واجبات:", ar: "الواجبات:", en: "Wajib:" },
    "د عمرې فرضونه او واجبات (حنفي مذهب)": {
      ur: "عمرہ کے فرائض اور واجبات (حنفی مسلک)",
      ar: "فرائض العمرة وواجباتها (المذهب الحنفي)",
      en: "Obligations of Umrah (Hanafi)"
    },
    "د عمرې ګام په ګام ترتیب": {
      ur: "عمرہ کا مرحلہ وار طریقہ",
      ar: "خطوات العمرة بالترتيب",
      en: "Step-by-Step Umrah Guide"
    },
    "احرام (نیت او تلبیه) او د بیت الله طواف (لږ تر لږه څلور چکره فرض، او اووه چکره پوره کول واجب دي).": {
      ur: "احرام (نیت اور تلبیہ) اور بیت اللہ کا طواف (کم از کم چار چکر فرض اور سات چکر مکمل کرنا واجب ہے)۔",
      ar: "الإحرام (النية والتلبية) والطواف بالبيت (أربعة أشواط فرض، وإتمام السبعة واجب).",
      en: "Ihram (intention & Talbiyah) and Tawaf of the Kaaba (four circuits are Fard; completing seven is Wajib)."
    },
    "د صفا او مروه تر منځ اووه چکره سعی کول، او سر خرییل (حلق) یا ویښتان لنډول (قصر).": {
      ur: "صفا اور مروہ کے درمیان سات چکر سعی کرنا، اور سر منڈوانا (حلق) یا بال کٹوانا (قصر)۔",
      ar: "السعي سبعة أشواط بين الصفا والمروة، والحلق أو التقصير.",
      en: "Seven circuits of Sa'i between Safa and Marwah, and shaving (Halq) or trimming the hair (Qasr)."
    }
  };

  DICT["د قضايي لمونځونو او روژو شمېرګر"] = DICT["د قضایي لمونځونو او روژو شمېرګر"];
  DICT["د قضایي لمونځونو او روژو شميرګر"] = DICT["د قضایي لمونځونو او روژو شمېرګر"];

  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function cleanKey(s) {
    return norm(s).replace(/^[•\-–—★\s]+/, "").trim();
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
    } catch (e) {}
    return mapCode(document.documentElement.lang) || "ps";
  }

  function lookup(raw, lang) {
    if (lang === "ps") return raw;
    var hit = DICT[raw] || DICT[cleanKey(raw)];
    if (!hit || !hit[lang]) return raw;
    if (raw.charAt(0) === "★" && hit[lang].charAt(0) !== "★") return "★ " + hit[lang];
    if (raw.charAt(0) === "•" && hit[lang].charAt(0) !== "•") return "• " + hit[lang];
    return hit[lang];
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
        if (raw && (DICT[raw] || DICT[cleanKey(raw)])) {
          node._stomanOrig = raw;
        }
      }
      if (node._stomanOrig) {
        var target = lookup(node._stomanOrig, lang);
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
        var nextPh = lookup(el._stomanPh, lang);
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
