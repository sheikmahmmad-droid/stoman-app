(function () {
  if (!document.getElementById("aqeedahStyle")) {
    var st = document.createElement("style");
    st.id = "aqeedahStyle";
    st.textContent =
      ".aq-paper{background:#faf6e8;color:#15181d;border-radius:20px;padding:20px 16px 18px;border:1.5px solid #e4c163;line-height:2.05;font-size:15.5px;display:flex;flex-direction:column;gap:12px}" +
      ".aq-stars{text-align:center;color:#d5a93c;font-size:14px;letter-spacing:4px}" +
      ".aq-part{text-align:center;color:#0e2e5c;font-size:19px;font-weight:800;border-bottom:1.2px solid #e7d9ad;padding-bottom:8px}" +
      ".aq-h{color:#0e2e5c;font-size:17px;font-weight:800;border-right:3.5px solid #d5a93c;padding-right:10px;text-align:center}" +
      ".aq-sub{color:#0e2e5c;font-size:15.5px;font-weight:800;text-align:right}" +
      ".aq-ar{color:#6d1d14;font-size:20px;line-height:2.25;text-align:center;font-weight:600}" +
      ".aq-tr{color:#15181d;font-size:15px;text-align:right}" +
      ".aq-tr b{color:#a87412}" +
      ".aq-src{color:#1b6f52;font-size:14.5px;font-weight:700;text-align:right}" +
      ".aq-list{padding-right:6px;display:flex;flex-direction:column;gap:6px;text-align:right}" +
      ".aq-num{color:#0e2e5c;font-weight:800}" +
      ".aq-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:18px;border:1.3px solid rgba(228,193,99,.65);background:#07162e}" +
      ".aq-btn{padding:7px 14px;border-radius:999px;border:1.3px solid #e4c163;background:rgba(16,36,70,.9);color:#f4d67c;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer}" +
      ".aq-btn:disabled{opacity:.42;cursor:default}" +
      ".aq-pg{padding:6px 14px;border-radius:999px;border:1.3px solid #e4c163;background:rgba(16,36,70,.75);color:#f8f5e9;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer}" +
      ".aq-toc{display:flex;flex-direction:column;gap:8px}";
    document.head.appendChild(st);
  }

  var TOTAL_PAGES = 136;
  var STORAGE_KEY = "stoman_aqeedah_page";

  var TOC = [
    [1, "❶ د عقيدې اهميت او ❷ د صحيح عقيدې ضرورت"],
    [2, "د باطل څخه انکار او د عقيدې او عمل تړاو"],
    [3, "❹ د ايمان رکنونه"],
    [4, "❺ ايمان څو ډولونه لري؟ (اجمالي او تفصيلي)"],
    [5, "❻ اسلام څه ته وايي؟ او ❼ د اسلام ارکان"]
  ];

  var PAGES = {
    1:
      '<div class="aq-stars">✦ ❖ ✦</div>' +
      '<div class="aq-part">◈◈◈ ❶ څو خبري ◈◈◈</div>' +
      '<div class="aq-stars">✦ ❖ ✦</div>' +
      '<div class="aq-h">● ❶ د عقيدې اهميت ●</div>' +
      "<p>عقيده د اسلام د ټول دين بنياد او اساس دئ. څنګه چي د يوې ماڼۍ له پاره مضبوط بنياد ضروري وي، همداسي د مسلمان له پاره صحيح عقيده هم ضروري ده. که د انسان عقيده سمه وي، نو عبادت، اخلاق، معاملات او ټول ژوند يې سم لوری پيدا کوي.</p>" +
      "<p>الله تعالى انسان يوازي د خپل عبادت له پاره پيدا کړی دئ، خو عبادت هغه وخت صحيح کېږي چي د انسان عقيده سمه وي. له همدې امله قرآنکريم د توحيد، رسالت، آخرت او ايمان بيان ته ډېر اهتمام کړی دئ. رسول الله صلى الله عليه وسلم هم تر ټولو لومړی د عقيدې اصلاح پيل کړه. په مکه مکرمه کښي د ديارلسو کلونو زياتره دعوت د عقيدې، توحيد او ايمان پر محور راڅرخېدئ.</p>" +
      "<p>ځکه که عقيده خرابه سي، نو ډېر اعمال هم ګټه نه ورکوي. له همدې امله علماوو ويلي دي: «د دين پيل هم عقيده ده او ساتنه يې هم په عقيده کښي ده.»</p>" +
      '<div class="aq-src">د اهل السنة والجماعة د ماتريدي منهج له مخي د ايمان اصل د زړه تصديق او د دين د ضروري عقائدو منل دي، او د همدې صحيح اعتقاد پر بنسټ د انسان اعمال قبلېږي. (العقيدة الطحاوية، كتاب التوحيد للماتريدي)</div>' +
      '<div class="aq-h">● ❷ د صحيح عقيدې ضرورت ●</div>' +
      "<p>صحيح عقيده د مسلمان د نجات لار ده. په دنيا او آخرت کښي د انسان بريا د صحيح عقيدې سره تړلې ده.</p>" +
      "<p>الله تعالى فرمايي:</p>",

    2:
      '<div class="aq-ar">﴿فَمَنْ يَكْفُرْ بِالطَّاغُوتِ وَيُؤْمِنْ بِاللَّهِ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ﴾</div>' +
      '<div class="aq-tr"><b>ژباړه:</b> چا چي د باطل څخه انکار وکړ او پر الله تعالى يې ايمان راوړ، نو هغه مضبوطه کړۍ يې نيولې ده.</div>' +
      '<div class="aq-src">(البقرة: ٢٥٦)</div>' +
      "<p>نن سبا ډېر باطل فکرونه، شکونه او فتنې د مسلمانانو ترمنځ خپرېږي. ځيني خلک د الله تعالى د صفاتو په باب غلط فهمي پيدا کوي، د انبياوو عليهم السلام په باب بې ادبي کوي، د آخرت حقيقت کمزوری کوي او د دين په نوم نوي عقائد را باسي.</p>" +
      "<p>له همدې امله هر مسلمان ته پکار ده چي صحيح عقيده زده کړي، تر څو خپل ايمان وساتي، د فتنو څخه په امن سي او د اهل السنة والجماعة پر سمه لار روان پاته سي.</p>" +
      '<div class="aq-src">صحيح عقيده د زړه نور، د روح سکون او د آخرت د نجات سبب ده. د ماتريدي مذهب له مخي د الله تعالى ذات او صفات د قرآن او سنت په رڼا کښي بې له تشبيه، تجسيم او تعطيل څخه منل کېږي، او د انبياوو عليهم السلام ادب، د آخرت حقانيت او د دين ضروري عقائد د ايمان له اساسي برخو څخه دي. (تبصرة الأدلة، شرح العقائد النسفية)</div>' +
      "<p>عقيده او اعمال يو له بل سره ژور تعلق لري. عقيده د زړه کار دئ او اعمال د بدن کارونه دي. که د انسان عقيده سمه وي، نو اعمال يې هم سمېږي، او که عقيده خرابه سي، نو اعمال هم خرابېږي.</p>" +
      '<div class="aq-ar">﴿إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ﴾</div>' +
      '<div class="aq-tr"><b>ژباړه:</b> هغه کسان چي ايمان يې راوړی دئ او ښه اعمال يې کړي دي.</div>' +
      '<div class="aq-src">د اهل السنة والجماعة د ماتريدي منهج له مخي اعمال د ايمان ثمره او کمال دي، او صحيح عقيده د نېکو اعمالو د قبوليت اساس دئ. (شرح العقائد النسفية، العقيدة الطحاوية)</div>',

    3:
      "<p>له همدې امله مسلمان ته پکار ده چي عقيده اصلاح کړي، اعمال برابر کړي او ظاهر او باطن دواړه سم وساتي.</p>" +
      '<div class="aq-h">● ❹ د ايمان رکنونه ●</div>' +
      "<p>د ايمان مشهور رکنونه شپږ دي. رسول الله صلى الله عليه وسلم فرمايلي دي:</p>" +
      '<div class="aq-ar">«أَنْ تُؤْمِنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ»</div>' +
      '<div class="aq-tr"><b>ژباړه:</b> ايمان دا دئ چي ته ايمان راوړې:</div>' +
      '<div class="aq-list">' +
      '<div><span class="aq-num">①</span> پر الله تعالى</div>' +
      '<div><span class="aq-num">②</span> پر ملائکو</div>' +
      '<div><span class="aq-num">③</span> پر کتابونو</div>' +
      '<div><span class="aq-num">④</span> پر رسولانو</div>' +
      '<div><span class="aq-num">⑤</span> پر آخرت</div>' +
      '<div><span class="aq-num">⑥</span> او پر تقدير، د هغه پر خير او شر.</div>' +
      "</div>" +
      '<div class="aq-src">(رواه مسلم، حديث جبريل)</div>' +
      '<div class="aq-sub">❖ د ايمان رکنونه:</div>' +
      '<div class="aq-list">' +
      '<div><span class="aq-num">①</span> پر الله تعالى ايمان</div>' +
      '<div><span class="aq-num">②</span> پر ملائکو ايمان</div>' +
      '<div><span class="aq-num">③</span> پر آسماني کتابونو ايمان</div>' +
      '<div><span class="aq-num">④</span> پر انبياوو عليهم السلام ايمان</div>' +
      '<div><span class="aq-num">⑤</span> پر آخرت ايمان</div>' +
      '<div><span class="aq-num">⑥</span> پر تقدير ايمان</div>' +
      "</div>",

    4:
      "<p>دغه ټول رکنونه د مسلمان د عقيدې بنسټونه دي. که څوک له دغو څخه د يوه رکن انکار وکړي، نو ايمان يې صحيح نه پاته کېږي.</p>" +
      '<div class="aq-src">(شرح العقائد النسفية)</div>' +
      '<div class="aq-h">● ❺ ايمان څو ډولونه لري؟ ●</div>' +
      "<p>علماوو ايمان په بېلابېلو اعتبارونو تقسيم کړی دئ.</p>" +
      '<div class="aq-sub">❖ اجمالي ايمان</div>' +
      "<p>اجمالي ايمان دا دئ چي انسان په ټول دين په لنډ او مجمل ډول ايمان ولري. لکه:</p>" +
      '<div class="aq-ar">«آمَنْتُ بِاللَّهِ كَمَا هُوَ بِأَسْمَائِهِ وَصِفَاتِهِ، وَقَبِلْتُ جَمِيعَ أَحْكَامِهِ»</div>' +
      '<div class="aq-sub">❖ تفصيلي ايمان</div>' +
      "<p>تفصيلي ايمان دا دئ چي د دين هره مسئله په تفصيل سره ومنل سي. لکه:</p>" +
      '<div class="aq-list">' +
      '<div><span class="aq-num">①</span> د ملائکو ايمان</div>' +
      '<div><span class="aq-num">②</span> د آخرت احوال</div>' +
      '<div><span class="aq-num">③</span> د انبياوو عليهم السلام حالات</div>' +
      '<div><span class="aq-num">④</span> د تقدير مسائلي</div>' +
      "</div>" +
      '<div class="aq-src">د اهل السنة والجماعة د ماتريدي مذهب له مخي د ايمان اصل نه زياتېږي او نه کمېږي، خو د ايمان نور، قوت، آثار او ثمرات په طاعت زياتېږي او په معصيت کمزورېږي. (شرح الفقه الأكبر، شرح العقائد النسفية)</div>' +
      "<p>له همدې امله د عبادت، ذکر او نېکو اعمالو په وسيله د ايمان نور او آثار زياتېږي، او د ګناهونو او غفلت په سبب کمزورېږي.</p>",

    5:
      '<div class="aq-h">● ❻ اسلام څه ته وايي؟ ●</div>' +
      "<p>اسلام د «سِلْم» څخه اخيستل سوی دئ، چي اطاعت، غاړه ايښوول او فرمانبرداري معنا لري. په شرعي اصطلاح کښي اسلام دې ته وايي چي انسان د الله تعالى حکمونه ومني او ځان د هغه شريعت ته وسپاري.</p>" +
      "<p>مسلمان هغه څوک دئ چي:</p>" +
      '<div class="aq-list">' +
      '<div><span class="aq-num">①</span> د الله تعالى وحدانيت ومني.</div>' +
      '<div><span class="aq-num">②</span> د رسول الله صلى الله عليه وسلم اطاعت وکړي.</div>' +
      '<div><span class="aq-num">③</span> د اسلام ارکان ادا کړي.</div>' +
      "</div>" +
      "<p>اسلام د دنيا او آخرت د بريا لار ده. الله تعالى فرمايي:</p>" +
      '<div class="aq-ar">﴿إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ﴾</div>' +
      '<div class="aq-tr"><b>ژباړه:</b> بېشکه د الله تعالى په نزد حق دين اسلام دئ.</div>' +
      '<div class="aq-src">(آل عمران: ١٩)</div>' +
      "<p>اسلام عقيده، عبادت، اخلاق او معاملات ټول رانغاړي.</p>" +
      '<div class="aq-h">● ❼ د اسلام ارکان ●</div>' +
      "<p>اسلام پنځه مشهور ارکان لري. رسول الله صلى الله عليه وسلم فرمايلي دي:</p>" +
      '<div class="aq-ar">«بُنِيَ الْإِسْلَامُ عَلَىٰ خَمْسٍ»</div>' +
      '<div class="aq-tr"><b>ژباړه:</b> اسلام پر پنځو شيانو ولاړ دئ.</div>' +
      '<div class="aq-src">(متفق عليه)</div>' +
      '<div class="aq-sub">❖ د اسلام ارکان:</div>' +
      '<div class="aq-list">' +
      '<div><span class="aq-num">①</span> کلمه شهادت</div>' +
      '<div><span class="aq-num">②</span> لمونځ</div>' +
      '<div><span class="aq-num">③</span> زکات</div>' +
      '<div><span class="aq-num">④</span> روژه</div>' +
      '<div><span class="aq-num">⑤</span> حج</div>' +
      "</div>"
  };

  function getSavedPage() {
    try {
      var n = Number(localStorage.getItem(STORAGE_KEY));
      if (n >= 1 && n <= TOTAL_PAGES) return n;
    } catch (e) {}
    return 1;
  }

  function savePage(p) {
    try { localStorage.setItem(STORAGE_KEY, String(p)); } catch (e) {}
  }

  function mountHeaderTools(currentPage) {
    var tools = document.getElementById("rightTools");
    if (!tools) return;
    tools.innerHTML = "";
    var tocBtn = document.createElement("button");
    tocBtn.type = "button";
    tocBtn.className = "aq-btn";
    tocBtn.textContent = "فهرست";
    tocBtn.onclick = function () { showAqeedahToc(currentPage); };
    tools.appendChild(tocBtn);
  }

  function showAqeedahToc(returnPage) {
    var root = document.getElementById("viewRoot");
    var topTitle = document.getElementById("topTitle");
    if (!root) return;
    if (topTitle) topTitle.textContent = "❖ فهرست — اسلامي عقائد ❖";
    var html = '<div class="aq-toc">';
    TOC.forEach(function (row) {
      html +=
        '<button type="button" class="row-card" data-aq-go="' + row[0] + '">' +
        '<span class="row-right"><span style="color:#e4c163;">≡</span><span>' + row[1] + "</span></span>" +
        '<span class="pg-pill">' + TOTAL_PAGES + " / " + row[0] + "</span></button>";
    });
    html +=
      '<button type="button" class="aq-btn" id="aqBackRead" style="width:100%;">بېرته صفحې (' +
      TOTAL_PAGES + " / " + returnPage + ") ته</button></div>";
    root.innerHTML = html;
    root.querySelectorAll("[data-aq-go]").forEach(function (b) {
      b.onclick = function () { showAqeedah(Number(b.getAttribute("data-aq-go")) || 1); };
    });
    document.getElementById("aqBackRead").onclick = function () { showAqeedah(returnPage); };
    window.scrollTo(0, 0);
  }

  function showAqeedah(pageNum) {
    var root = document.getElementById("viewRoot");
    var topTitle = document.getElementById("topTitle");
    if (!root) return;
    var p = Number(pageNum) || 1;
    if (p < 1) p = 1;
    if (p > TOTAL_PAGES) p = TOTAL_PAGES;
    savePage(p);
    if (topTitle) topTitle.textContent = "❖ اسلامي عقائد ❖";
    mountHeaderTools(p);

    var body = PAGES[p] || (
      '<div class="aq-h">● اسلامي عقائد — صفحه ' + p + " ●</div>" +
      "<p>دا صفحه په <code>PAGES[" + p + "]</code> کي د خپلو جلا معلوماتو د اچولو لپاره چمتو ده.</p>"
    );

    root.innerHTML =
      '<article class="aq-paper">' + body + "</article>" +
      '<div class="aq-bar">' +
      '<button type="button" class="aq-btn" id="aqPrev"' + (p <= 1 ? " disabled" : "") + ">‹ مخکنی</button>" +
      '<button type="button" class="aq-pg" id="aqJump" title="صفحې ته ټوپ">' + TOTAL_PAGES + " / " + p + "</button>" +
      '<button type="button" class="aq-btn" id="aqNext"' + (p >= TOTAL_PAGES ? " disabled" : "") + ">راتلونکی ›</button>" +
      "</div>";

    document.getElementById("aqPrev").onclick = function () { showAqeedah(p - 1); };
    document.getElementById("aqNext").onclick = function () { showAqeedah(p + 1); };
    document.getElementById("aqJump").onclick = function () {
      var ans = window.prompt("د صفحې نمبر وليکئ (1 تر " + TOTAL_PAGES + "):", String(p));
      var target = Number(ans);
      if (target >= 1 && target <= TOTAL_PAGES) showAqeedah(target);
    };
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('[data-book="2"]') : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopPropagation();
    showAqeedah(getSavedPage());
  }, true);

  window.BOOK_DATA = window.BOOK_DATA || {};
  window.BOOK_DATA[2] = new Array(TOTAL_PAGES).fill({ head: "", body: "" });
  setTimeout(function () {
    var t = document.getElementById("topTitle");
    if (t && t.textContent.indexOf("اسلامي عقائد") !== -1) showAqeedah(getSavedPage());
  }, 50);
})();
