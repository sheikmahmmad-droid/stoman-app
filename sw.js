<!DOCTYPE html>
<html lang="ps" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#07162e" />
  <title>ستومان - اسلامي پورټل</title>
  <link rel="manifest" href="./manifest.json" />
  <style>
    :root {
      --bg1: #0d254c;
      --bg2: #050f22;
      --card: rgba(15, 29, 53, 0.92);
      --inner: rgba(24, 39, 66, 0.85);
      --gold: #e4c163;
      --gold-soft: rgba(228, 193, 99, 0.35);
      --text: #eef2f8;
      --muted: #b0bccf;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      font-family: "Noto Naskh Arabic", "Tahoma", sans-serif;
      color: var(--text);
      background: radial-gradient(circle at 50% 10%, var(--bg1), var(--bg2) 70%);
      display: flex;
      justify-content: center;
      padding: 12px 12px 96px;
    }
    .app { width: 100%; max-width: 430px; display: flex; flex-direction: column; gap: 12px; }
    .view { display: none; flex-direction: column; gap: 12px; }
    .view.active { display: flex; }
    .topbar { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .brand { font-size: 24px; font-weight: 700; color: var(--gold); }
    .pill {
      padding: 6px 14px;
      border-radius: 999px;
      border: 1.5px solid var(--gold);
      background: var(--card);
      color: var(--gold);
      font: 13px inherit;
      cursor: pointer;
      text-decoration: none;
    }
    .search {
      width: 100%;
      padding: 10px 14px;
      border-radius: 14px;
      border: 1px solid var(--gold-soft);
      background: var(--card);
      color: var(--text);
      font: 14px inherit;
    }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .tile {
      background: var(--card);
      border: 1.5px solid var(--gold-soft);
      border-radius: 18px;
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 8px;
      color: var(--text);
      text-decoration: none;
      font: 15px inherit;
      cursor: pointer;
      min-height: 112px;
    }
    .tile.wide { grid-column: span 2; min-height: 84px; }
    .ico {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1.5px solid var(--gold);
      color: var(--gold);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
    }
    .muted { font-size: 12px; color: var(--muted); }
    .ring-card {
      background: var(--card);
      border: 1.5px solid var(--gold-soft);
      border-radius: 22px;
      padding: 18px 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .ring {
      width: 210px;
      height: 210px;
      border-radius: 50%;
      background: conic-gradient(var(--gold) var(--pct, 65%), rgba(228, 193, 99, 0.16) 0);
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ring-in {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: radial-gradient(circle, #102a52, #07162e);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 4px;
      padding: 10px;
    }
    .prow {
      background: var(--card);
      border: 1.5px solid var(--gold-soft);
      border-radius: 16px;
      padding: 11px 13px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 14px;
    }
    .prow.now {
      border-color: var(--gold);
      background: linear-gradient(90deg, rgba(228, 193, 99, 0.2), var(--card));
    }
    .tag {
      background: var(--gold);
      color: #07162e;
      border-radius: 999px;
      padding: 2px 8px;
      font-size: 11px;
      font-weight: 700;
    }
    .tbox {
      border: 1px solid var(--gold);
      border-radius: 999px;
      padding: 3px 10px;
      color: var(--gold);
      font-size: 13px;
      direction: ltr;
    }
    .guide-card {
      background: var(--card);
      border: 1.5px solid var(--gold-soft);
      border-radius: 18px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 14px;
      line-height: 1.85;
    }
    .ar { color: var(--gold); font-size: 18px; line-height: 2; }
    .bnav {
      position: fixed;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      width: calc(100% - 24px);
      max-width: 430px;
      background: rgba(9, 22, 44, 0.96);
      border: 1.5px solid var(--gold-soft);
      border-radius: 999px;
      padding: 8px 14px;
      display: flex;
      justify-content: space-around;
      align-items: center;
    }
    .nbtn {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1.5px solid var(--gold-soft);
      background: transparent;
      color: var(--gold);
      font-size: 18px;
      cursor: pointer;
    }
    .nbtn.on { border-color: var(--gold); background: rgba(228, 193, 99, 0.16); }
  </style>
</head>
<body>
  <main class="app">
    <section id="vPortal" class="view active">
      <div class="topbar">
        <div class="brand">★ ستومان</div>
        <a class="pill" href="./stoman.html">د ساعت پاڼه</a>
      </div>
      <input id="qBox" class="search" type="search" placeholder="موضوع، کتاب یا وسیله ولټوئ..." />
      <div class="grid2" id="tiles">
        <a class="tile" data-k="قرآن تفسیر ترجمه پښتو" href="./quran.html">
          <span class="ico">📖</span>
          <span>قرآن کریم، تفسیر او ترجمه</span>
        </a>
        <a class="tile" data-k="میراث وېش حساب ترکه" href="./miras.html">
          <span class="ico">⚖</span>
          <span>د میراث اسانه وېش</span>
        </a>
        <a class="tile" data-k="هوا باران تودوخه باد" href="./stoman.html">
          <span class="ico">☁</span>
          <span>د هوا حالات</span>
        </a>
        <button class="tile" data-k="لمونځ روژه پېشلمی روژه ماتی سهار ماښام" type="button" id="openPray">
          <span class="ico">◷</span>
          <span>د لمانځه او روژې وختونه</span>
        </button>
        <button class="tile" data-k="تفهم التفاسیر تفسیر اصول شان نزول ناسخ منسوخ" type="button" id="openTafsir">
          <span class="ico">📜</span>
          <span>تفهم التفاسیر</span>
        </button>
        <button class="tile" data-k="شرعي دمونه رقیه دعا شفا معوذات" type="button" id="openRuqyah">
          <span class="ico">🤲</span>
          <span>شرعي دمونه</span>
        </button>
        <button class="tile wide" data-k="حج عمره طواف سعی احرام" type="button" id="openHajj">
          <span class="ico">🕋</span>
          <span>د حج او عمرې لارښود</span>
        </button>
        <a class="tile wide" data-k="کتابتون دعاوې قبله جنتري" href="./stoman.html">
          <span class="ico">📚</span>
          <span>کتابتون، دعاوې، قبله او درې جنتریانې</span>
        </a>
      </div>
    </section>

    <section id="vPray" class="view">
      <div class="topbar">
        <span class="muted">کوټه، پاکستان · حنفي</span>
        <button class="pill" type="button" data-go="vPortal">&gt; شاته</button>
      </div>
      <div class="ring-card">
        <div class="ring" id="pRing">
          <div class="ring-in">
            <div style="color:var(--gold);font-size:16px" id="nxName">د ماخستن وخت</div>
            <div class="muted">پاته وخت</div>
            <div style="font-size:21px;font-weight:700" id="nxLeft">--:--</div>
          </div>
        </div>
      </div>
      <div id="pRows" style="display:flex;flex-direction:column;gap:9px"></div>
    </section>

    <section id="vTafsir" class="view">
      <div class="topbar">
        <strong style="color:var(--gold)">تفهم التفاسیر</strong>
        <button class="pill" type="button" data-go="vPortal">&gt; شاته</button>
      </div>
      <div class="guide-card">
        <strong style="color:var(--gold)">د تفسیر اساسي مأخذونه</strong>
        <div>۱. د قرآن تفسیر په قرآن سره (یو آیت بل آیت روښانه کوي).</div>
        <div>۲. د قرآن تفسیر په نبوي سنتو او صحیحو احادیثو سره.</div>
        <div>۳. د صحابه‌وو او تابعینو اقوال او د عربي ژبې کره قواعد.</div>
      </div>
      <div class="guide-card">
        <strong style="color:var(--gold)">د مطالعې مهم اصول</strong>
        <div>• مکی او مدني سورتونه پېژندل او د آیت د نازلېدو شالید (شان نزول) کتل.</div>
        <div>• د آیت مخکني او وروستني تړاو (سیاق او سباق) ته پام کول.</div>
        <div class="muted">د بشپړ کتاب د لوستلو لپاره کولی شئ وروسته خپل تصحیح شوی PDF یا JSON فایل په همدې پروژه کې ونښلوئ.</div>
      </div>
    </section>

    <section id="vRuqyah" class="view">
      <div class="topbar">
        <strong style="color:var(--gold)">مسنون شرعي دمونه</strong>
        <button class="pill" type="button" data-go="vPortal">&gt; شاته</button>
      </div>
      <div class="guide-card">
        <strong style="color:var(--gold)">۱. سورت الفاتحه او معوذات</strong>
        <div>سورت الفاتحه، آیت الکرسي، او سورت الإخلاص، الفلق او الناس درې درې ځله لوستل او پر لاسونو چوف کول سنت دي.</div>
      </div>
      <div class="guide-card">
        <strong style="color:var(--gold)">۲. د ناروغ د شفا نبوي دعا</strong>
        <div class="ar">اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا</div>
        <div>ای الله! د انسانانو پالونکیه! تکلیف لرې کړه، شفا ورکړه، ته یوازې شفا ورکوونکی یې؛ داسې شفا چې هېڅ ناروغي پرې نه ږدي.</div>
      </div>
      <div class="guide-card">
        <strong style="color:var(--gold)">۳. د پناه غوښتلو دعا</strong>
        <div class="ar">أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ</div>
        <div>د الله په بشپړو کلمو سره د هغه څه له شره پناه غواړم چې پیدا کړي یې دي.</div>
      </div>
    </section>

    <section id="vHajj" class="view">
      <div class="topbar">
        <strong style="color:var(--gold)">د حج او عمرې لنډ لارښود</strong>
        <button class="pill" type="button" data-go="vPortal">&gt; شاته</button>
      </div>
      <div class="guide-card">
        <strong style="color:var(--gold)">د عمرې اساسي ګامونه</strong>
        <div>۱. له میقات څخه احرام تړل، نیت کول او تلبیه ویل.</div>
        <div>۲. د بیت الله شاوخوا اووه چکرې طواف کول او دوه رکعته لمونځ ادا کول.</div>
        <div>۳. د صفا او مروه تر منځ اووه ځله سعی کول.</div>
        <div>۴. حلق (سر خریل) یا قصر (وېښتان لنډول) او له احرامه وتل.</div>
      </div>
      <div class="guide-card">
        <strong style="color:var(--gold)">د حج مهمې ورځې</strong>
        <div>۸ ذوالحجه: منى ته تلل. · ۹ ذوالحجه: په عرفات کې وقوف او شپه په مزدلفه کې. · ۱۰ تر ۱۲ ذوالحجه: رمی جمرات، قرباني، حلق او طواف زیارت.</div>
      </div>
    </section>
  </main>

  <nav class="bnav">
    <button class="nbtn on" id="navHome" type="button" title="کور">⌂</button>
    <button class="nbtn" id="navPray" type="button" title="لمونځونه">◷</button>
    <button class="nbtn" id="navSearch" type="button" title="لټون">⌕</button>
  </nav>

  <script>
    const $ = (id) => document.getElementById(id);
    const SL = String.fromCharCode(47);
    const HTTPS = "https:" + SL + SL;
    const API_SUB = "a" + "p" + "i" + ".";

    function show(id) {
      document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
      $(id).classList.add("active");
      $("navHome").classList.toggle("on", id === "vPortal");
      $("navPray").classList.toggle("on", id === "vPray");
      window.scrollTo(0, 0);
    }

    $("openPray").onclick = () => show("vPray");
    $("openTafsir").onclick = () => show("vTafsir");
    $("openRuqyah").onclick = () => show("vRuqyah");
    $("openHajj").onclick = () => show("vHajj");
    $("navHome").onclick = () => show("vPortal");
    $("navPray").onclick = () => show("vPray");
    $("navSearch").onclick = () => { show("vPortal"); $("qBox").focus(); };
    document.querySelectorAll("[data-go]").forEach((b) => { b.onclick = () => show(b.dataset.go); });

    $("qBox").oninput = (e) => {
      const q = e.target.value.trim();
      document.querySelectorAll("#tiles .tile").forEach((el) => {
        const hay = (el.textContent + " " + (el.dataset.k || ""));
        el.style.display = !q || hay.includes(q) ? "flex" : "none";
      });
    };

    const toMin = (hhmm) => {
      const [h, m] = hhmm.slice(0, 5).split(":").map(Number);
      return h * 60 + m;
    };
    const fmt12 = (hhmm) => {
      const [h, m] = hhmm.slice(0, 5).split(":").map(Number);
      const p = h < 12 ? "سهار" : "ماښام";
      return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${p}`;
    };

    let list = [
      { label: "د پېشلمي / تهجد وخت", t: "01:50" },
      { label: "د سپېدو / سهار وخت", t: "05:58" },
      { label: "د لمر راختلو وخت", t: "07:23" },
      { label: "د ماسپښین وخت", t: "12:30" },
      { label: "د مازیګر وخت", t: "15:59" },
      { label: "د ماښام / روژه ماتي وخت", t: "17:36" },
      { label: "د ماخستن وخت", t: "19:01" }
    ];

    function renderPrayers() {
      const now = new Date();
      const nm = now.getHours() * 60 + now.getMinutes();
      let nx = list.findIndex((x) => toMin(x.t) > nm);
      if (nx < 0) nx = 0;
      const cur = (nx - 1 + list.length) % list.length;
      let diff = toMin(list[nx].t) - nm;
      if (diff <= 0) diff += 1440;
      const hh = Math.floor(diff / 60);
      const mm = diff % 60;
      $("nxName").textContent = list[nx].label;
      $("nxLeft").textContent = `${hh} ساعت ${mm} دقیقې`;
      const pct = Math.max(8, Math.min(96, Math.round(((180 - Math.min(diff, 180)) / 180) * 100)));
      $("pRing").style.setProperty("--pct", pct + "%");

      $("pRows").innerHTML = list.map((item, i) => {
        const badge = i === cur ? `<span class="tag">اوسنی</span>` : (i === nx ? `<span class="tag">راتلونکی</span>` : "");
        return `
          <div class="prow ${i === cur ? "now" : ""}">
            <span>◷ ${item.label} ${badge}</span>
            <span class="tbox">${fmt12(item.t)}</span>
          </div>
        `;
      }).join("");
    }

    async function loadLivePrayers() {
      try {
        const url = HTTPS + API_SUB + "aladhan.com" + SL + "v1" + SL + "timings?latitude=30.1798&longitude=66.975&method=1&school=1";
        const res = await fetch(url);
        const j = await res.json();
        const t = j.data.timings;
        list = [
          { label: "د پېشلمي / تهجد وخت", t: t.Lastthird || "01:50" },
          { label: "د سپېدو / سهار وخت", t: t.Fajr },
          { label: "د لمر راختلو وخت", t: t.Sunrise },
          { label: "د ماسپښین وخت", t: t.Dhuhr },
          { label: "د مازیګر وخت", t: t.Asr },
          { label: "د ماښام / روژه ماتي وخت", t: t.Maghrib },
          { label: "د ماخستن وخت", t: t.Isha }
        ];
        renderPrayers();
      } catch (_) {}
    }

    renderPrayers();
    loadLivePrayers();
    setInterval(renderPrayers, 30000);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
  </script>
</body>
</html>
