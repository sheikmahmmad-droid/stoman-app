(function () {
  var KEY = "stoman_lang";
  var VALID = ["ps", "ur", "ar", "en"];

  var DICT = {
    // پورټل او عمومي سرلیکونه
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

    // حج او عمره (hajj.html)
    "د حج او عمرې لارښود": {
      ur: "حج اور عمرہ گائیڈ",
      ar: "دليل الحج والعمرة",
      en: "Hajj & Umrah Guide"
    },
    "عمره": { ur: "عمرہ", ar: "العمرة", en: "Umrah" },
    "د حج ورځې": { ur: "حج کے دن", ar: "أيام الحج", en: "Days of Hajj" },
    "دعاوې": { ur: "دعائیں", ar: "الأدعية", en: "Duas" },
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

    // جنازه (janaza.html)
    "د جنازې لمونځ او آداب": {
      ur: "نمازِ جنازہ اور آداب",
      ar: "صلاة الجنازة وآدابها",
      en: "Janazah Prayer & Etiquette"
    },
    "طریقه": { ur: "طریقہ", ar: "الطريقة", en: "Method" },
    "غسل او دفن": { ur: "غسل اور تدفین", ar: "الغسل والدفن", en: "Ghusl & Burial" },
    "د جنازې د لمانځه دوه فرضونه (حنفي مذهب)": {
      ur: "نمازِ جنازہ کے دو فرائض (حنفی مسلک)",
      ar: "ركنا صلاة الجنازة (المذهب الحنفي)",
      en: "Two Pillars of Janazah (Hanafi)"
    },
    "د ادا کولو ګام په ګام ترتیب": {
      ur: "ادا کرنے کا مرحلہ وار طریقہ",
      ar: "خطوات الأداء بالترتيب",
      en: "Step-by-Step Procedure"
    },

    // طهارت او د لمانځه لارښود (namaz.html & namaz-guide.html)
    "د طهارت او لمانځه لارښود": {
      ur: "طہارت اور نماز گائیڈ",
      ar: "دليل الطهارة والصلاة",
      en: "Purification & Prayer Guide"
    },
    "اودس": { ur: "وضو", ar: "الوضوء", en: "Wudu" },
    "غسل": { ur: "غسل", ar: "الغسل", en: "Ghusl" },
    "تیمم": { ur: "تیمم", ar: "التيمم", en: "Tayammum" },
    "لمونځ": { ur: "نماز", ar: "الصلاة", en: "Salah" },
    "د اودس څلور فرضونه (حنفي مذهب)": {
      ur: "وضو کے چار فرائض (حنفی مسلک)",
      ar: "فرائض الوضوء الأربعة (المذهب الحنفي)",
      en: "Four Fard Acts of Wudu (Hanafi)"
    },
    "د اودس مهم سنتونه": {
      ur: "وضو کی اہم سنتیں",
      ar: "سنن الوضوء المهمة",
      en: "Important Sunnahs of Wudu"
    },
    "له اودس وروسته مسنون دعا": {
      ur: "وضو کے بعد کی مسنون دعا",
      ar: "الدعاء المسنون بعد الوضوء",
      en: "Sunnah Dua After Wudu"
    },
    "د لمانځه بشپړه زده‌کړه": {
      ur: "نماز کی مکمل تعلیم",
      ar: "تعليم الصلاة الكامل",
      en: "Complete Prayer Guide"
    },
    "ګام په ګام لمونځ": {
      ur: "مرحلہ وار نماز",
      ar: "الصلاة خطوة بخطوة",
      en: "Step-by-Step Salah"
    },
    "د رکعتونو جدول": {
      ur: "رکعات کا جدول",
      ar: "جدول الركعات",
      en: "Rak'ah Table"
    },
    "غږ واورئ": { ur: "آواز سنیں", ar: "استمع للصوت", en: "Play Audio" },

    // دیني څېړونکی (about.html)
    "دیني څېړونکی": { ur: "دینی محقق", ar: "الباحث الشرعي", en: "Islamic Researcher" },
    "انځورونه": { ur: "تصاویر", ar: "الصور", en: "Photos" },
    "پېژندنه": { ur: "تعارف", ar: "التعريف", en: "Profile" },
    "د تلیفون شمېرې": { ur: "فون نمبرز", ar: "أرقام الهاتف", en: "Phone Numbers" },

    // دیني پوښتنې (quiz.html)
    "دیني پوښتنې": { ur: "دینی سوالات", ar: "أسئلة دينية", en: "Islamic Quiz" },
    "دیني پوښتنې او ځوابونه": {
      ur: "دینی سوالات اور جوابات",
      ar: "أسئلة وأجوبة دينية",
      en: "Islamic Quiz"
    },
    "ټولې": { ur: "سب", ar: "الكل", en: "All" },
    "قرآن": { ur: "قرآن", ar: "القرآن", en: "Quran" },
    "سیرت": { ur: "سیرت", ar: "السيرة", en: "Seerah" },
    "فقه": { ur: "فقہ", ar: "الفقه", en: "Fiqh" },
    "میراث": { ur: "وراثت", ar: "الميراث", en: "Inheritance" },

    // روژه او ورځنی پیغام (ramadan.html)
    "د نن ورځې پښتو پیغام": {
      ur: "آج کا پیغام",
      ar: "رسالة اليوم",
      en: "Today's Message"
    },
    "صدقه": { ur: "صدقہ", ar: "صدقة", en: "Charity" },
    "نورو ته یې ولېږئ": { ur: "دوسروں کو بھیجیں", ar: "أرسلها للآخرين", en: "Share Message" },
    "کاپي کړئ": { ur: "کاپی کریں", ar: "نسخ", en: "Copy" },
    "د کوټې ۳۰ ورځې د روژې مهالوېش": {
      ur: "کوئٹہ کا 30 روزہ رمضان کیلنڈر",
      ar: "إمساكية رمضان 30 يوماً لمدينة كويتا",
      en: "Quetta 30-Day Ramadan Timetable"
    },
    "روژه": { ur: "روزہ", ar: "اليوم", en: "Day" },
    "نېټه": { ur: "تاریخ", ar: "التاريخ", en: "Date" },
    "پېشلمی": { ur: "سحری", ar: "السحور", en: "Suhoor" },
    "روژه ماتی": { ur: "افطار", ar: "الإفطار", en: "Iftar" },

    // زکات (zakat.html)
    "۱. د بازار نرخ او نصاب (په پاکستانیو روپیو یا ستاسو اسعارو)": {
      ur: "1. بازار کا نرخ اور نصاب (پاکستانی روپے یا آپ کی کرنسی میں)",
      ar: "1. سعر السوق والنصاب (بالروبية الباكستانية أو عملتك)",
      en: "1. Market Rate & Nisab (PKR or Your Currency)"
    },
    "د نصاب معیار (حنفي)": {
      ur: "نصاب کا معیار (حنفی)",
      ar: "معيار النصاب (حنفي)",
      en: "Nisab Standard (Hanafi)"
    },
    "د ۱ ګرام سرو زرو نرخ": {
      ur: "1 گرام سونے کا نرخ",
      ar: "سعر جرام الذهب",
      en: "Gold Price per Gram"
    },
    "د ۱ ګرام سپینو زرو نرخ": {
      ur: "1 گرام چاندی کا نرخ",
      ar: "سعر جرام الفضة",
      en: "Silver Price per Gram"
    },
    "۲. ستاسو شتمني او پورونه": {
      ur: "2. آپ کا مال اور قرضے",
      ar: "2. أموالك وديونك",
      en: "2. Your Assets & Debts"
    },
    "نغدې پیسې او بانک بیلانس": {
      ur: "نقد رقم اور بینک بیلنس",
      ar: "النقد ورصيد البنك",
      en: "Cash & Bank Balance"
    },
    "سره زر (په ګرامونو)": {
      ur: "سونا (گرام میں)",
      ar: "الذهب (بالجرام)",
      en: "Gold (in grams)"
    },
    "سپین زر (په ګرامونو)": {
      ur: "چاندی (گرام میں)",
      ar: "الفضة (بالجرام)",
      en: "Silver (in grams)"
    },
    "د سوداګرۍ مال او باوري طلب": {
      ur: "تجارتی مال اور قابلِ وصول رقم",
      ar: "عروض التجارة والديون المرجوة",
      en: "Trade Goods & Receivables"
    },
    "فوري پورونه (منفي کېږي)": {
      ur: "فوری واجب الادا قرضے (منفی ہوں گے)",
      ar: "الديون الحالة (تُخصم)",
      en: "Immediate Debts (Deducted)"
    },
    "زکات حساب کړئ": {
      ur: "زکوٰۃ کا حساب کریں",
      ar: "احسب الزكاة",
      en: "Calculate Zakat"
    },

    // میراث (miras.html)
    "د میراث شرعي وېش": {
      ur: "وراثت کی شرعی تقسیم",
      ar: "القسمة الشرعية للميراث",
      en: "Islamic Inheritance Division"
    },
    "ذوو الفروض او عصبات": {
      ur: "ذوی الفروض اور عصبات",
      ar: "ذوو الفروض والعصبات",
      en: "Fixed-Share & Residuary Heirs"
    },
    "د پورونو او مخکنیو حقوقو حساب": {
      ur: "قرضوں اور متقدم حقوق کا حساب",
      ar: "حساب الديون والحقوق المتقدمة",
      en: "Debts & Prior Rights"
    },
    "د مناسخې وېش": {
      ur: "مناسخہ کی تقسیم",
      ar: "قسمة المناسخة",
      en: "Munasakha Division"
    },
    "د ذوو الارحامو میراث": {
      ur: "ذوی الارحام کی وراثت",
      ar: "ميراث ذوي الأرحام",
      en: "Distant Kindred Inheritance"
    },
    "الكافي شرح سراجي": {
      ur: "الکافی شرح سراجی",
      ar: "الكافي شرح السراجي",
      en: "Al-Kafi Sharh Siraji"
    },
    "د حساب ماشین": { ur: "کیلکولیٹر", ar: "آلة حاسبة", en: "Calculator" },

    // قضایي لمونځونه او روژې (qaza.html)
    "۱. د قضایي لمونځونو حساب": {
      ur: "1. قضا نمازوں کا حساب",
      ar: "1. حساب الصلوات الفائتة",
      en: "1. Missed Prayers Count"
    },
    "۲. د قضایي روژو حساب": {
      ur: "2. قضا روزوں کا حساب",
      ar: "2. حساب الصيام الفائت",
      en: "2. Missed Fasts Count"
    },
    "د سهار لمونځ (فجر)": { ur: "نمازِ فجر", ar: "صلاة الفجر", en: "Fajr Prayer" },
    "د ماسپښین لمونځ (ظهر)": { ur: "نمازِ ظہر", ar: "صلاة الظهر", en: "Dhuhr Prayer" },
    "د مازدیګر لمونځ (عصر)": { ur: "نمازِ عصر", ar: "صلاة العصر", en: "Asr Prayer" },
    "د ماښام لمونځ (مغرب)": { ur: "نمازِ مغرب", ar: "صلاة المغرب", en: "Maghrib Prayer" },
    "د ماخوستن لمونځ (عشاء)": { ur: "نمازِ عشاء", ar: "صلاة العشاء", en: "Isha Prayer" },
    "د وتر لمونځ (واجب)": { ur: "نمازِ وتر (واجب)", ar: "صلاة الوتر (واجب)", en: "Witr Prayer (Wajib)" },
    "قضایي روژې": { ur: "قضا روزے", ar: "الصيام الفائت", en: "Missed Fasts" },
    "د ادا کولو پر مهال (-) کېکاږئ": {
      ur: "ادا کرنے پر (-) دبائیں",
      ar: "اضغط (-) عند القضاء",
      en: "Tap (-) when completed"
    },
    "د ورځو چټک زیاتول:": {
      ur: "دنوں کا فوری اضافہ:",
      ar: "إضافة سريعة للأيام:",
      en: "Quick add days:"
    },
    "+ پر ټولو زیات کړئ": {
      ur: "+ سب میں شامل کریں",
      ar: "+ أضف للجميع",
      en: "+ Add to all"
    },
    "ټول شمېر په همدې مبایل کې خوندي پاتې کېږي.": {
      ur: "تمام گنتی اسی موبائل میں محفوظ رہتی ہے۔",
      ar: "تُحفظ جميع الأعداد على هذا الهاتف.",
      en: "All counts are saved on this device."
    },
    "ټول صفر کول": { ur: "سب صفر کریں", ar: "تصفير الكل", en: "Reset All" },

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

    // د ماشومانو زده‌کړه (kids.html)
    "لنډ سورتونه": { ur: "چھوٹی سورتیں", ar: "قصار السور", en: "Short Surahs" },
    "پنځه کلمې": { ur: "پانچ کلمے", ar: "الكلمات الخمس", en: "Five Kalimas" },
    "دعاګانې": { ur: "دعائیں", ar: "الأدعية", en: "Duas" },
    "اداب": { ur: "آداب", ar: "الآداب", en: "Manners" },
    "🔊 اورېدل": { ur: "🔊 سنیں", ar: "🔊 استماع", en: "🔊 Listen" },
    "⏹ ودرول": { ur: "⏹ روکیں", ar: "⏹ إيقاف", en: "⏹ Stop" }
  };

  DICT["د قضايي لمونځونو او روژو شمېرګر"] = DICT["د قضایي لمونځونو او روژو شمېرګر"];
  DICT["د قضایي لمونځونو او روژو شميرګر"] = DICT["د قضایي لمونځونو او روژو شمېرګر"];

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

  function addLangBar() {
    var old = document.getElementById("stomanLangBar");
    if (old) old.remove();
    if (!document.body) return;
    document.body.style.paddingTop = "54px";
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

  document.addEventListener("click", function (e) {
    var box = e.target && e.target.closest ? e.target.closest("a, button, div") : null;
    if (!box) return;
    var txt = norm(box.textContent);
    if (
      txt === "د قضایي لمونځونو او روژو شمېرګر" ||
      txt === "د قضايي لمونځونو او روژو شمېرګر" ||
      txt === "عداد الصلوات والصيام الفائتة" ||
      txt === "قضا نمازوں اور روزوں کا شمار" ||
      txt === "Missed Prayers & Fasts Tracker"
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
