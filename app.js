(function () {
  'use strict';

  // ===== البيانات الثابتة =====
  const CITIES = [
    ['الرياض', 24.7136, 46.6753], ['مكة المكرمة', 21.3891, 39.8579], ['المدينة المنورة', 24.5247, 39.5692],
    ['جدة', 21.4858, 39.1925], ['الدمام', 26.4207, 50.0888], ['الخبر', 26.2172, 50.1971],
    ['الأحساء', 25.3830, 49.5860], ['الجبيل', 27.0000, 49.6583], ['الطائف', 21.2703, 40.4158],
    ['ينبع', 24.0890, 38.0637], ['تبوك', 28.3835, 36.5662], ['أبها', 18.2164, 42.5053],
    ['خميس مشيط', 18.3000, 42.7333], ['الباحة', 20.0129, 41.4677], ['جازان', 16.8892, 42.5511],
    ['نجران', 17.4933, 44.1277], ['بريدة', 26.3260, 43.9750], ['عنيزة', 26.0840, 43.9940],
    ['حائل', 27.5114, 41.7208], ['سكاكا', 29.9697, 40.2064], ['عرعر', 30.9753, 41.0381],
  ];
  const PRAYERS = [
    { key: 'fajr', name: 'الفجر', iqama: 25 },
    { key: 'sunrise', name: 'الشروق', iqama: 0 },
    { key: 'dhuhr', name: 'الظهر', iqama: 20 },
    { key: 'asr', name: 'العصر', iqama: 20 },
    { key: 'maghrib', name: 'المغرب', iqama: 10 },
    { key: 'isha', name: 'العشاء', iqama: 20 },
  ];
  // ===== المباريات (من خدمة نتائج ESPN المجانية) =====
  const LEAGUES = [
    ['', 'إخفاء'],
    ['ksa.1', 'دوري روشن السعودي'],
    ['ksa.kings.cup', 'كأس الملك'],
    ['afc.champions', 'دوري أبطال آسيا للنخبة'],
    ['uefa.champions', 'دوري أبطال أوروبا'],
    ['eng.1', 'الدوري الإنجليزي'],
    ['esp.1', 'الدوري الإسباني'],
  ];
  // أسماء الأندية السعودية بالعربي (الخدمة ترجعها بالإنجليزي)
  const TEAMS_AR = {
    'hilal': 'الهلال', 'nassr': 'النصر', 'ittihad': 'الاتحاد', 'ahli': 'الأهلي', 'shabab': 'الشباب',
    'ettifaq': 'الاتفاق', 'taawoun': 'التعاون', 'taawon': 'التعاون', 'fateh': 'الفتح', 'fayha': 'الفيحاء',
    'raed': 'الرائد', 'khaleej': 'الخليج', 'riyadh': 'الرياض', 'okhdood': 'الأخدود', 'akhdoud': 'الأخدود',
    'damac': 'ضمك', 'damak': 'ضمك', 'kholood': 'الخلود', 'qadsiah': 'القادسية', 'qadisiyah': 'القادسية',
    'qadsia': 'القادسية', 'orobah': 'العروبة', 'urooba': 'العروبة', 'wehda': 'الوحدة', 'wahda': 'الوحدة',
    'hazem': 'الحزم', 'hazm': 'الحزم', 'najma': 'النجمة', 'neom': 'نيوم', 'abha': 'أبها', 'tai': 'الطائي',
    'faisaly': 'الفيصلي', 'jabalain': 'الجبلين', 'batin': 'الباطن', 'jeddah': 'جدة', 'ula': 'العلا', 'diriyah': 'الدرعية',
  };
  // أسماء الأندية بالعربي حسب رقم النادي في خدمة النتائج (أدق من مطابقة الاسم)
  const TEAMS_BY_ID = {
    83: 'برشلونة', 85: 'سيلتا فيغو', 86: 'ريال مدريد', 87: 'راسينغ سانتاندير', 88: 'إسبانيول',
    89: 'ريال سوسيداد', 90: 'ديبورتيفو لاكورونيا', 93: 'أتلتيك بلباو', 94: 'فالنسيا', 96: 'ألافيس',
    97: 'أوساسونا', 99: 'ملقة', 101: 'رايو فايكانو', 102: 'فياريال', 104: 'روما', 110: 'إنتر ميلان',
    114: 'نابولي', 124: 'بوروسيا دورتموند', 132: 'بايرن ميونخ', 134: 'شتوتغارت', 142: 'فينورد', 148: 'آيندهوفن',
    160: 'باريس سان جيرمان', 166: 'ليل', 175: 'لانس', 243: 'إشبيلية', 244: 'ريال بيتيس', 306: 'هال سيتي',
    331: 'برايتون', 337: 'برينتفورد', 349: 'بورنموث', 357: 'ليدز يونايتد', 359: 'آرسنال', 360: 'مانشستر يونايتد',
    361: 'نيوكاسل يونايتد', 362: 'أستون فيلا', 363: 'تشيلسي', 364: 'ليفربول', 366: 'سندرلاند', 367: 'توتنهام',
    368: 'إيفرتون', 370: 'فولهام', 373: 'إبسويتش تاون', 382: 'مانشستر سيتي', 384: 'كريستال بالاس',
    388: 'كوفنتري سيتي', 393: 'نوتنغهام فورست', 432: 'غلطة سراي', 436: 'فنربخشة', 437: 'بورتو',
    493: 'شاختار دونيتسك', 494: 'سلافيا براغ', 510: 'فايكنغ', 521: 'سلوفان براتيسلافا', 570: 'كلوب بروج',
    790: 'شباب الأهلي', 793: 'الشباب', 817: 'النصر', 887: 'أيك أثينا', 929: 'الهلال', 1068: 'أتلتيكو مدريد',
    1538: 'ليفانتي', 2052: 'بكين غوان', 2250: 'سبورتينغ لشبونة', 2276: 'الاتحاد', 2572: 'كومو', 2922: 'خيتافي',
    2980: 'بودو غليمت', 3751: 'إلتشي', 4411: 'لاسك لينز', 5323: 'نيوكاسل جيتس', 7102: 'غامبا أوساكا',
    7115: 'كاشيما أنتلرز', 7119: 'جيونبك هيونداي', 7123: 'باختاكور', 7128: 'العين', 7129: 'الغرافة',
    7135: 'السد', 7138: 'بوريرام يونايتد', 7476: 'كاشيوا ريسول', 7477: 'فيسيل كوبي', 7525: 'استقلال طهران',
    7530: 'نفتشي فرغانة', 8346: 'الأهلي', 8363: 'الاتفاق', 8365: 'الوصل', 9693: 'بوهانغ ستيلرز',
    11420: 'لايبزيغ', 13033: 'الفتح', 15107: 'تراكتور', 15515: 'شنغهاي بورت', 17689: 'جوهور دار التعظيم',
    17757: 'بورت', 17760: 'راتشابوري', 18459: 'التعاون', 20912: 'القوة الجوية', 21361: 'كيوتو سانغا',
    21446: 'الفيصلي', 21575: 'الشمال', 21827: 'الفيحاء', 21828: 'ضمك', 21829: 'الخليج', 21830: 'العدالة',
    21831: 'الطائي', 21833: 'أبها', 21834: 'الرائد', 21835: 'الوحدة', 21922: 'صباح', 21964: 'الحزم',
    21965: 'الرياض', 21966: 'الأخدود', 22021: 'جدة', 22022: 'القادسية', 22023: 'النجمة', 22024: 'الجبلين',
    22028: 'الخلود', 22029: 'العروبة', 22279: 'البكيرية', 130899: 'نيوم', 130901: 'الزلفي',
    131375: 'كونغ آن هانوي', 131746: 'الدرعية', 131747: 'العلا', 131748: 'الأنوار', 133171: 'دايجون هانا سيتيزن',
  };
  // أندية معروفة قد تصعد أو تشارك لاحقاً ولم تكن في القوائم الحالية (مطابقة كاملة للاسم الإنجليزي)
  const NAMES_AR = {
    'west ham united': 'وست هام يونايتد', 'west ham': 'وست هام يونايتد', 'wolverhampton wanderers': 'وولفرهامبتون',
    'wolves': 'وولفرهامبتون', 'burnley': 'بيرنلي', 'leicester city': 'ليستر سيتي', 'leicester': 'ليستر سيتي',
    'southampton': 'ساوثهامبتون', 'sheffield united': 'شيفيلد يونايتد', 'girona': 'جيرونا', 'mallorca': 'مايوركا',
    'las palmas': 'لاس بالماس', 'real valladolid': 'بلد الوليد', 'valladolid': 'بلد الوليد', 'leganés': 'ليغانيس',
    'real oviedo': 'ريال أوفييدو', 'oviedo': 'ريال أوفييدو', 'cádiz': 'قادش', 'granada': 'غرناطة', 'almería': 'ألميريا',
    'juventus': 'يوفنتوس', 'ac milan': 'ميلان', 'atalanta': 'أتالانتا', 'lazio': 'لاتسيو', 'bayer leverkusen': 'باير ليفركوزن',
    'eintracht frankfurt': 'آينتراخت فرانكفورت', 'benfica': 'بنفيكا', 'ajax amsterdam': 'أياكس', 'ajax': 'أياكس',
    'monaco': 'موناكو', 'as monaco': 'موناكو', 'marseille': 'مارسيليا', 'celtic': 'سلتيك', 'olympiacos': 'أولمبياكوس',
    'fc copenhagen': 'كوبنهاغن', 'qarabag': 'قره باغ', 'al duhail': 'الدحيل', 'al-duhail': 'الدحيل', 'al rayyan': 'الريان',
    'al-rayyan': 'الريان', 'al sharjah': 'الشارقة', 'sharjah': 'الشارقة', 'ulsan hd': 'أولسان', 'yokohama f. marinos': 'يوكوهاما مارينوس',
    'kawasaki frontale': 'كاواساكي فرونتالي', 'shanghai shenhai': 'شنغهاي شينهوا', 'persepolis': 'برسبوليس',
  };
  // الترتيب: رقم النادي، ثم الاسم الإنجليزي الكامل، ثم مطابقة الأندية السعودية، وإلا يبقى الاسم كما هو
  function teamAr(team) {
    if (TEAMS_BY_ID[team.id]) return TEAMS_BY_ID[team.id];
    for (const nm of [team.displayName, team.shortDisplayName]) {
      const k = (nm || '').toLowerCase().trim();
      if (NAMES_AR[k]) return NAMES_AR[k];
    }
    return saudiAr(team.shortDisplayName || team.displayName);
  }
  function saudiAr(name) {
    const n = (name || '').toLowerCase().replace(/^(al|al-)\s*/, '').replace(/\b(fc|sc|club|saudi)\b/g, '').replace(/[^a-z]/g, '');
    for (const k in TEAMS_AR) if (n === k || n.startsWith(k)) return TEAMS_AR[k];
    return name;
  }

  const WEATHER = {
    0: 'صحو', 1: 'صحو غالباً', 2: 'غائم جزئياً', 3: 'غائم', 45: 'ضباب', 48: 'ضباب',
    51: 'رذاذ', 53: 'رذاذ', 55: 'رذاذ', 61: 'مطر خفيف', 63: 'مطر', 65: 'مطر غزير',
    80: 'زخات مطر', 81: 'زخات مطر', 82: 'زخات غزيرة', 95: 'عواصف رعدية', 96: 'عواصف رعدية', 99: 'عواصف رعدية',
  };

  const DEFAULTS = {
    name: 'بيتنا', city: 0, iqama: true,
    iq_fajr: 25, iq_dhuhr: 20, iq_asr: 20, iq_maghrib: 10, iq_isha: 20, h24: false, theme: 'horizon', weather: true, league: 'ksa.1',
    adj_fajr: 0, adj_sunrise: 0, adj_dhuhr: 0, adj_asr: 0, adj_maghrib: 0, adj_isha: 0,
    zoom: 100, adhanScreen: true, sound: true, prayScreen: 0, // شاشة الصلاة مطفأة افتراضياً للبيت
    fav: 0, fav2: 0, fav3: 0, fav4: 0, fav5: 0, alerts: true, bgSound: 'high', bgPrayer: true, nightMode: true, skyFx: true, events: '',
    vmToken: '', vmDevice: '', vmMatches: 'main', vmAdhan: 'nofajr',
    news: 'أهلاً وسهلاً بكم\nلا تنسوا أذكار الصباح والمساء\nتقدرون تغيّرون هالتذكيرات من الجوال: اضغطوا OK في الريموت',
  };

  let cfg = migrate(load());

  // تحديث لمرة وحدة: الإصدارات الأولى كانت بقيم المسجد. نغيّر فقط ما بقي على قيمته القديمة
  function migrate(c) {
    if (c.v === 3) {
      // الإصدار 4: مظهر «أفق» الحي صار الأساسي
      if (c.theme === 'dusk') c.theme = 'horizon';
      c.v = 4;
      try { localStorage.setItem('tvcfg', JSON.stringify(c)); } catch (e) { /* تجاهل */ }
      return c;
    }
    if (c.v >= 4) return c;
    // الإصدار 3: الغروب النحاسي صار المظهر الأساسي بدل الداكن
    if (c.v === 2) {
      if (c.theme === 'dark' || c.theme === 'dusk') c.theme = 'horizon';
      c.v = 4;
      try { localStorage.setItem('tvcfg', JSON.stringify(c)); } catch (e) { /* تجاهل */ }
      return c;
    }
    const OLD_NEWS = 'أهلاً وسهلاً بكم\nنرجو إغلاق الجوال عند دخول المسجد\nحلقة تحفيظ القرآن يومياً بعد صلاة العصر';
    if (c.name === 'مسجد الحي') c.name = DEFAULTS.name;
    if (c.news === OLD_NEWS) c.news = DEFAULTS.news;
    if (c.prayScreen === 10) c.prayScreen = 0;
    if (c.theme === 'dark') c.theme = 'horizon';
    c.v = 4;
    try { localStorage.setItem('tvcfg', JSON.stringify(c)); } catch (e) { /* تجاهل */ }
    return c;
  }
  const $ = id => document.getElementById(id);

  function load() {
    try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem('tvcfg') || '{}')); }
    catch (e) { return Object.assign({}, DEFAULTS); }
  }
  function save() { localStorage.setItem('tvcfg', JSON.stringify(cfg)); }

  // ===== ملاءمة الشاشة =====
  // يمكن تحديد الحجم من الرابط نفسه: ...?zoom=80 (مفيد في متصفحات العرض مثل Fully Kiosk)
  // تجربة الطقس من الرابط: ‎?wx=rain‎ أو storm أو cloudy أو partly أو clear
  const URL_WX = new URLSearchParams(location.search).get('wx');
  let wxCode = null;
  const wx = { rainToday: 0, dust: false, days: [] };
  const URL_ZOOM = (() => { const z = parseInt(new URLSearchParams(location.search).get('zoom'), 10); return z >= 30 && z <= 150 ? z : 0; })();
  // zoom: حجم العرض بالنسبة المئوية لتعويض الشاشات اللي تكبّر الصورة (مثل بعض المتصفحات والتلفزيونات)
  function fit(zoom) {
    if (typeof zoom !== 'number') zoom = URL_ZOOM || (cfg && cfg.zoom) || 100;
    const vv = window.visualViewport;
    const w = Math.min(innerWidth, document.documentElement.clientWidth || innerWidth, vv ? vv.width : innerWidth);
    const h = Math.min(innerHeight, document.documentElement.clientHeight || innerHeight, vv ? vv.height : innerHeight);
    const s = Math.min(w / 1920, h / 1080) * zoom / 100;
    document.documentElement.style.setProperty('--scale', s);
  }
  addEventListener('resize', () => fit());
  if (window.visualViewport) visualViewport.addEventListener('resize', () => fit());
  fit();

  // ===== التنسيق =====
  const fmtWeekday = new Intl.DateTimeFormat('ar-SA-u-nu-latn', { weekday: 'long' });
  const fmtGreg = new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
  const fmtHijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
  const fmtHijriMonth = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric' });
  const pad = n => String(n).padStart(2, '0');

  function hmParts(h, m) {
    if (cfg.h24) return { t: pad(h) + ':' + pad(m), ap: '' };
    const ap = h < 12 ? 'ص' : 'م';
    const hh = h % 12 || 12;
    return { t: hh + ':' + pad(m), ap };
  }

  // ===== مواقيت الصلاة =====
  let cache = { day: '', list: null, tomorrowFajr: null };

  function toDate(base, hours) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    return new Date(d.getTime() + Math.round(hours * 60) * 60000);
  }
  function isRamadan(d) { return parseInt(fmtHijriMonth.format(d), 10) === 9; }

  function prayerList(now) {
    const dayKey = now.toDateString() + '|' + cfg.city;
    if (cache.day === dayKey) return cache;
    const c = CITIES[cfg.city] || CITIES[0];
    const t = PrayTimes.compute(now, c[1], c[2], { ramadan: isRamadan(now) });
    const friday = now.getDay() === 5;
    const list = PRAYERS.map(p => ({
      key: p.key,
      name: p.key === 'dhuhr' && friday ? 'الجمعة' : p.name,
      iqama: p.iqama ? (cfg['iq_' + p.key] || p.iqama) : 0,
      time: toDate(now, t[p.key] + (cfg['adj_' + p.key] || 0) / 60),
    }));
    const tom = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12);
    const tt = PrayTimes.compute(tom, c[1], c[2], { ramadan: isRamadan(tom) });
    cache = { day: dayKey, list, tomorrowFajr: toDate(tom, tt.fajr + (cfg.adj_fajr || 0) / 60) };
    renderPrayers();
    return cache;
  }

  function renderPrayers() {
    const box = $('prayers');
    box.innerHTML = '<div class="ptrack"><div class="pfill" id="pfill"><i></i></div></div>';
    cache.list.forEach(p => {
      const el = document.createElement('div');
      el.className = 'pcard' + (p.key === 'sunrise' ? ' dim' : '');
      el.id = 'p-' + p.key;
      const hp = hmParts(p.time.getHours(), p.time.getMinutes());
      let iq = '';
      if (cfg.iqama && p.key === 'dhuhr' && p.time.getDay() === 5) {
        iq = '<div class="piqama">الخطبة بعد الأذان</div>';
      } else if (cfg.iqama && p.iqama) {
        const it = new Date(p.time.getTime() + p.iqama * 60000);
        const ip = hmParts(it.getHours(), it.getMinutes());
        iq = '<div class="piqama">الإقامة ' + ip.t + ' ' + ip.ap + '</div>';
      } else if (cfg.iqama) {
        iq = '<div class="piqama">&nbsp;</div>';
      }
      el.innerHTML = '<div class="pname">' + p.name + '</div>' +
        '<div class="ptime">' + hp.t + (hp.ap ? '<small>' + hp.ap + '</small>' : '') + '</div>' + iq;
      box.appendChild(el);
    });
  }

  function countdown(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
  }

  // ===== شاشة الأذان وشاشة الصلاة =====
  const ADHAN_MS = 3 * 60000;      // مدة شاشة الأذان
  const FRIDAY_MS = 45 * 60000;    // مدة شاشة خطبة وصلاة الجمعة من وقت الأذان
  const isFridayDhuhr = p => p.key === 'dhuhr' && p.time.getDay() === 5;

  function phaseOf(now, list) {
    for (const p of list) {
      if (p.key === 'sunrise') continue;
      const a = p.time.getTime(), iqEnd = a + p.iqama * 60000, fri = isFridayDhuhr(p);
      if (cfg.adhanScreen && now >= a && now < a + ADHAN_MS && (fri || now < iqEnd))
        return { type: 'adhan', p, iqEnd, fri, start: a };
      if (fri && cfg.prayScreen && now >= a + ADHAN_MS && now < a + FRIDAY_MS)
        return { type: 'friday', p };
      if (!fri && cfg.prayScreen && now >= iqEnd && now < iqEnd + cfg.prayScreen * 60000)
        return { type: 'pray', p };
    }
    return null;
  }

  let alertKey = '', soundKey = '';
  function showAlert(ph, now) {
    const el = $('alert');
    if (!ph) { if (alertKey) { el.hidden = true; alertKey = ''; } return; }
    const key = ph.type + ph.p.key;
    if (key !== alertKey) {
      alertKey = key;
      el.hidden = false;
      el.className = 'alert ' + (ph.type === 'adhan' ? 'adhan' : 'pray');
      if (ph.type === 'adhan') {
        el.innerHTML = '<div class="a-sub">حان الآن وقت أذان</div><div class="a-title">صلاة ' + ph.p.name + '</div>' +
          '<div class="a-iq" id="aIq"></div><div class="a-clock" id="aClock"></div>';
      } else if (ph.type === 'friday') {
        el.innerHTML = '<div class="a-title">صلاة الجمعة</div><div class="a-sub">بدأت خطبة الجمعة في المسجد</div><div class="a-clock" id="aClock"></div>';
      } else {
        el.innerHTML = '<div class="a-title">الصلاة قائمة</div><div class="a-sub">أقيمت الصلاة في المسجد</div><div class="a-clock" id="aClock"></div>';
      }
    }
    if (ph.type === 'adhan') {
      $('aIq').textContent = ph.fri ? 'الخطبة بعد الأذان' : 'الإقامة بعد ' + countdown(ph.iqEnd - now).slice(3);
      // التنبيه الصوتي مرة وحدة عند بداية الأذان فقط
      const sk = now.toDateString() + ph.p.key;
      if (cfg.sound && soundKey !== sk && now - ph.start < 15000) { soundKey = sk; chime(); }
    }
    const hp = hmParts(now.getHours(), now.getMinutes());
    $('aClock').textContent = hp.t + ' ' + hp.ap;
  }

  // نغمة تنبيه هادئة (ثلاث نغمات) بدون ملفات صوت
  let audioCtx = null;
  function chime() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      [784, 659, 523].forEach((f, i) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        const t0 = audioCtx.currentTime + i * 0.9;
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(0.35, t0 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 1.6);
        o.connect(g).connect(audioCtx.destination);
        o.start(t0); o.stop(t0 + 1.7);
      });
    } catch (e) { /* الجهاز ما يدعم الصوت */ }
  }

  // ===== «أفق»: سماء تتغير مع وقت اليوم =====
  const SKY = {
    night: ['#050A1A', '#0B1430', '#18223F'], dawn: ['#18214D', '#463C6E', '#C47E68'],
    rise: ['#35588F', '#8487A8', '#EDB283'], morn: ['#2A639F', '#6694C0', '#B9D1E2'],
    day: ['#225D9B', '#548BBE', '#A2C5DE'], aft: ['#29598D', '#6788AE', '#D4B488'],
    gold: ['#304A78', '#986C78', '#E99657'], set: ['#282A57', '#764866', '#DC6D45'],
    dusk: ['#131A3F', '#372C57', '#71465A'],
  };
  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const mix = (a, b, f) => { const x = hex(a), y = hex(b); return 'rgb(' + x.map((v, i) => Math.round(v + (y[i] - v) * f)).join(',') + ')'; };
  let starsDrawn = false;
  function drawStars() {
    const cv = $('hzStars'); if (!cv || !cv.getContext) return;
    const g = cv.getContext('2d'); let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 260; i++) {
      const x = rnd() * 1920, y = Math.pow(rnd(), 1.4) * 700, r = rnd() < .08 ? 2.2 : .6 + rnd() * 1.1;
      g.globalAlpha = .35 + rnd() * .65; g.fillStyle = rnd() < .15 ? '#FFE7B8' : '#FFFFFF';
      g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
    }
    starsDrawn = true;
  }
  function updateSky(now, c) {
    if (cfg.theme !== 'horizon') { if (window.SkyFx) SkyFx.set({ on: false }); return; }
    if (!starsDrawn) drawStars();
    const st = $('stage'), base = dayStart(now);
    const m = d => (d - base) / 60000, t = m(now);
    const P = {}; c.list.forEach(p => { P[p.key] = m(p.time); });
    const K = [[0, 'night', 1, 1], [P.fajr - 10, 'night', 1, 1], [P.fajr + 25, 'dawn', .35, .8], [P.sunrise, 'rise', 0, .3],
      [P.sunrise + 60, 'morn', 0, .08], [P.dhuhr, 'day', 0, .08], [P.asr, 'aft', 0, .12], [P.maghrib - 35, 'gold', 0, .4],
      [P.maghrib, 'set', .1, .85], [P.maghrib + 25, 'dusk', .55, 1], [P.isha + 10, 'night', 1, 1], [1440, 'night', 1, 1]];
    let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], f = Math.min(1, Math.max(0, (t - a[0]) / ((b[0] - a[0]) || 1)));
    ['top', 'mid', 'bot'].forEach((k, j) => st.style.setProperty('--sky-' + k, mix(SKY[a[1]][j], SKY[b[1]][j], f)));
    st.style.setProperty('--stars', (a[2] + (b[2] - a[2]) * f).toFixed(3));
    st.style.setProperty('--lit', (a[3] + (b[3] - a[3]) * f).toFixed(3));
    // الشمس من الشروق للمغرب، والقمر من المغرب للفجر
    const pr = $('prayers');
    const H = st.classList.contains('night') || !pr.offsetHeight ? 1000 : pr.offsetTop;
    st.style.setProperty('--horizon', H + 'px');
    const arc = (fr, el) => {
      el.style.left = (1780 - fr * 1640) + 'px';
      el.style.top = (H - 40 - Math.pow(Math.sin(Math.PI * fr), .45) * (H - 230)) + 'px';
    };
    if (window.SkyFx) {
      const stars = a[2] + (b[2] - a[2]) * f;
      const wk = URL_WX || SkyFx.kind(wxCode);
      SkyFx.set({ on: !!cfg.skyFx, stars, day: 1 - Math.min(1, stars * 1.2), horizon: H, wx: wk === 'dust' ? 'clear' : wk, dust: wx.dust || URL_WX === 'dust' });
      // مع الغيم والمطر: النجوم والقمر يختفون خلف السحاب
      const over = /cloudy|drizzle|rain|storm|dust/.test(wk) || wx.dust;
      st.style.setProperty('--stars', (stars * (over ? .15 : 1)).toFixed(3));
      st.dataset.over = over ? '1' : '';
    }
    const sun = $('hzSun'), moon = $('hzMoon');
    // شكل القمر حسب عمره الحقيقي، ويميل للجهة اللي فيها الشمس
    const age = Extras.moonAge(now), mp = Extras.moonPath(age);
    $('hzMoonLit').setAttribute('d', mp.d);
    moon.style.transform = 'rotate(' + (age < 14.77 ? 115 : -115) + 'deg)';
    const moonVis = mp.lit > .03;
    if (t >= P.sunrise - 10 && t <= P.maghrib + 10) {
      arc((t - P.sunrise) / (P.maghrib - P.sunrise), sun);
      sun.style.opacity = 1; moon.style.opacity = 0;
    } else {
      const tt = t >= P.maghrib ? t - P.maghrib : t + 1440 - P.maghrib;
      arc(Math.min(1, tt / (P.fajr + 1440 - P.maghrib)), moon);
      moon.style.opacity = moonVis ? .95 : 0; sun.style.opacity = 0;
    }
  }
  // ===== بطاقة «اليوم»: تذكيرات حسب الوقت والمناسبة =====
  let todayKey = '', todayItems = [], todayIdx = 0;
  function updateToday(now, c) {
    const key = now.getHours() + ':' + now.getMinutes() + '|' + cfg.events + '|' + cfg.city;
    if (key === todayKey) return;
    todayKey = key;
    const P = {}; c.list.forEach(p => { P[p.key] = p.time; });
    const fmt = d => { const h = hmParts(d.getHours(), d.getMinutes()); return h.t + ' ' + h.ap; };
    const items = Extras.todayItems(now, P, { fmt, events: cfg.events, dust: wx.dust || URL_WX === 'dust', rainToday: wx.rainToday });
    const sig = JSON.stringify(items.map(i => i.text));
    if (sig === JSON.stringify(todayItems.map(i => i.text))) return;
    todayItems = items; todayIdx = 0;
    $('today').hidden = !items.length;
    showToday();
  }
  function showToday() {
    const it = todayItems[todayIdx % (todayItems.length || 1)];
    if (!it) return;
    $('todayIcon').innerHTML = it.icon;
    $('todayText').textContent = it.text;
    $('today').className = 'today' + (it.tone ? ' ' + it.tone : '');
  }
  setInterval(() => {
    if (todayItems.length < 2) return;
    const el = $('today');
    el.classList.add('fade');
    setTimeout(() => { todayIdx++; showToday(); }, 600);
  }, 9000);

  // خط اليوم: كم مشى الوقت بين الصلوات
  function updateTrack(now, list) {
    const fill = $('pfill'); if (!fill) return;
    let pos = 0;
    if (now >= list[list.length - 1].time) pos = 1;
    else for (let i = 0; i < list.length - 1; i++) {
      const a = list[i].time, b = list[i + 1].time;
      if (now >= a && now < b) { pos = (i + (now - a) / (b - a)) / (list.length - 1); break; }
    }
    fill.style.width = (pos * 100).toFixed(2) + '%';
  }

  // ===== التحديث كل ثانية =====
  let lastDay = '';
  function tick() {
    const now = new Date();
    const hp = hmParts(now.getHours(), now.getMinutes());
    $('hm').textContent = hp.t;
    $('sec').textContent = pad(now.getSeconds());
    $('ampm').textContent = hp.ap;

    const dk = now.toDateString();
    if (dk !== lastDay) {
      lastDay = dk;
      $('weekday').textContent = fmtWeekday.format(now);
      $('hijri').textContent = fmtHijri.format(now);
      $('greg').textContent = fmtGreg.format(now);
    }

    const c = prayerList(now);
    // هل نحن في وقت الإقامة؟
    let iqamaFor = null;
    if (cfg.iqama) {
      for (const p of c.list) {
        if (!p.iqama || isFridayDhuhr(p)) continue;
        const end = p.time.getTime() + p.iqama * 60000;
        if (now >= p.time && now < end) { iqamaFor = { p, end }; break; }
      }
    }
    let next = c.list.find(p => p.time > now);
    const nextName = next ? next.name : 'الفجر';
    const nextTime = next ? next.time : c.tomorrowFajr;

    // الوضع الليلي: من 12 الليل لين الفجر، إلا إذا فريقك المفضل يلعب الحين
    const fajr = c.list.find(p => p.key === 'fajr');
    const favLive = lastScores.some(m => m.fav && m.state === 'in');
    $('stage').classList.toggle('night', !!cfg.nightMode && !!fajr && now < fajr.time && !iqamaFor && !favLive);

    c.list.forEach(p => {
      const el = $('p-' + p.key);
      if (!el) return;
      el.classList.toggle('next', next === p || (iqamaFor && iqamaFor.p === p));
      el.classList.toggle('passed', p.time <= now && !(iqamaFor && iqamaFor.p === p));
    });

    updateTrack(now, c.list);
    updateSky(now, c);
    updateToday(now, c);

    const box = $('nextBox');
    if (iqamaFor) {
      box.classList.add('iqama');
      $('nextLabel').textContent = 'الإقامة بعد';
      $('nextName').textContent = 'صلاة ' + iqamaFor.p.name;
      $('nextCount').textContent = countdown(iqamaFor.end - now).slice(3);
      $('nextSub').textContent = 'إقامة الصلاة في المسجد';
    } else {
      box.classList.remove('iqama');
      $('nextLabel').textContent = next && next.key === 'sunrise' ? 'الشروق بعد'
        : next && next.key === 'maghrib' && isRamadan(now) ? 'الإفطار بعد' : 'الصلاة القادمة';
      $('nextName').textContent = nextName;
      $('nextCount').textContent = countdown(nextTime - now);
      const np = hmParts(nextTime.getHours(), nextTime.getMinutes());
      $('nextSub').textContent = 'عند ' + np.t + ' ' + np.ap;
    }
    showAlert(phaseOf(now, c.list), now);
    Alexa.adhan(now, c.list);
  }

  // ===== الطقس (اختياري) =====
  let weatherTimer = null;
  function loadWeather() {
    clearTimeout(weatherTimer);
    if (!cfg.weather && cfg.theme !== 'horizon') { $('weather').hidden = true; return; }
    const c = CITIES[cfg.city] || CITIES[0];
    // الغبار من خدمة جودة الهواء (PM10 فوق 150 أو غبار فوق 100 ميكروغرام)
    fetch('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + c[1] + '&longitude=' + c[2] + '&current=pm10,dust')
      .then(r => r.json())
      .then(j => { wx.dust = (j.current.pm10 || 0) > 150 || (j.current.dust || 0) > 100; todayKey = ''; })
      .catch(() => { /* تجاهل */ });
    fetch('https://api.open-meteo.com/v1/forecast?latitude=' + c[1] + '&longitude=' + c[2] + '&current=temperature_2m,weather_code' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=4')
      .then(r => r.json())
      .then(j => {
        $('temp').textContent = Math.round(j.current.temperature_2m);
        $('wdesc').textContent = WEATHER[j.current.weather_code] || '';
        $('weather').hidden = !cfg.weather;
        wxCode = j.current.weather_code;
        const dl = j.daily || {};
        wx.rainToday = (dl.precipitation_probability_max || [])[0] || 0;
        wx.days = (dl.time || []).slice(1, 4).map((t, i) => ({
          day: fmtWeekday.format(new Date(t + 'T12:00:00')),
          code: dl.weather_code[i + 1], max: Math.round(dl.temperature_2m_max[i + 1]), min: Math.round(dl.temperature_2m_min[i + 1]),
        }));
        $('fc').innerHTML = wx.days.map(d => '<div class="fd"><span class="fdn">' + esc(d.day) + '</span><span class="fdt">' + d.max + '° <small>' + d.min + '°</small></span><span class="fdw">' + esc(WEATHER[d.code] || '') + '</span></div>').join('');
        todayKey = '';
      })
      .catch(() => { $('weather').hidden = true; });
    weatherTimer = setTimeout(loadWeather, 30 * 60 * 1000);
  }

  // ===== شريط التذكيرات =====
  let tickerRot = null;
  function renderTicker() {
    const items = cfg.news.split('\n').map(s => s.trim()).filter(Boolean);
    const el = $('tickerText');
    el.innerHTML = items.map(s => s.replace(/[<>&]/g, ch => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[ch])))
      .join('<span class="sep">◆</span>');
    el.parentElement.parentElement.style.visibility = items.length ? 'visible' : 'hidden';
    clearInterval(tickerRot);
    if (cfg.theme === 'horizon') {
      // في «أفق»: تذكير واحد في كل مرة يتبدّل بهدوء
      let i = 0;
      const show = () => { el.textContent = items[i % items.length] || ''; };
      el.classList.add('rot'); show();
      if (items.length > 1) tickerRot = setInterval(() => {
        el.classList.add('fade');
        setTimeout(() => { i++; show(); el.classList.remove('fade'); }, 700);
      }, 8000);
      return;
    }
    el.classList.remove('rot', 'fade');
    requestAnimationFrame(() => {
      const track = el.parentElement.offsetWidth;
      const dist = track + el.offsetWidth;
      el.style.setProperty('--track', track + 'px');
      el.style.setProperty('--dur', Math.max(12, dist / 120) + 's');
      el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
    });
  }

  // ===== نتائج المباريات =====
  let scoresTimer = null;
  const esc = s => String(s).replace(/[<>&"']/g, ch => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[ch]));

  function showScores(list) {
    const stage = $('stage');
    if (!list || !list.length) { stage.classList.remove('has-scores'); return; }
    stage.classList.add('has-scores');
    const lg = LEAGUES.find(l => l[0] === cfg.league);
    const mixed = list.some(m => m.lg !== cfg.league);
    $('scoresTitle').textContent = !mixed && lg ? lg[1] : cfg.league ? 'المباريات' : 'مباريات فرقك';
    const rank = { in: 0, pre: 1, post: 2 };
    // اليوم أولاً (المفضلة ثم المباشر فالقادم فالمنتهي)، ثم القادمة بالترتيب، ثم نتائج أمس
    const grp = m => m.day === 0 ? 0 : m.day > 0 ? 1 : 2;
    list.sort((a, b) => grp(a) - grp(b) ||
      (grp(a) === 0 ? (b.main - a.main) || (b.fav - a.fav) || rank[a.state] - rank[b.state] : 0) ||
      (grp(a) === 2 ? b.date - a.date : a.date - b.date));
    const logo = u => /^https:\/\/[a-z0-9.]*espncdn\.com\//.test(u || '') ? '<img class="logo" src="' + esc(u) + '" alt="" onerror="this.style.visibility=\'hidden\'">' : '';
    const tm = (name, id) => '<span class="tm' + (id === String(cfg.fav) && cfg.fav ? ' main' : favIds().map(String).includes(id) ? ' fav' : '') + '">' + esc(name) + '</span>';
    const cards = list.map(m => {
      let st;
      if (m.state === 'in') st = '<span class="st live"><i></i>' + esc(m.half ? 'استراحة' : m.clock) + '</span>';
      else if (m.state === 'pre') {
        const t = hmParts(m.date.getHours(), m.date.getMinutes());
        const dl = dayLabel(m.date);
        st = '<span class="st">' + (m.postponed ? 'مؤجلة' : (dl ? dl + ' ' : '') + t.t + ' ' + t.ap) + '</span>';
      } else st = '<span class="st done">' + (m.day < 0 ? 'أمس · انتهت' : 'انتهت') + '</span>';
      const score = m.state === 'pre' ? '<b class="vs">×</b>'
        : '<b>' + esc(m.hs) + '</b><b class="dash">-</b><b>' + esc(m.as) + '</b>';
      return '<span class="m' + (m.state === 'in' ? ' is-live' : '') + (m.main ? ' is-main' : m.fav ? ' is-fav' : '') + '">' +
        logo(m.homeLogo) + tm(m.home, m.homeId) + '<span class="sc">' + score + '</span>' + tm(m.away, m.awayId) + logo(m.awayLogo) + st + '</span>';
    });
    scorePages = [];
    for (let i = 0; i < cards.length; i += 2) scorePages.push(cards.slice(i, i + 2));
    if (scorePage >= scorePages.length) scorePage = 0;
    renderScorePage();
  }
  // مباراتين في كل صفحة، وتتبدّل الصفحة كل 8 ثواني بتلاشي هادئ
  let scorePages = [], scorePage = 0;
  function renderScorePage() {
    const el = $('scoresText'), pg = scorePages[scorePage] || [];
    el.innerHTML = pg.join('');
    el.classList.toggle('single', pg.length === 1);
    $('scoresPager').textContent = scorePages.length > 1 ? (scorePage + 1) + ' من ' + scorePages.length : '';
  }
  setInterval(() => {
    if (scorePages.length < 2 || !$('stage').classList.contains('has-scores')) return;
    const el = $('scoresText');
    el.classList.add('fade');
    setTimeout(() => { scorePage = (scorePage + 1) % scorePages.length; renderScorePage(); el.classList.remove('fade'); }, 800);
  }, 8000);

  // المباريات: نتائج أمس، ومباريات اليوم، والقادمة خلال أسبوع
  // (للبطولة المختارة، ولفرقك المفضلة من كل البطولات)
  const DAY_MS = 86400000;
  const dayStart = t => { const x = new Date(t); x.setHours(0, 0, 0, 0); return x; };
  function dayLabel(date) {
    const diff = Math.round((dayStart(date) - dayStart(new Date())) / DAY_MS);
    if (diff === 0) return '';
    if (diff === -1) return 'أمس';
    if (diff === 1) return 'بكرة';
    return fmtWeekday.format(date);
  }
  let lastScores = [];
  // احتفال لما يسجّل فريق من فرقك المفضلة
  const goalSeen = {};
  function detectGoals(list, favs) {
    list.forEach(m => {
      if (m.state === 'pre') return;
      const hs = parseInt(m.hs, 10) || 0, as = parseInt(m.as, 10) || 0;
      const prev = goalSeen[m.id];
      goalSeen[m.id] = { hs, as };
      if (!prev || m.state !== 'in') return;
      const side = hs > prev.hs && favs.includes(m.homeId) ? 'home' : as > prev.as && favs.includes(m.awayId) ? 'away' : '';
      if (!side || cfg.goalFx === false) return;
      Extras.celebrate({ team: side === 'home' ? m.home : m.away, logo: side === 'home' ? m.homeLogo : m.awayLogo, home: m.home, away: m.away, hs, as });
    });
  }
  // تجربة الاحتفال من الرابط: ‎?goal=1‎
  if (new URLSearchParams(location.search).get('goal')) setTimeout(() => {
    const m = lastScores.find(x => x.state !== 'pre') || lastScores[0];
    Extras.celebrate(m ? { team: m.home, logo: m.homeLogo, home: m.home, away: m.away, hs: (parseInt(m.hs, 10) || 0) + 1, as: parseInt(m.as, 10) || 0 }
      : { team: 'فريقك', home: 'فريقك', away: 'الخصم', hs: 1, as: 0 });
  }, 6000);
  // عدد البطاقات الحمراء لفريق في مباراة
  function reds(comp, teamId) {
    return (comp.details || []).filter(d => d.redCard && d.team && d.team.id === teamId).length;
  }

  // ===== أليكسا (عن طريق Voice Monkey) =====
  // ينطق الأهداف والأذان على سماعة أمازون. الرمز يبقى في هذا الجهاز فقط ولا يُرسل لأي مكان غير Voice Monkey.
  const Alexa = (() => {
    const API = 'https://api-v3.voicemonkey.io/announce';
    const SEEN_KEY = 'vmSeen', SENT_KEY = 'vmSent';
    const readJ = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
    const writeJ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* تجاهل */ } };
    const ready = c => !!((c || cfg).vmToken && (c || cfg).vmDevice);
    const url = (c, text) => API + '?token=' + encodeURIComponent(c.vmToken) + '&device=' + encodeURIComponent(c.vmDevice) +
      '&speech=' + encodeURIComponent(text);

    // يرسل مرة وحدة لكل مفتاح، حتى لو انعادت الصفحة أو كانت مفتوحة في أكثر من مكان
    function say(key, text) {
      if (!ready()) return;
      const sent = readJ(SENT_KEY), now = Date.now();
      if (sent[key]) return;
      Object.keys(sent).forEach(k => { if (now - sent[k] > 3 * 86400000) delete sent[k]; });
      sent[key] = now; writeJ(SENT_KEY, sent);
      fetch(url(cfg, text), { mode: 'no-cors' }).catch(() => { /* بلا إنترنت: نتجاهل */ });
    }

    // تجربة من الإعدادات بالقيم المكتوبة الحين (قبل الحفظ)
    function test(c) {
      if (!ready(c)) { toast('اكتب الرمز ومعرّف السماعة أول'); return; }
      const u = url(c, 'مرحباً، أنا أليكسا. وصلتني تنبيهات ' + (c.name || 'الشاشة') + ' بنجاح');
      fetch(u).then(r => r.json().catch(() => ({})).then(j => {
        if (r.ok) toast('أرسلت التجربة، المفروض أليكسا يتكلم الحين');
        else if (r.status === 401) toast('الرمز (Token) غير صحيح');
        else if (r.status === 404) toast('معرّف السماعة (Device ID) غير صحيح');
        else toast('ما نجحت التجربة: ' + (j.error || r.status));
      })).catch(() => {
        // بعض المتصفحات تمنع قراءة الرد: نرسل بدون قراءة
        fetch(u, { mode: 'no-cors' }).then(() => toast('أرسلت التجربة. إذا ما تكلم أليكسا، تأكد من الرمز ومعرّف السماعة'))
          .catch(() => toast('ما فيه اتصال بالإنترنت'));
      });
    }

    // «ل» + الاسم: الهلال ← للهلال
    const lam = n => /^ال/.test(n) ? 'لل' + n.slice(2) : 'ل' + n;
    const score = m => m.home + ' ' + (parseInt(m.hs, 10) || 0) + '، ' + m.away + ' ' + (parseInt(m.as, 10) || 0);

    // يقارن كل مباراة لفرقك بآخر حالة شافها، وينطق الجديد فقط
    function matches(list) {
      const mode = cfg.vmMatches;
      if (!ready() || mode === 'off') return;
      const seen = readJ(SEEN_KEY), now = Date.now();
      list.forEach(m => {
        if (!(mode === 'all' ? m.fav : m.main) || m.postponed) return;
        const cur = { s: m.state, h: parseInt(m.hs, 10) || 0, a: parseInt(m.as, 10) || 0, hr: m.hr, ar: m.ar, t: now };
        const prev = seen[m.id];
        seen[m.id] = cur;
        if (!prev) return; // أول مرة نشوفها: ما ننطق شي قديم
        const id = 'm' + m.id + ':';
        if (prev.s === 'pre' && cur.s !== 'pre') say(id + 'ko', 'بدأت مباراة ' + m.home + ' و' + m.away);
        const goals = (cur.h - prev.h) + (cur.a - prev.a);
        if (goals === 1) {
          const who = cur.h > prev.h ? m.home : m.away;
          say(id + 'g' + cur.h + '-' + cur.a, 'هدف ' + lam(who) + '! النتيجة: ' + score(m));
        } else if (goals > 1) {
          say(id + 'g' + cur.h + '-' + cur.a, 'أهداف جديدة! النتيجة الحين: ' + score(m));
        }
        if (cur.hr > prev.hr) say(id + 'rh' + cur.hr, 'بطاقة حمراء ' + lam(m.home));
        if (cur.ar > prev.ar) say(id + 'ra' + cur.ar, 'بطاقة حمراء ' + lam(m.away));
        if (prev.s === 'in' && cur.s === 'post') {
          const res = cur.h === cur.a ? 'تعادل' : 'فوز ' + (cur.h > cur.a ? m.home : m.away);
          say(id + 'ft', 'انتهت المباراة. ' + res + '. النتيجة: ' + score(m));
        }
      });
      Object.keys(seen).forEach(k => { if (now - seen[k].t > 3 * 86400000) delete seen[k]; });
      writeJ(SEEN_KEY, seen);
    }

    // الأذان: أول دقيقتين من دخول الوقت
    function adhan(now, list) {
      const mode = cfg.vmAdhan;
      if (!ready() || mode === 'off') return;
      for (const p of list) {
        if (p.key === 'sunrise' || (mode === 'nofajr' && p.key === 'fajr')) continue;
        const d = now - p.time;
        if (d < 0 || d > 120000) continue;
        const fri = isFridayDhuhr(p);
        let text = 'حان الآن موعد أذان ' + (fri ? 'الجمعة' : p.name);
        if (!fri && cfg.iqama && p.iqama) text += '، والإقامة بعد ' + p.iqama + (p.iqama >= 3 && p.iqama <= 10 ? ' دقائق' : ' دقيقة');
        say('a' + now.toDateString() + p.key, text);
      }
    }

    return { say, test, matches, adhan };
  })();

  function loadScores() {
    clearTimeout(scoresTimer);
    const favs = favIds().map(String);
    const leagues = favs.length ? LEAGUES.map(l => l[0]).filter(Boolean) : (cfg.league ? [cfg.league] : []);
    if (!leagues.length) { showScores(null); return; }
    const today = dayStart(new Date());
    const from = new Date(today.getTime() - DAY_MS), to = new Date(today.getTime() + 8 * DAY_MS);
    // الخدمة تقبل شهر كامل: نطلب الأشهر اللي تغطي الفترة
    const months = [];
    for (const t of [from, today, to]) {
      const ym = t.getFullYear() + pad(t.getMonth() + 1);
      if (!months.includes(ym)) months.push(ym);
    }
    const jobs = [];
    leagues.forEach(lg => months.forEach(ym => jobs.push(
      fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/' + lg + '/scoreboard?dates=' + ym)
        .then(r => r.json()).then(j => ({ lg, j })).catch(() => null))));
    Promise.all(jobs)
      .then(res => {
        if (res.every(r => !r)) throw new Error('offline');
        const seen = new Set(), list = [];
        res.forEach(r => {
          if (!r) return;
          (r.j.events || []).forEach(ev => {
            const c = ev.competitions[0];
            const h = c.competitors.find(x => x.homeAway === 'home') || c.competitors[0];
            const a = c.competitors.find(x => x.homeAway === 'away') || c.competitors[1];
            const st = ev.status.type;
            const m = {
              lg: r.lg,
              home: teamAr(h.team), away: teamAr(a.team), homeId: h.team.id, awayId: a.team.id,
              homeLogo: h.team.logo, awayLogo: a.team.logo,
              main: !!cfg.fav && (h.team.id === String(cfg.fav) || a.team.id === String(cfg.fav)),
              fav: favs.includes(h.team.id) || favs.includes(a.team.id),
              id: ev.id, hs: h.score, as: a.score, state: st.state, date: new Date(ev.date),
              clock: ev.status.displayClock, half: st.name === 'STATUS_HALFTIME',
              postponed: st.name === 'STATUS_POSTPONED',
              hr: reds(c, h.team.id), ar: reds(c, a.team.id),
            };
            if (seen.has(ev.id) || m.date < from || m.date >= to) return;
            if (r.lg !== cfg.league && !m.fav) return;
            m.day = Math.round((dayStart(m.date) - today) / DAY_MS); // -1 أمس، 0 اليوم، 1+ قادمة
            seen.add(ev.id); list.push(m);
          });
        });
        // من البطولة المختارة: أقرب 10 مباريات قادمة فقط حتى ما يطول الشريط
        const upcoming = list.filter(m => m.day > 0 && !m.fav).sort((x, y) => x.date - y.date).slice(10);
        const shown = list.filter(m => !upcoming.includes(m));
        detectGoals(list, favs);
        Alexa.matches(list);
        lastScores = shown; showScores(shown);
        // كل دقيقة أثناء المباريات، وإلا كل 10 دقائق
        // وكل دقيقة كذلك قبل بداية مباراة لفريقك بربع ساعة، عشان ما يفوت أليكسا أول هدف
        const soon = list.some(m => m.fav && m.state === 'pre' && m.date - Date.now() < 15 * 60000 && Date.now() - m.date < 3 * 3600000);
        scoresTimer = setTimeout(loadScores, shown.some(m => m.state === 'in') || soon ? 60000 : 600000);
      })
      .catch(() => { showScores(null); scoresTimer = setTimeout(loadScores, 300000); });
  }

  function applyAll() {
    document.documentElement.dataset.theme = cfg.theme;
    $('placeName').textContent = cfg.name || ' ';
    $('placeCity').textContent = (CITIES[cfg.city] || CITIES[0])[0];
    cache.day = '';
    renderTicker();
    loadWeather();
    loadScores();
    tick();
    syncBridge();
    syncWatcher();
  }

  // ===== تنبيهات المباريات في الخلفية =====
  const FAV_KEYS = ['fav', 'fav2', 'fav3', 'fav4', 'fav5'];
  // كل الفرق المفضلة بدون تكرار، والأساسي أولها
  function favIds(c) {
    c = c || cfg;
    const out = [];
    FAV_KEYS.forEach(k => { const v = c[k]; if (v && TEAMS_BY_ID[v] && !out.includes(v)) out.push(v); });
    return out;
  }
  // أيام رمضان للسنة الجاية (بالتقويم الميلادي) حتى تحسب الخدمة العشاء صح بدون الواجهة
  let ramadanCache = { day: '', list: [] };
  function ramadanDays() {
    const now = new Date();
    const key = now.toDateString();
    if (ramadanCache.day === key) return ramadanCache.list;
    const list = [];
    for (let i = 0; i < 400; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 12);
      if (isRamadan(d)) list.push(d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()));
    }
    ramadanCache = { day: key, list };
    return list;
  }
  function syncWatcher() {
    if (!hasBridge() || !TvBridge.setWatcher) return;
    const c = CITIES[cfg.city] || CITIES[0];
    const adj = {}, iq = {};
    PKEYS.forEach(k => { adj[k] = cfg['adj_' + k] || 0; });
    IQ_KEYS.forEach(k => { iq[k] = cfg['iq_' + k] || 0; });
    const prayer = { lat: c[1], lng: c[2], adj, iq, iqama: !!cfg.iqama, ramadan: ramadanDays() };
    const favs = favIds();
    try {
      TvBridge.setWatcher(!!(cfg.alerts && favs.length), favs.join(','), cfg.fav ? String(cfg.fav) : '',
        JSON.stringify(TEAMS_BY_ID), !!cfg.bgPrayer, JSON.stringify(prayer));
      if (TvBridge.setSound) TvBridge.setSound(cfg.bgSound || 'high');
    } catch (e) { /* تجاهل */ }
  }
  const wantsOverlay = c => !!((c.alerts && favIds(c).length) || c.bgPrayer);
  // إذن «الظهور فوق التطبيقات»: يفتح شاشة الإذن إذا كانت موجودة في الجهاز
  function askOverlay() {
    if (!hasBridge() || !TvBridge.overlayStatus || TvBridge.overlayStatus() === 'granted') return;
    const r = TvBridge.openOverlaySettings();
    if (r === 'unsupported') toast('جهازك ما فيه إذن الظهور فوق التطبيقات، فبتطلع التنبيهات كرسالة أسفل الشاشة');
  }
  function renderAlertsNote() {
    const el = $('alertsNote');
    if (!hasBridge() || !TvBridge.overlayStatus) { el.textContent = 'التنبيهات في الخلفية تعمل داخل تطبيق التلفزيون فقط.'; return; }
    el.textContent = TvBridge.overlayStatus() === 'granted'
      ? 'الإذن مفعّل: تنبيهات المباريات والأذان والإقامة تظهر في زاوية الشاشة فوق أي تطبيق، حتى وأنت تشاهد فيلم.'
      : 'يحتاج إذن «الظهور فوق التطبيقات». بعد الحفظ يفتح لك الإعداد، فعّله لـ«شاشة المعلومات». إذا ما توفر، يطلع التنبيه كرسالة أسفل الشاشة.';
  }

  // ===== التعديل من الجوال =====
  const PKEYS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const IQ_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const hasBridge = () => typeof window.TvBridge !== 'undefined';

  // نرسل للتطبيق الإعدادات اللي تقدر صفحة الجوال تعدّلها
  function syncBridge() {
    if (!hasBridge()) return;
    const out = { name: cfg.name, news: cfg.news, events: cfg.events || '', alerts: !!cfg.alerts, bgPrayer: !!cfg.bgPrayer, teams: FAV_OPTS };
    FAV_KEYS.forEach(k => { out[k] = cfg[k] || 0; });
    IQ_KEYS.forEach(k => { out['iq_' + k] = cfg['iq_' + k]; });
    PKEYS.forEach(k => { out['adj_' + k] = cfg['adj_' + k] || 0; });
    try { TvBridge.setConfig(JSON.stringify(out)); } catch (e) { /* تجاهل */ }
  }

  // يناديها التطبيق لما توصل إعدادات من الجوال. نقبل فقط الحقول المعروفة وبحدود معقولة.
  window.applyRemote = function (str) {
    let d;
    try { d = JSON.parse(str); } catch (e) { return false; }
    if (!d || typeof d !== 'object') return false;
    const next = Object.assign({}, cfg);
    if (typeof d.name === 'string') next.name = d.name.trim().slice(0, 40);
    if (typeof d.news === 'string') next.news = d.news.slice(0, 4000);
    if (typeof d.events === 'string') next.events = d.events.slice(0, 2000);
    FAV_KEYS.forEach(k => { if (d[k] === 0 || (Number.isInteger(d[k]) && TEAMS_BY_ID[d[k]])) next[k] = d[k]; });
    if (typeof d.alerts === 'boolean') next.alerts = d.alerts;
    if (typeof d.bgPrayer === 'boolean') next.bgPrayer = d.bgPrayer;
    const intIn = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
    IQ_KEYS.forEach(k => { if (intIn(d['iq_' + k], 1, 60)) next['iq_' + k] = d['iq_' + k]; });
    PKEYS.forEach(k => { if (intIn(d['adj_' + k], -30, 30)) next['adj_' + k] = d['adj_' + k]; });
    cfg = next; save();
    if (!$('settings').hidden) closeSettings();
    applyAll();
    toast('تم تحديث الإعدادات من الجوال');
    return true;
  };

  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 5000);
  }

  // رمز QR والعنوان والرمز السري داخل الإعدادات
  function renderRemoteBox() {
    const box = $('remoteBox');
    // نسخة الويب (متصفح بدون التطبيق): ما فيه تعديل من الجوال ولا تنبيهات خلفية ولا تحديث
    box.hidden = !hasBridge();
    ['btnTest', 'btnUpdate'].forEach(id => { $(id).hidden = !hasBridge(); });
    const addr = hasBridge() ? TvBridge.getAddress() : '';
    if (!addr) {
      box.classList.add('off');
      $('rMsg').textContent = hasBridge()
        ? 'التلفزيون غير متصل بالشبكة. وصّله بالواي فاي عشان تقدر تعدّل من جوالك.'
        : 'التعديل من الجوال يعمل داخل تطبيق التلفزيون فقط.';
      return;
    }
    box.classList.remove('off');
    try {
      const qr = qrcode(0, 'M'); qr.addData(addr); qr.make();
      $('qr').innerHTML = qr.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
    } catch (e) { $('qr').textContent = ''; }
    $('rAddr').textContent = addr;
    $('rPin').textContent = TvBridge.getPin();
  }

  // ===== الإعدادات والتحكم بالريموت =====
  // 1 دقيقة، دقيقتان، 3–10 دقائق، 11+ دقيقة
  const minutesLabel = n => n === 1 ? 'دقيقة واحدة' : n === 2 ? 'دقيقتان' : n <= 10 ? n + ' دقائق' : n + ' دقيقة';
  const MINUTES = Array.from({ length: 60 }, (_, i) => [i + 1, minutesLabel(i + 1)]);
  // تقديم/تأخير المواقيت من -30 إلى +30 دقيقة
  const minGen = n => n === 1 ? 'دقيقة' : n === 2 ? 'دقيقتين' : n <= 10 ? n + ' دقائق' : n + ' دقيقة';
  const ADJ = Array.from({ length: 61 }, (_, i) => {
    const n = i - 30;
    return [n, n === 0 ? 'بدون تعديل' : (n > 0 ? 'تأخير ' : 'تقديم ') + minGen(Math.abs(n))];
  });
  const PRAY_OPTS = [[0, 'إيقاف']].concat(Array.from({ length: 26 }, (_, i) => [i + 5, minutesLabel(i + 5)]));
  // الفريق المفضل: الأندية السعودية أولاً (الكبار في البداية)، ثم بقية الأندية أبجدياً
  const SAUDI_IDS = [929, 817, 2276, 8346, 793, 8363, 18459, 22022, 13033, 21827, 21828, 21829, 21965, 21966,
    22028, 22029, 130899, 21964, 22023, 21446, 21833, 21834, 21835, 21831, 22021, 22024, 131746, 131747,
    22279, 130901, 131748, 21830];
  const FAV_OPTS = [[0, 'بدون']]
    .concat(SAUDI_IDS.filter(id => TEAMS_BY_ID[id]).map(id => [id, TEAMS_BY_ID[id]]))
    .concat(Object.keys(TEAMS_BY_ID).map(Number).filter(id => !SAUDI_IDS.includes(id))
      .map(id => [id, TEAMS_BY_ID[id]]).sort((a, b) => a[1].localeCompare(b[1], 'ar')));
  const CHOICES = {
    fAdjFajr: { key: 'adj_fajr', opts: ADJ },
    fAdjSunrise: { key: 'adj_sunrise', opts: ADJ },
    fAdjDhuhr: { key: 'adj_dhuhr', opts: ADJ },
    fAdjAsr: { key: 'adj_asr', opts: ADJ },
    fAdjMaghrib: { key: 'adj_maghrib', opts: ADJ },
    fAdjIsha: { key: 'adj_isha', opts: ADJ },
    fAdhan: { key: 'adhanScreen', opts: [[true, 'إظهار'], [false, 'إخفاء']] },
    fSound: { key: 'sound', opts: [[true, 'نغمة تنبيه'], [false, 'بدون صوت']] },
    fPray: { key: 'prayScreen', opts: PRAY_OPTS },
    fCity: { key: 'city', opts: CITIES.map((c, i) => [i, c[0]]) },
    fIqama: { key: 'iqama', opts: [[true, 'نعم'], [false, 'لا']] },
    fIqFajr: { key: 'iq_fajr', opts: MINUTES },
    fIqDhuhr: { key: 'iq_dhuhr', opts: MINUTES },
    fIqAsr: { key: 'iq_asr', opts: MINUTES },
    fIqMaghrib: { key: 'iq_maghrib', opts: MINUTES },
    fIqIsha: { key: 'iq_isha', opts: MINUTES },
    fClock: { key: 'h24', opts: [[false, '12 ساعة'], [true, '24 ساعة']] },
    fZoom: { key: 'zoom', opts: Array.from({ length: 11 }, (_, i) => { const z = 60 + i * 5; return [z, z + '%' + (z === 100 ? ' (الأصلي)' : '')]; }) },
    fTheme: { key: 'theme', opts: [['horizon', 'أفق (سماء حية)'], ['dark', 'داكن'], ['light', 'فاتح'], ['night', 'ليلي ذهبي'], ['teal', 'فيروزي'], ['dusk', 'غروب نحاسي']] },
    fLeague: { key: 'league', opts: LEAGUES },
    fFav: { key: 'fav', opts: FAV_OPTS },
    fFav2: { key: 'fav2', opts: FAV_OPTS },
    fFav3: { key: 'fav3', opts: FAV_OPTS },
    fFav4: { key: 'fav4', opts: FAV_OPTS },
    fFav5: { key: 'fav5', opts: FAV_OPTS },
    fBgPrayer: { key: 'bgPrayer', opts: [[true, 'تشغيل'], [false, 'إيقاف']] },
    fAlerts: { key: 'alerts', opts: [[true, 'تشغيل'], [false, 'إيقاف']] },
    fVmMatches: { key: 'vmMatches', opts: [['main', 'فريقي الأساسي فقط'], ['all', 'كل فرقي المفضلة'], ['off', 'إيقاف']] },
    fVmAdhan: { key: 'vmAdhan', opts: [['nofajr', 'كل الصلوات عدا الفجر'], ['all', 'كل الصلوات'], ['off', 'إيقاف']] },
    fBgSound: { key: 'bgSound', opts: [['high', 'عالي'], ['low', 'هادئ'], ['off', 'بدون صوت']] },
    fNight: { key: 'nightMode', opts: [[true, 'تلقائي'], [false, 'إيقاف']] },
    fSkyFx: { key: 'skyFx', opts: [[true, 'تشغيل'], [false, 'إيقاف']] },
    fWeather: { key: 'weather', opts: [[true, 'إظهار'], [false, 'إخفاء']] },
  };
  let draft = null, focusIdx = 0;
  const focusables = () => Array.from(document.querySelectorAll('#settings .row, #settings .btn')).filter(el => !el.hidden);

  function openSettings() {
    draft = Object.assign({}, cfg);
    $('fBgSound').hidden = !(hasBridge() && TvBridge.setSound); // الصوت يعمل داخل تطبيق التلفزيون فقط
    $('fName').value = draft.name;
    $('fNews').value = draft.news;
    $('fEvents').value = draft.events || '';
    $('fVmToken').value = draft.vmToken || '';
    $('fVmDevice').value = draft.vmDevice || '';
    for (const id in CHOICES) showChoice(id);
    renderRemoteBox();
    renderAlertsNote();
    renderUpdNote();
    const vv = window.visualViewport;
    $('dbg').textContent = 'مقاس الصفحة: ' + innerWidth + '×' + innerHeight + (vv ? ' · ' + Math.round(vv.width) + '×' + Math.round(vv.height) + ' ×' + vv.scale.toFixed(2) : '') +
      ' · كثافة ' + devicePixelRatio + ' · تكبير ' + (URL_ZOOM || cfg.zoom || 100) + '% · إصدار 2.6' +
      ' · خط لفتا: ' + (document.fonts && document.fonts.check ? (document.fonts.check('40px "AF Lifta"', 'بيت') ? 'محمّل' : 'غير محمّل') : 'غير معروف');
    $('settings').hidden = false;
    focusIdx = 0; setFocus();
  }
  function closeSettings() {
    $('settings').hidden = true;
    fit(); // لو أُلغي التعديل يرجع الحجم المحفوظ
    if (document.activeElement) document.activeElement.blur();
    draft = null;
  }
  function showChoice(id) {
    const c = CHOICES[id];
    const o = c.opts.find(o => o[0] === draft[c.key]) || c.opts[0];
    $(id).querySelector('.val').textContent = o[1];
  }
  function stepChoice(id, dir) {
    const c = CHOICES[id];
    let i = c.opts.findIndex(o => o[0] === draft[c.key]);
    i = (i + dir + c.opts.length) % c.opts.length;
    draft[c.key] = c.opts[i][0];
    showChoice(id);
    if (c.key === 'zoom') fit(draft.zoom); // معاينة مباشرة
  }
  function setFocus() {
    const f = focusables();
    focusIdx = (focusIdx + f.length) % f.length;
    f.forEach((el, i) => el.classList.toggle('focus', i === focusIdx));
    const el = f[focusIdx];
    if (document.activeElement && document.activeElement !== el) document.activeElement.blur();
    el.scrollIntoView({ block: 'nearest' });
    if (el.classList.contains('btn')) el.focus();
  }
  function doSave() {
    draft.name = $('fName').value.trim();
    draft.news = $('fNews').value;
    draft.events = $('fEvents').value.split('\n').map(x => x.trim()).filter(Boolean).join('\n').slice(0, 2000);
    draft.vmToken = $('fVmToken').value.trim();
    draft.vmDevice = $('fVmDevice').value.trim();
    const wasOn = wantsOverlay(cfg);
    cfg = draft; save(); closeSettings(); applyAll();
    // نطلب الإذن لما تنفعل التنبيهات، أو أول حفظ لو كانت مفعّلة من البداية
    if (wantsOverlay(cfg) && (!wasOn || !cfg.overlayAsked)) {
      cfg.overlayAsked = true; save();
      askOverlay();
    }
  }

  $('btnSave').addEventListener('click', doSave);

  // ===== دعم الماوس / مؤشر الريموت (مثل Fully Kiosk) =====
  // ضغطة على الشاشة الرئيسية تفتح الإعدادات
  // نسمع للضغط على مستوى الصفحة كلها (حتى خارج حدود الشاشة) وبكل أنواعه
  function tapOpen(e) {
    if (!$('settings').hidden || (e.target.closest && e.target.closest('#settings'))) return;
    if (e.cancelable) e.preventDefault();
    hideHint(); openSettings();
  }
  ['click', 'pointerup', 'touchend', 'mouseup'].forEach(t => document.addEventListener(t, tapOpen, true));
  // فتح الإعدادات من الرابط: أضف ‎#settings‎ في آخره
  function hashOpen() { if (/settings|اعدادات/.test(decodeURIComponent(location.hash)) && $('settings').hidden) openSettings(); }
  window.addEventListener('hashchange', hashOpen);
  setTimeout(hashOpen, 300);
  // ضغطة على خيار تغيّره: ◂ التالي، ▸ السابق، وباقي الصف = التالي
  document.querySelectorAll('#settings .row[data-kind="choice"]').forEach(row => {
    row.addEventListener('click', e => {
      const arr = e.target.closest('.arr');
      const dir = arr && arr.textContent.trim() === '▸' ? -1 : 1;
      focusIdx = focusables().indexOf(row); setFocus();
      stepChoice(row.id, dir);
    });
  });
  // ===== التحديث من داخل التطبيق =====
  let updState = '';
  function renderUpdNote(text) {
    if (!hasBridge()) { $('updNote').textContent = 'هذي نسخة الويب، وتتحدث لحالها كل ما فتحتها.'; return; }
    const v = TvBridge.appVersion ? TvBridge.appVersion() : '';
    $('updNote').textContent = text || ('النسخة الحالية: ' + (v || '—') + '. اضغط الزر عشان يدوّر على نسخة أحدث وينزّلها.');
  }
  // يناديها التطبيق بنتيجة الفحص أو التنزيل
  window.onUpdate = function (state, text) {
    updState = state;
    if (!$('settings').hidden) renderUpdNote(text);
    if (state === 'available' && $('settings').hidden) toast('فيه نسخة جديدة من التطبيق: افتح الإعدادات واضغط «تحديث التطبيق»');
    if (state === 'error' || state === 'permission') toast(text);
  };
  $('btnUpdate').addEventListener('click', () => {
    if (!hasBridge() || !TvBridge.installUpdate) { renderUpdNote('التحديث يعمل داخل تطبيق التلفزيون فقط.'); return; }
    renderUpdNote('جاري البحث عن تحديث…');
    TvBridge.installUpdate();
  });
  // فحص هادئ بعد التشغيل بدقيقة، ثم مرة كل يوم
  if (hasBridge() && TvBridge.checkUpdate) {
    setTimeout(function chk() { try { TvBridge.checkUpdate(); } catch (e) { /* تجاهل */ } setTimeout(chk, 86400000); }, 60000);
  }

  $('btnTest').addEventListener('click', () => {
    if (hasBridge() && TvBridge.testAlert) { TvBridge.testAlert(); askOverlay(); }
    else toast('التنبيه التجريبي يعمل داخل تطبيق التلفزيون فقط');
  });
  $('btnCancel').addEventListener('click', closeSettings);
  $('btnVmTest').addEventListener('click', () => Alexa.test({ name: $('fName').value.trim(), vmToken: $('fVmToken').value.trim(), vmDevice: $('fVmDevice').value.trim() }));

  document.addEventListener('keydown', e => {
    const k = e.key;
    hideHint();
    if ($('settings').hidden) {
      // أي زر غير الأسهم والرجوع يفتح الإعدادات (OK/Enter/Select/المنيو/الأرقام…)
      if (!/^(Arrow|Escape|GoBack|BrowserBack|Back|Audio|Volume|Media|Channel)/.test(k) && e.keyCode !== 4) { e.preventDefault(); openSettings(); }
      return;
    }
    const f = focusables();
    const el = f[focusIdx];
    const typing = document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName);

    if (k === 'Escape' || k === 'GoBack' || k === 'BrowserBack') {
      e.preventDefault();
      if (typing) { document.activeElement.blur(); } else { closeSettings(); }
      return;
    }
    if (typing && k !== 'ArrowDown' && k !== 'ArrowUp') return; // أثناء الكتابة اترك المفاتيح للحقل
    if (typing && document.activeElement.tagName === 'TEXTAREA') {
      // داخل حقل التذكيرات: الأسهم تتحرك بين السطور إلا عند الأطراف
      const ta = document.activeElement;
      if (k === 'ArrowUp' && ta.selectionStart > ta.value.indexOf('\n') && ta.value.indexOf('\n') !== -1) return;
      if (k === 'ArrowDown' && ta.selectionEnd <= ta.value.lastIndexOf('\n')) return;
    }

    if (k === 'ArrowDown') { e.preventDefault(); focusIdx++; setFocus(); }
    else if (k === 'ArrowUp') { e.preventDefault(); focusIdx--; setFocus(); }
    else if ((k === 'ArrowLeft' || k === 'ArrowRight') && el.dataset.kind === 'choice') {
      e.preventDefault();
      // في الواجهة العربية: اليسار = التالي
      stepChoice(el.id, k === 'ArrowLeft' ? 1 : -1);
    } else if ((k === 'ArrowLeft' || k === 'ArrowRight') && el.classList.contains('btn')) {
      e.preventDefault();
      focusIdx += k === 'ArrowLeft' ? 1 : -1; setFocus();
    } else if (k === 'Enter') {
      e.preventDefault();
      if (el.dataset.kind === 'text') el.querySelector('input,textarea').focus();
      else if (el.dataset.kind === 'choice') stepChoice(el.id, 1);
      else if (el.classList.contains('btn')) el.click();
    }
  });

  // زر الرجوع في الريموت (يناديه تطبيق أندرويد): يرجّع true إذا تعامل معه
  window.tvBack = function () {
    if ($('settings').hidden) return false;
    const a = document.activeElement;
    if (a && /INPUT|TEXTAREA/.test(a.tagName)) a.blur(); else closeSettings();
    return true;
  };

  let hintTimer = setTimeout(hideHint, 15000);
  function hideHint() { clearTimeout(hintTimer); $('hint').classList.add('gone'); }

  applyAll();
  setInterval(tick, 1000);
})();
