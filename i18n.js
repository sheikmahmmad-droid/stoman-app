(function () {
  var KEY = "stoman_lang";
  var VALID = ["ps", "ur", "ar", "en"];

  var DICT = {
    // پورټل او عمومي نیویګېشن
    "ستومان": { ur: "ستومان", ar: "ستومان", en: "Stoman" },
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
    "دیني پوښتنې او ځوابونه": {
      ur: "دینی سوالات اور جوابات",
      ar: "أسئلة وأجوبة دينية",
      en: "Islamic Quiz"
    },
    "انځوریز کارت": { ur: "تصویری کارڈ", ar: "بطاقة دعوية", en: "Image Card" },
    "د عبادت تعقیب": { ur: "عبادت ٹریکر", ar: "متابعة العبادات", en: "Worship Tracker" },
    "د ماشومانو زده‌کړه": { ur: "بچوں کی تعلیم", ar: "تعليم الأطفال", en: "Kids Learning" },
    "اپلیکېشن شریکول": { ur: "ایپ شیئر کریں", ar: "مشاركة التطبيق", en: "Share App" },

    // عمومي تڼۍ (حسابګر، پوښتنې، لارښود)
    "حسابول": { ur: "حساب کریں", ar: "احسب", en: "Calculate" },
    "بیا پیلول": { ur: "دوبارہ شروع کریں", ar: "إعادة الضبط", en: "Reset" },
    "پاکول": { ur: "صاف کریں", ar: "مسح", en: "Clear" },
    "بندول": { ur: "بند کریں", ar: "إغلاق", en: "Close" },
    "شاته": { ur: "واپس", ar: "رجوع", en: "Back" },
    "مخکنی": { ur: "پچھلا", ar: "السابق", en: "Previous" },
    "بل": { ur: "اگلا", ar: "التالي", en: "Next" },
    "بل پیغام": { ur: "اگلا پیغام", ar: "الرسالة التالية", en: "Next Message" },
    "بله پوښتنه": { ur: "اگلا سوال", ar: "السؤال التالي", en: "Next Question" },
    "پایله": { ur: "نتیجہ", ar: "النتيجة", en: "Result" },
    "ټول": { ur: "سب", ar: "الكل", en: "All" },
    "لټون": { ur: "تلاش", ar: "بحث", en: "Search" },
    "کاپي کول": { ur: "کاپی کریں", ar: "نسخ", en: "Copy" },
    "شریکول": { ur: "شیئر کریں", ar: "مشاركة", en: "Share" },
    "خوندي کول": { ur: "محفوظ کریں", ar: "حفظ", en: "Save" },
    "هو": { ur: "ہاں", ar: "نعم", en: "Yes" },
    "نه": { ur: "نہیں", ar: "لا", en: "No" },

    // زکات او میراث
    "نصاب": { ur: "نصاب", ar: "النصاب", en: "Nisab" },
    "سره زر": { ur: "سونا", ar: "الذهب", en: "Gold" },
    "سپین زر": { ur: "چاندی", ar: "الفضة", en: "Silver" },
    "نغدې پیسې": { ur: "نقد رقم", ar: "النقد", en: "Cash" },
    "پورونه": { ur: "قرضے", ar: "الديون", en: "Debts" },
    "د زکات اندازه": { ur: "زکوٰۃ کی مقدار", ar: "مقدار الزكاة", en: "Zakat Due" },
    "ټوله شتمني": { ur: "کل مالیت", ar: "إجمالي التركة", en: "Total Estate" },
    "وارثان": { ur: "ورثاء", ar: "الورثة", en: "Heirs" },
    "مېړه": { ur: "شوہر", ar: "الزوج", en: "Husband" },
    "مېرمن": { ur: "بیوی", ar: "الزوجة", en: "Wife" },
    "پلار": { ur: "والد", ar: "الأب", en: "Father" },
    "مور": { ur: "والدہ", ar: "الأم", en: "Mother" },
    "زوی": { ur: "بیٹا", ar: "الابن", en: "Son" },
    "لور": { ur: "بیٹی", ar: "البنت", en: "Daughter" },

    // انځوریز کارت
    "آیت": { ur: "آیت", ar: "آية", en: "Verse" },
    "حدیث": { ur: "حدیث", ar: "حديث", en: "Hadith" },
    "دعا": { ur: "دعا", ar: "دعاء", en: "Dua" },
    "تیاره نیلي": { ur: "گہرا نیلا", ar: "أزرق داكن", en: "Dark Navy" },
    "شین زمردي": { ur: "زمردی سبز", ar: "أخضر زمردي", en: "Emerald Green" },
    "تور طلايي": { ur: "سیاہ سنہری", ar: "أسود ذهبي", en: "Black Gold" },
    "واټساپ ته شریکول": { ur: "واٹس ایپ پر شیئر کریں", ar: "مشاركة عبر واتساب", en: "Share to WhatsApp" },
    "خپل متن پر کارت ولیکئ": { ur: "اپنا متن کارڈ پر لکھیں", ar: "اكتب نصك على البطاقة", en: "Write Custom Text" },
    "دلته خپل آیت، حدیث یا دعا هم لیکلی شئ...": {
      ur: "یہاں اپنی آیت، حدیث یا دعا بھی لکھ سکتے ہیں...",
      ar: "يمكنك كتابة آية أو حديث أو دعاء هنا...",
      en: "Write your own verse, hadith, or dua here..."
    },

    // د عبادت تعقیب او قضا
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

    // د ماشومانو زده‌کړه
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
      var direct = (localStorage.getItem(KEY) || localStorage.getItem("lang") || localStorage.getItem("appLang") || "").toLowerCase().slice(0, 2);
      if (VALID.indexOf(direct) !== -1) return direct;
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "";
        if (/lang/i.test(k)) {
          var v = (localStorage.getItem(k) || "").toLowerCase().slice(0, 2);
          if (VALID.indexOf(v) !== -1) return v;
        }
      }
    } catch (e) {}
    var d = (document.documentElement.lang || "ps").toLowerCase().slice(0, 2);
    return VALID.indexOf(d) !== -1 ? d : "ps";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(KEY, lang);
      localStorage.setItem("lang", lang);
      localStorage.setItem("appLang", lang);
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i) || "";
        if (/lang/i.test(k)) localStorage.setItem(k, lang);
      }
    } catch (e) {}
  }

  var busy = false;
  var currentLang = "ps";

  function translateDom(lang) {
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var p = node.parentNode;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE" || (p.closest && p.closest("#stomanLangBar"))) continue;
      if (!node._stomanOrig) {
        var raw = norm(node.nodeValue);
        if (raw && DICT[raw]) node._stomanOrig = raw;
      }
      if (node._stomanOrig) {
        var key = node._stomanOrig;
        var target = lang === "ps" ? key : (DICT[key][lang] || key);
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
        var nextPh = lang === "ps" ? el._stomanPh : (DICT[el._stomanPh][lang] || el._stomanPh);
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

      var btns = document.querySelectorAll("#stomanLangBar button");
      for (var j = 0; j < btns.length; j++) {
        var active = btns[j].getAttribute("data-lang") === lang;
        btns[j].style.background = active ? "#e4c163" : "#0b1b36";
        btns[j].style.color = active ? "#07162e" : "#f5f0dc";
        btns[j].style.fontWeight = active ? "700" : "500";
      }
    } finally {
      busy = false;
    }
  }
  DICT["د قضايي لمونځونو او روژو شمېرګر"] = DICT["د قضایي لمونځونو او روژو شمېرګر"];
  DICT["د قضایي لمونځونو او روژو شميرګر"] = DICT["د قضایي لمونځونو او روژو شمېرګر"];

  document.addEventListener("click", function (e) {
    var box = e.target && e.target.closest ? e.target.closest("a, button, div") : null;
    if (!box) return;
    var txt = norm(box.textContent);
    if (
      txt.indexOf("قضایي") !== -1 ||
      txt.indexOf("قضايي") !== -1 ||
      txt.indexOf("الصلوات والصيام الفائتة") !== -1 ||
      txt.indexOf("قضا نمازوں") !== -1 ||
      txt.indexOf("Missed Prayers") !== -1
    ) {
      window.location.href = "./qaza.html";
    } else if (
      txt === "د هوا حالات" ||
      txt === "حالة الطقس" ||
      txt === "موسم کا حال" ||
      txt === "Weather Forecast"
    ) {
      window.location.href = "./stoman.html";
    }
  }, true);

  function addLangBar() {
    var old = document.getElementById("stomanLangBar");
    if (old) old.remove();
    if (!document.body) return;
    document.body.style.paddingTop = "52px";
    var bar = document.createElement("div");
    bar.id = "stomanLangBar";
    bar.style.cssText =
      "position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99999;" +
      "display:flex;flex-direction:row;align-items:center;justify-content:center;gap:6px;" +
      "width:calc(100% - 24px);max-width:406px;height:36px;direction:ltr;";
    [
      { code: "ps", label: "پښتو" },
      { code: "ur", label: "اردو" },
      { code: "ar", label: "العربية" },
      { code: "en", label: "English" }
    ].forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-lang", it.code);
      b.textContent = it.label;
      b.style.cssText =
        "flex:1;height:34px;padding:0 4px;border-radius:10px;" +
        "border:1px solid rgba(228,193,99,0.7);font-family:inherit;font-size:12.5px;cursor:pointer;";
      b.onclick = function () { applyLang(it.code); };
      bar.appendChild(b);
    });
    document.body.appendChild(bar);
  }

  window.STOMAN_SET_LANG = applyLang;

  function init() {
    addLangBar();
    applyLang(detectLang());
    setTimeout(function () { applyLang(detectLang()); }, 200);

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
