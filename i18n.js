<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#06142b" />
  <title>ستومان اسلامي اپلیکېشن</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      font-family: "Noto Naskh Arabic", "Tahoma", sans-serif;
      background: radial-gradient(circle at top, #0d2449 0%, #07162e 55%, #040d1d 100%);
      color: #f8f5e9;
      display: flex;
      justify-content: center;
    }
    .app {
      width: 100%;
      max-width: 430px;
      padding: 12px 12px 86px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .lang-bar {
      display: flex;
      gap: 6px;
      direction: ltr;
    }
    .lang-btn {
      flex: 1;
      padding: 6px 4px;
      border-radius: 12px;
      border: 1.2px solid rgba(228, 193, 99, 0.5);
      background: #0b1b36;
      color: #f5f0dc;
      font-family: inherit;
      font-size: 12.5px;
      cursor: pointer;
    }
    .lang-btn.active {
      background: #e4c163;
      color: #07162e;
      font-weight: 700;
      border-color: #e4c163;
    }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 12px;
      border-radius: 16px;
      background: rgba(11, 27, 54, 0.92);
      border: 1.4px solid rgba(228, 193, 99, 0.7);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 19px;
      font-weight: 700;
      color: #e4c163;
    }
    .clock-link {
      padding: 6px 13px;
      border-radius: 999px;
      border: 1.3px solid #e4c163;
      background: #07162e;
      color: #f8e7b0;
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
    }
    .search-box {
      width: 100%;
      padding: 10px 14px;
      border-radius: 14px;
      border: 1.2px solid rgba(228, 193, 99, 0.55);
      background: #0b1b36;
      color: #f8f5e9;
      font-family: inherit;
      font-size: 14.5px;
      outline: none;
    }
    .search-box::placeholder { color: #b9c3d4; }
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 9px;
      min-height: 118px;
      padding: 14px 10px;
      border-radius: 18px;
      background: linear-gradient(180deg, #0e2242 0%, #091830 100%);
      border: 1.3px solid rgba(228, 193, 99, 0.55);
      color: #f8f5e9;
      text-decoration: none;
      text-align: center;
      cursor: pointer;
      font-family: inherit;
    }
    .tile:active {
      transform: scale(0.98);
      border-color: #e4c163;
    }
    .icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1.5px solid #e4c163;
      background: rgba(228, 193, 99, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }
    .label {
      font-size: 14px;
      line-height: 1.5;
      font-weight: 600;
      color: #f8f5e9;
    }
    .bottom-nav {
      position: fixed;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      width: calc(100% - 24px);
      max-width: 406px;
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 8px 10px;
      border-radius: 999px;
      background: rgba(7, 22, 46, 0.96);
      border: 1.4px solid rgba(228, 193, 99, 0.65);
    }
    .nav-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1.2px solid rgba(228, 193, 99, 0.45);
      color: #e4c163;
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      background: #0b1b36;
    }
  </style>
</head>
<body>
  <main class="app">
    <div class="lang-bar" id="langBar">
      <button type="button" class="lang-btn" data-lang="ps">پښتو</button>
      <button type="button" class="lang-btn" data-lang="ur">اردو</button>
      <button type="button" class="lang-btn" data-lang="ar">العربية</button>
      <button type="button" class="lang-btn" data-lang="en">English</button>
    </div>

    <header class="topbar">
      <div class="brand">
        <span>★</span>
        <span id="brandTitle">ستومان</span>
      </div>
      <a class="clock-link" id="clockLink" href="./stoman.html">د ساعت پاڼه</a>
    </header>

    <input
      type="search"
      id="searchInput"
      class="search-box"
      placeholder="موضوع، کتاب یا وسیله ولټوئ..."
    />

    <section class="grid" id="gridBox"></section>
  </main>

  <nav class="bottom-nav">
    <a class="nav-btn" href="./portal.html" aria-label="کور">🏠</a>
    <a class="nav-btn" href="./tracker.html" aria-label="تسبیح">📿</a>
    <a class="nav-btn" href="./stoman.html" aria-label="ساعت">🕒</a>
    <a class="nav-btn" href="./quran.html" aria-label="قرآن">📖</a>
  </nav>

  <script>
    (function () {
      var KEY = "stoman_lang";
      var VALID = ["ps", "ur", "ar", "en"];

      var UI = {
        brand: { ps: "ستومان", ur: "ستومان", ar: "ستومان", en: "Stoman" },
        clock: { ps: "د ساعت پاڼه", ur: "گھڑی کا صفحہ", ar: "صفحة الساعة", en: "Clock Page" },
        search: {
          ps: "موضوع، کتاب یا وسیله ولټوئ...",
          ur: "موضوع، کتاب یا سہولت تلاش کریں...",
          ar: "ابحث عن موضوع أو كتاب أو أداة...",
          en: "Search topic, book, or tool..."
        },
        shareMsg: {
          ps: "د شیخ محمد ستومان اسلامي اپلیکېشن:",
          ur: "شیخ محمد ستومان اسلامی ایپلیکیشن:",
          ar: "تطبيق الشيخ محمد ستومان الإسلامي:",
          en: "Sheikh Mohammad Stoman Islamic App:"
        }
      };

      var ITEMS = [
        {
          href: "./quran.html",
          icon: "📖",
          title: {
            ps: "قرآن کریم، تفسیر او ترجمه",
            ur: "قرآن کریم، تفسیر اور ترجمہ",
            ar: "القرآن الكريم والتفسير والترجمة",
            en: "Holy Quran, Tafsir & Translation"
          }
        },
        {
          href: "./miras.html",
          icon: "⚖️",
          title: {
            ps: "د میراث اسانه وېش",
            ur: "وراثت کی آسان تقسیم",
            ar: "القسمة الميسرة للميراث",
            en: "Easy Inheritance Calculator"
          }
        },
        {
          href: "./zakat.html",
          icon: "🪙",
          title: {
            ps: "د زکات اسانه حسابګر",
            ur: "زکوٰۃ کا آسان حساب",
            ar: "حاسبة الزكاة الميسرة",
            en: "Easy Zakat Calculator"
          }
        },
        {
          href: "./ramadan.html",
          icon: "✨",
          title: {
            ps: "د ورځې پیغام او روژه",
            ur: "آج کا پیغام اور روزہ",
            ar: "رسالة اليوم والصيام",
            en: "Daily Message & Fasting"
          }
        },
        {
          href: "./qaza.html",
          icon: "✔️",
          title: {
            ps: "د قضایي لمونځونو او روژو شمېرګر",
            ur: "قضا نمازوں اور روزوں کا شمار",
            ar: "عداد الصلوات والصيام الفائتة",
            en: "Missed Prayers & Fasts"
          }
        },
        {
          href: "./asma.html",
          icon: "۞",
          title: {
            ps: "د الله تعالی ۹۹ نومونه",
            ur: "اللہ تعالیٰ کے 99 نام",
            ar: "أسماء الله الحسنى",
            en: "99 Names of Allah"
          }
        },
        {
          href: "./namaz-guide.html",
          icon: "🌙",
          title: {
            ps: "د سهار او ماښام اذکار او لمونځ",
            ur: "صبح و شام کے اذکار اور نماز",
            ar: "أذكار الصباح والمساء والصلاة",
            en: "Adhkar & Prayer Guide"
          }
        },
        {
          href: "./tracker.html",
          icon: "📿",
          title: {
            ps: "د عبادت تعقیب او تسبیح",
            ur: "عبادت ٹریکر اور تسبیح",
            ar: "متابعة العبادات والتسبيح",
            en: "Worship Tracker & Tasbih"
          }
        },
        {
          href: "./share-card.html",
          icon: "🖼️",
          title: {
            ps: "انځوریز کارت",
            ur: "تصویری کارڈ",
            ar: "بطاقة دعوية",
            en: "Image Card"
          }
        },
        {
          href: "./kids.html",
          icon: "🌟",
          title: {
            ps: "د ماشومانو زده‌کړه",
            ur: "بچوں کی تعلیم",
            ar: "تعليم الأطفال",
            en: "Kids Learning"
          }
        },
        {
          href: "./quiz.html",
          icon: "❓",
          title: {
            ps: "دیني پوښتنې او ځوابونه",
            ur: "دینی سوالات اور جوابات",
            ar: "أسئلة وأجوبة دينية",
            en: "Islamic Quiz"
          }
        },
        {
          href: "./live.html",
          icon: "🕋",
          title: {
            ps: "مکه او مدینه په ژوندۍ بڼه",
            ur: "مکہ اور مدینہ براہِ راست",
            ar: "بث مباشر لمكة والمدينة",
            en: "Makkah & Madinah Live"
          }
        },
        {
          href: "./stoman.html",
          icon: "☁️",
          title: {
            ps: "د هوا حالات او د لمانځه وختونه",
            ur: "موسم اور نماز کے اوقات",
            ar: "الطقس ومواقيت الصلاة",
            en: "Weather & Prayer Times"
          }
        },
        {
          action: "share",
          icon: "📤",
          title: {
            ps: "اپلیکېشن شریکول",
            ur: "ایپ شیئر کریں",
            ar: "مشاركة التطبيق",
            en: "Share App"
          }
        }
      ];

      function getLang() {
        try {
          var v = (localStorage.getItem(KEY) || localStorage.getItem("lang") || "").toLowerCase().slice(0, 2);
          if (VALID.indexOf(v) !== -1) return v;
        } catch (e) {}
        return "ps";
      }

      function saveLang(lang) {
        try {
          localStorage.setItem(KEY, lang);
          localStorage.setItem("lang", lang);
          localStorage.setItem("appLang", lang);
        } catch (e) {}
      }

      var currentLang = getLang();
      var gridBox = document.getElementById("gridBox");
      var searchInput = document.getElementById("searchInput");

      function shareApp() {
        var url = window.location.href.split("#")[0];
        var text = UI.shareMsg[currentLang] + "\n" + url;
        if (navigator.share) {
          navigator.share({ title: UI.brand[currentLang], text: text, url: url }).catch(function () {});
        } else {
          window.open("https://wa.me" + encodeURIComponent(text), "_blank");
        }
      }

      function render() {
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === "en" ? "ltr" : "rtl";
        document.getElementById("brandTitle").textContent = UI.brand[currentLang];
        document.getElementById("clockLink").textContent = UI.clock[currentLang];
        searchInput.placeholder = UI.search[currentLang];

        var btns = document.querySelectorAll("#langBar .lang-btn");
        for (var i = 0; i < btns.length; i++) {
          btns[i].classList.toggle("active", btns[i].getAttribute("data-lang") === currentLang);
        }

        var q = (searchInput.value || "").trim().toLowerCase();
        gridBox.innerHTML = "";
        ITEMS.forEach(function (it) {
          var label = it.title[currentLang];
          var allText = (it.title.ps + " " + it.title.ur + " " + it.title.ar + " " + it.title.en).toLowerCase();
          if (q && allText.indexOf(q) === -1) return;

          var el = document.createElement(it.action === "share" ? "button" : "a");
          el.className = "tile";
          if (it.action === "share") {
            el.type = "button";
            el.onclick = shareApp;
          } else {
            el.href = it.href;
          }
          el.innerHTML =
            '<span class="icon">' + it.icon + "</span>" +
            '<span class="label">' + label + "</span>";
          gridBox.appendChild(el);
        });
      }

      var langBtns = document.querySelectorAll("#langBar .lang-btn");
      for (var j = 0; j < langBtns.length; j++) {
        langBtns[j].onclick = function () {
          currentLang = this.getAttribute("data-lang");
          saveLang(currentLang);
          render();
        };
      }

      searchInput.oninput = render;
      render();
    })();
  </script>
</body>
</html>
