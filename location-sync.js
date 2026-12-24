(function () {
  var STORE_LOC = "stoman_auto_location_v1";

  var AF_CITIES = {
    kabul: { name: "کابل، افغانستان", lat: 34.5553, lon: 69.2075, tz: "Asia/Kabul" },
    kandahar: { name: "کندهار، افغانستان", lat: 31.6289, lon: 65.7372, tz: "Asia/Kabul" },
    herat: { name: "هرات، افغانستان", lat: 34.3529, lon: 62.2040, tz: "Asia/Kabul" },
    mazar: { name: "مزار شریف، افغانستان", lat: 36.7090, lon: 67.1109, tz: "Asia/Kabul" },
    jalalabad: { name: "جلال‌آباد، افغانستان", lat: 34.4265, lon: 70.4515, tz: "Asia/Kabul" },
    khost: { name: "خوست، افغانستان", lat: 33.3338, lon: 69.9372, tz: "Asia/Kabul" },
    ghazni: { name: "غزني، افغانستان", lat: 33.5451, lon: 68.4174, tz: "Asia/Kabul" },
    kunduz: { name: "کندز، افغانستان", lat: 36.7289, lon: 68.8570, tz: "Asia/Kabul" }
  };

  var DEFAULT_QUETTA = {
    name: "کوټه، پاکستان",
    lat: 30.1798,
    lon: 66.9750,
    tz: "Asia/Karachi"
  };

  function getDeviceTz() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch (e) {
      return "";
    }
  }

  function initialFallback() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_LOC) || "null");
      if (saved && saved.lat && saved.lon) return saved;
    } catch (e) {}
    var tz = getDeviceTz();
    if (tz === "Asia/Kabul") return AF_CITIES.kabul;
    return {
      name: DEFAULT_QUETTA.name,
      lat: DEFAULT_QUETTA.lat,
      lon: DEFAULT_QUETTA.lon,
      tz: tz || DEFAULT_QUETTA.tz
    };
  }

  function saveLocation(loc) {
    try {
      localStorage.setItem(STORE_LOC, JSON.stringify(loc));
      localStorage.setItem("stoman_lat", String(loc.lat));
      localStorage.setItem("stoman_lon", String(loc.lon));
      localStorage.setItem("stoman_tz", String(loc.tz || "auto"));
      localStorage.setItem("stoman_city", String(loc.name || ""));
    } catch (e) {}
  }

  function weatherLabel(code) {
    if (code === 0) return "روښانه آسمان ☀️";
    if (code <= 3) return "نیمه وریځ ⛅";
    if (code === 45 || code === 48) return "غبار / لړه 🌫️";
    if (code >= 51 && code <= 67) return "باران 🌧️";
    if (code >= 71 && code <= 77) return "واوره ❄️";
    if (code >= 80 && code <= 82) return "شېبه باران 🌦️";
    if (code >= 95) return "تندر او باران ⛈️";
    return "عادي هوا 🌤️";
  }

  function formatLocalClock(tz) {
    var now = new Date();
    var optsTime = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: tz || undefined
    };
    var optsDate = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: tz || undefined
    };
    return {
      time: new Intl.DateTimeFormat("en-US", optsTime).format(now),
      date: new Intl.DateTimeFormat("en-GB", optsDate).format(now)
    };
  }

  function renderStrip(state) {
    var box = document.getElementById("stomanAutoGeoBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "stomanAutoGeoBox";
      box.style.cssText =
        "max-width:406px;width:calc(100% - 24px);margin:8px auto 12px;" +
        "padding:10px 12px;border-radius:14px;background:#0b1b36;" +
        "border:1.2px solid rgba(228,193,99,0.65);color:#f8f5e9;" +
        "font-family:inherit;font-size:13px;line-height:1.7;text-align:center;";
      document.body.appendChild(box);
    }
    var clk = formatLocalClock(state.tz);
    var tempLine = typeof state.temp === "number"
      ? Math.round(state.temp) + "°C · " + weatherLabel(state.code)
      : "د هوا مالومات تازه کېږي...";
    var prayerLine = state.prayers
      ? "فجر " + state.prayers.Fajr +
        " | ظهر " + state.prayers.Dhuhr +
        " | عصر " + state.prayers.Asr +
        " | مغرب " + state.prayers.Maghrib +
        " | عشاء " + state.prayers.Isha
      : "";

    box.innerHTML =
      '<div style="color:#e4c163;font-weight:700;">' + state.name + "</div>" +
      "<div>" + clk.time + " · " + clk.date + "</div>" +
      "<div>" + tempLine + "</div>" +
      (prayerLine ? '<div style="font-size:12px;color:#f3e4b2;">' + prayerLine + "</div>" : "");
  }

  function loadLiveData(loc) {
    var state = {
      name: loc.name,
      lat: loc.lat,
      lon: loc.lon,
      tz: loc.tz,
      temp: null,
      code: 0,
      prayers: null
    };
    renderStrip(state);

    var wUrl =
      "https://api.open-meteo.com/v1/forecast?latitude=" + loc.lat +
      "&longitude=" + loc.lon +
      "&current=temperature_2m,weather_code&timezone=auto";

    fetch(wUrl)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.timezone) {
          state.tz = d.timezone;
          loc.tz = d.timezone;
          if (d.timezone === "Asia/Kabul" && state.name === DEFAULT_QUETTA.name) {
            state.name = "افغانستان (" + d.timezone + ")";
            loc.name = state.name;
          }
          saveLocation(loc);
        }
        if (d && d.current) {
          state.temp = d.current.temperature_2m;
          state.code = d.current.weather_code;
        }
        renderStrip(state);
      })
      .catch(function () {});

    var now = new Date();
    var dd = String(now.getDate()).padStart(2, "0");
    var mm = String(now.getMonth() + 1).padStart(2, "0");
    var yyyy = now.getFullYear();
    var pUrl =
      "https://aladhan.com" + dd + "-" + mm + "-" + yyyy +
      "?latitude=" + loc.lat +
      "&longitude=" + loc.lon +
      "&method=1&school=1";

    fetch(pUrl)
      .then(function (r) { return r.json(); })
      .then(function (p) {
        if (p && p.data && p.data.timings) {
          state.prayers = p.data.timings;
          renderStrip(state);
        }
      })
      .catch(function () {});

    window.STOMAN_ACTIVE_LOCATION = state;
  }

  function init() {
    var fallback = initialFallback();
    saveLocation(fallback);
    loadLiveData(fallback);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          var tz = getDeviceTz() || "auto";
          var detectedName = tz === "Asia/Kabul" ? "افغانستان (ژوندی موقعیت)" : "ستاسو اوسنی موقعیت";
          var liveLoc = {
            name: detectedName,
            lat: Number(pos.coords.latitude.toFixed(4)),
            lon: Number(pos.coords.longitude.toFixed(4)),
            tz: tz
          };
          saveLocation(liveLoc);
          loadLiveData(liveLoc);
        },
        function () {},
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
