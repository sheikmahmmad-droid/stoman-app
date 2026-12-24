(function () {
  var KEY = "stoman_lang";
  var VALID = ["ps", "ur", "ar", "en"];

  var DICT = {
    // د اصلي ساعت پاڼې او پورټل کارتونه (له دواړو سکرین‌شاټونو څخه)
    "د شیخ محمد ستومان اسلامي اپلیکېشن": {
      ur: "شیخ محمد ستومان اسلامی ایپلیکیشن",
      ar: "تطبيق الشيخ محمد ستومان الإسلامي",
      en: "Sheikh Mohammad Stoman Islamic App"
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
    "تسبیح شمېرګر": {
      ur: "تسبیح کاؤنٹر",
      ar: "عداد التسبيح",
      en: "Tasbih Counter"
    },
    "مکه او مدینه په ژوندۍ بڼه": {
      ur: "مکہ اور مدینہ براہِ راست",
      ar: "بث مباشر لمكة والمدينة",
      en: "Makkah & Madinah Live"
    },
    "د هوا حالات": {
      ur: "موسم کا حال",
      ar: "حالة الطقس",
      en: "Weather Forecast"
    },

    // عمومي تڼۍ
    "انځوریز کارت": {
      ur: "تصویری کارڈ",
      ar: "بطاقة دعوية",
      en: "Image Card"
    },
    "د عبادت تعقیب": {
      ur: "عبادت ٹریکر",
      ar: "متابعة العبادات",
      en: "Worship Tracker"
    },
    "د ماشومانو زده‌کړه": {
      ur: "بچوں کی تعلیم",
      ar: "تعليم الأطفال",
      en: "Kids Learning"
    },
    "اپلیکېشن شریکول": {
      ur: "ایپ شیئر کریں",
      ar: "مشاركة التطبيق",
      en: "Share App"
    },

    // انځوریز کارت (share-card.html)
    "ټول": { ur: "سب", ar: "الكل", en: "All" },
    "آیت": { ur: "آیت", ar: "آية", en: "Verse" },
    "حدیث": { ur: "حدیث", ar: "حديث", en: "Hadith" },
    "دعا": { ur: "دعا", ar: "دعاء", en: "Dua" },
    "تیاره نیلي": { ur: "گہرا نیلا", ar: "أزرق داكن", en: "Dark Navy" },
    "شین زمردي": { ur: "زمردی سبز", ar: "أخضر زمردي", en: "Emerald Green" },
    "تور طلايي": { ur: "سیاہ سنہری", ar: "أسود ذهبي", en: "Black Gold" },
    "مخکنی": { ur: "پچھلا", ar: "السابق", en: "Previous" },
    "بل پیغام": { ur: "اگلا پیغام", ar: "الرسالة التالية", en: "Next Message" },
    "واټساپ ته شریکول": { ur: "واٹس ایپ پر شیئر کریں", ar: "مشاركة عبر واتساب", en: "Share to WhatsApp" },
    "خوندي کول": { ur: "محفوظ کریں", ar: "حفظ الصورة", en: "Save Image" },
    "خپل متن پر کارت ولیکئ": { ur: "اپنا متن کارڈ پر لکھیں", ar: "اكتب نصك على البطاقة", en: "Write Custom Text" },
    "دلته خپل آیت، حدیث یا دعا هم لیکلی شئ...": {
      ur: "یہاں اپنی آیت، حدیث یا دعا بھی لکھ سکتے ہیں...",
      ar: "يمكنك كتابة آية أو حديث أو دعاء هنا...",
      en: "Write your own verse, hadith, or dua here..."
    },

    // د عبادت تعقیب (tracker.html)
    "پرله‌پسې ورځې": { ur: "مسلسل دن", ar: "أيام متتالية", en: "Day Streak" },
    "د نن بشپړتیا": { ur: "آج کی تکمیل", ar: "إنجاز اليوم", en: "Today Done" },
    "تر ټولو اوږده لړۍ": { ur: "سب سے طویل سلسلہ", ar: "أطول سلسلة", en: "Best Streak" },
    "پنځه فرض لمونځونه": { ur: "پانچ فرض نمازیں", ar: "الصلوات الخمس المفروضة", en: "Five Daily Prayers" },
    "اذکار او تلاوت": { ur: "اذکار اور تلاوت", ar: "الأذكار والتلاوة", en: "Adhkar & Recitation" },
    "وروستۍ ۷ ورځې": { ur: "گزشتہ 7 دن", ar: "آخر 7 أيام", en: "Last 7 Days" },
    "د نن نښې پاکول": { ur: "آج کے نشانات صاف کریں", ar: "مسح علامات اليوم", en: "Reset Today" },
    "د سهار (فجر) لمونځ": { ur: "فجر کی نماز", ar: "صلاة الفجر", en: "Fajr Prayer" },
    "د ماسپښین (ظهر) لمونځ": { ur: "ظہر کی نماز", ar: "صلاة الظهر", en: "Dhuhr Prayer" },
    "د مازدیګر (عصر) لمونځ": { ur: "عصر کی نماز", ar: "صلاة العصر", en: "Asr Prayer" },
    "د ماښام (مغرب) لمونځ": { ur: "مغرب کی نماز", ar: "صلاة المغرب", en: "Maghrib Prayer" },
    "د ماخوستن (عشاء) لمونځ": { ur: "عشاء کی نماز", ar: "صلاة العشاء", en: "Isha Prayer" },
    "د سهار اذکار": { ur: "صبح کے اذکار", ar: "أذكار الصباح", en: "Morning Adhkar" },
    "د ماښام اذکار": { ur: "شام کے اذکار", ar: "أذكار المساء", en: "Evening Adhkar" },
    "د قرآن کریم تلاوت": { ur: "قرآن کریم کی تلاوت", ar: "تلاوة القرآن الكريم", en: "Quran Recitation" },
    "ټول معلومات ستاسو په مبایل کې بې انټرنېټه خوندي کېږي.": {
      ur: "تمام معلومات آپ کے موبائل میں بغیر انٹرنیٹ کے محفوظ رہتی ہیں۔",
      ar: "تحفظ جميع البيانات على هاتفك بدون إنترنت.",
      en: "All progress is saved offline on your device."
    },

    // د ماشومانو زده‌کړه (kids.html)
    "لنډ سورتونه": { ur: "چھوٹی سورتیں", ar: "قصار السور", en: "Short Surahs" },
    "پنځه کلمې": { ur: "پانچ کلمے", ar: "الكلمات الخمس", en: "Five Kalimas" },
    "دعاګانې": { ur: "دعائیں", ar: "الأدعية", en: "Duas" },
    "اداب": { ur: "آداب", ar: "الآداب", en: "Manners" },
    "🔊 اورېدل": { ur: "🔊 سنیں", ar: "🔊 استماع", en: "🔊 Listen" },
    "⏹ ودرول": { ur: "⏹ روکیں", ar: "⏹ إيقاف", en: "⏹ Stop" }
  };

  function norm(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function detectLang() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "";
        if (/lang/i.test(k)) {
          var v = (localStorage.getItem(k) || "").toLowerCase().slice(0, 2);
          if (VALID.indexOf(v) !== -1) return v;
        }
      }
    } catch (e) {}
    var docLang = (document.documentElement.lang || "ps").toLowerCase().slice(0, 2);
    return VALID.indexOf(docLang) !== -1 ? docLang : "ps";
  }

  function syncAllStorageKeys(lang) {
    try {
      localStorage.setItem(KEY, lang);
      localStorage.setItem("lang", lang);
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "";
        if (/lang/i.test(k)) {
          localStorage.setItem(k, lang);
        }
      }
    } catch (e) {}
  }

  function applyLang(lang) {
    if (VALID.indexOf(lang) === -1) lang = "ps";
    syncAllStorageKeys(lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";

    var back = document.querySelector(".back");
    if (back) back.textContent = lang === "en" ? "←" : "→";

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent || parent.tagName === "SCRIPT" || parent.tagName === "STYLE") continue;
      if (!node._stomanOrig) {
        var raw = norm(node.nodeValue);
        if (raw && DICT[raw]) node._stomanOrig = raw;
      }
      if (node._stomanOrig) {
        var key = node._stomanOrig;
        node.nodeValue = lang === "ps" ? key : (DICT[key][lang] || key);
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
        el.setAttribute("placeholder", lang === "ps" ? el._stomanPh : (DICT[el._stomanPh][lang] || el._stomanPh));
      }
    }

    var titleKey = norm(document.title);
    if (DICT[titleKey]) {
      document.title = lang === "ps" ? titleKey : DICT[titleKey][lang];
    }

    var btns = document.querySelectorAll("#stomanLangBar button");
    for (var j = 0; j < btns.length; j++) {
      var active = btns[j].getAttribute("data-lang") === lang;
      btns[j].style.background = active ? "#e4c163" : "#0b1b36";
      btns[j].style.color = active ? "#07162e" : "#f5f0dc";
      btns[j].style.fontWeight = active ? "700" : "500";
    }
  }

  function addLangBar() {
    if (document.getElementById("stomanLangBar")) return;
    var bar = document.createElement("div");
    bar.id = "stomanLangBar";
    bar.style.cssText =
      "display:flex;justify-content:center;gap:6px;padding:8px 10px;" +
      "max-width:430px;margin:0 auto;direction:ltr;";
    var items = [
      { code: "ps", label: "پښتو" },
      { code: "ur", label: "اردو" },
      { code: "ar", label: "العربية" },
      { code: "en", label: "English" }
    ];
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-lang", it.code);
      b.textContent = it.label;
      b.style.cssText =
        "flex:1;padding:5px 6px;border-radius:10px;border:1px solid rgba(228,193,99,0.6);" +
        "font-family:inherit;font-size:12.5px;cursor:pointer;";
      b.onclick = function () { applyLang(it.code); };
      bar.appendChild(b);
    });
    document.body.insertBefore(bar, document.body.firstChild);
  }

  window.STOMAN_SET_LANG = applyLang;

  function init() {
    addLangBar();
    applyLang(detectLang());
    setTimeout(function () { applyLang(detectLang()); }, 200);
    document.addEventListener("click", function () {
      setTimeout(function () {
        var latest = detectLang();
        if (document.documentElement.lang !== latest) {
          applyLang(latest);
        }
      }, 120);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
