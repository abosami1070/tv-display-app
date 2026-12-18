// إضافات الشاشة: بطاقة «اليوم»، الهلال الحقيقي، مناسبات العائلة، احتفال الأهداف
(function () {
  'use strict';
  const HF = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' });
  const DAY = 86400000;
  const pad = n => String(n).padStart(2, '0');

  // التاريخ الهجري (أم القرى) كأرقام
  function hijri(d) {
    const o = {};
    HF.formatToParts(d).forEach(x => { if (x.type === 'day' || x.type === 'month' || x.type === 'year') o[x.type] = parseInt(x.value, 10); });
    return { d: o.day, m: o.month, y: o.year };
  }
  const noon = d => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
  // كم يوم باقي على تاريخ هجري (شهر/يوم) خلال سنة
  const untilCache = {};
  function daysUntilHijri(now, m, d) {
    const key = now.toDateString() + m + '/' + d;
    if (key in untilCache) return untilCache[key];
    const base = noon(now);
    let res = -1;
    for (let i = 0; i <= 390; i++) {
      const h = hijri(new Date(base.getTime() + i * DAY));
      if (h.m === m && h.d === d) { res = i; break; }
    }
    untilCache[key] = res;
    return res;
  }
  function daysAr(n) {
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومين';
    if (n <= 10) return n + ' أيام';
    return n + ' يوم';
  }

  // أيقونات خطية صغيرة
  const I = {
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9c-1-3-5-4.5-5.5-2S10 9 12 9zm0 0c1-3 5-4.5 5.5-2S14 9 12 9z"/></svg>',
    rain: '<svg viewBox="0 0 24 24"><path d="M7 15a4.5 4.5 0 1 1 1-8.9A6 6 0 0 1 19 8a4 4 0 0 1-1 7.9z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/></svg>',
    dust: '<svg viewBox="0 0 24 24"><path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/></svg>',
    food: '<svg viewBox="0 0 24 24"><path d="M5 11h14a7 7 0 0 1-14 0zM9 4c0 1.5 1 1.5 1 3M13 3c0 1.5 1 1.5 1 3M3 21h18"/></svg>',
  };

  // مناسبات العائلة: كل سطر فيه تاريخ يوم/شهر، مثل «عيد ميلاد سارة 15/3»
  function parseEvents(txt) {
    return String(txt || '').split('\n').map(l => {
      const m = l.match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})/);
      if (!m) return null;
      const d = +m[1], mo = +m[2];
      if (d < 1 || d > 31 || mo < 1 || mo > 12) return null;
      const text = l.replace(m[0], '').replace(/[\s:–\-|،,]+$/, '').replace(/^[\s:–\-|،,]+/, '').trim();
      return text ? { d, m: mo, text } : null;
    }).filter(Boolean);
  }
  function daysUntilGreg(now, d, m) {
    const t = noon(now);
    let x = new Date(t.getFullYear(), m - 1, d, 12);
    if (x < t - DAY / 2) x = new Date(t.getFullYear() + 1, m - 1, d, 12);
    return Math.round((x - t) / DAY);
  }

  // بنود البطاقة حسب الوقت. P: أوقات اليوم {fajr, sunrise, dhuhr, asr, maghrib, isha} كـ Date
  function todayItems(now, P, opt) {
    const out = [];
    const add = (icon, text, tone) => out.push({ icon: I[icon], text, tone: tone || '' });
    const afterMaghrib = now >= P.maghrib;
    // اليوم الهجري يبدأ من المغرب
    const hNow = hijri(now), hEve = afterMaghrib ? hijri(new Date(now.getTime() + DAY)) : hNow;
    const wd = now.getDay();
    const fmt = opt.fmt;

    // المناسبات الكبيرة أولاً
    if (hNow.m === 9) {
      add('moon', 'رمضان كريم · اليوم ' + hNow.d + ' من رمضان', 'gold');
      if (now >= P.isha || now < P.fajr) add('food', 'السحور · الإمساك ' + fmt(new Date(P.fajr.getTime() - 10 * 60000)), 'gold');
      if (hEve.d >= 21 && afterMaghrib && hEve.d % 2 === 1) add('star', 'من ليالي العشر الأواخر الوترية: تحرّوا ليلة القدر', 'gold');
      else if (hEve.d >= 21) add('star', 'العشر الأواخر من رمضان', 'gold');
      const e = daysUntilHijri(now, 10, 1);
      if (e > 0 && e <= 10) add('cal', 'باقي على عيد الفطر ' + daysAr(e));
    } else {
      const r = daysUntilHijri(now, 9, 1);
      if (r > 0 && r <= 60) add('cal', 'باقي على رمضان ' + daysAr(r));
    }
    if (hNow.m === 10 && hNow.d <= 3) add('star', 'عيدكم مبارك، وكل عام وأنتم بخير', 'gold');
    if (hNow.m === 12) {
      if (hNow.d <= 8) add('cal', 'عشر ذي الحجة · باقي على يوم عرفة ' + daysAr(9 - hNow.d));
      if (hNow.d === 8 && afterMaghrib) add('star', 'بكرة يوم عرفة: صيامه يكفّر سنتين', 'gold');
      if (hNow.d === 9) add('star', 'يوم عرفة: صيامه يكفّر السنة الماضية والباقية', 'gold');
      if (hNow.d >= 10 && hNow.d <= 13) add('star', 'عيد الأضحى مبارك، وكل عام وأنتم بخير', 'gold');
    }
    if (hNow.m === 1 && hNow.d === 1) add('star', 'عام هجري سعيد ' + hNow.y + ' هـ', 'gold');
    if (hNow.m === 1 && (hEve.d === 9 || hEve.d === 10) && (afterMaghrib || hNow.d === hEve.d))
      add('moon', (afterMaghrib ? 'بكرة ' : 'اليوم ') + (hEve.d === 9 ? 'تاسوعاء' : 'عاشوراء') + ': يُستحب صيامه');

    // مناسبات العائلة
    parseEvents(opt.events).forEach(ev => {
      const n = daysUntilGreg(now, ev.d, ev.m);
      if (n === 0) add('gift', ev.text + ' اليوم 🎉', 'gold');
      else if (n === 1) add('gift', 'بكرة: ' + ev.text);
      else if (n <= 3) add('gift', 'بعد ' + daysAr(n) + ': ' + ev.text);
    });

    // الطقس
    if (opt.dust) add('dust', 'غبار في الجو: سكّروا النوافذ، وانتبهوا لمرضى الحساسية', 'warn');
    if (opt.rainToday >= 50) add('rain', 'أمطار متوقعة اليوم بنسبة ' + opt.rainToday + '٪', 'warn');

    // الجمعة
    if (wd === 4 && afterMaghrib) add('book', 'ليلة الجمعة: أكثروا من الصلاة على النبي ﷺ');
    if (wd === 5 && !afterMaghrib) add('book', 'يوم الجمعة: سورة الكهف، والإكثار من الصلاة على النبي ﷺ');

    // الصيام المستحب
    if (hNow.m !== 9) {
      if ((wd === 0 || wd === 3) && afterMaghrib) add('moon', 'بكرة ' + (wd === 0 ? 'الاثنين' : 'الخميس') + ': صيام سنة لمن أراد');
      if (hEve.d === 13 && afterMaghrib) add('moon', 'بكرة أول الأيام البيض (13 و14 و15)');
      else if (hNow.d >= 13 && hNow.d <= 15 && !afterMaghrib) add('moon', 'الأيام البيض · اليوم ' + hNow.d + ' من الشهر');
    }

    // الأذكار
    if (now >= P.fajr && now < new Date(P.sunrise.getTime() + 90 * 60000)) add('sun', 'أذكار الصباح');
    if (now >= P.asr && now < P.isha) add('moon', 'أذكار المساء');
    return out;
  }

  // ===== الهلال الحقيقي =====
  const SYN = 29.530588853, EPOCH = Date.UTC(2000, 0, 6, 18, 14);
  function moonAge(now) { return (((now - EPOCH) / DAY) % SYN + SYN) % SYN; }
  // مسار الجزء المضيء من القمر (نصف قطر 40 حول 50،50)، والإضاءة من اليمين وقت التزايد
  function moonPath(age) {
    const r = 40, ph = age / SYN;
    const k = Math.cos(2 * Math.PI * ph); // 1 محاق، -1 بدر
    const rx = Math.abs(k) * r;
    const waxing = ph < .5;
    // نصف الدائرة المضيء
    const outer = waxing ? 'M50 10 A40 40 0 0 1 50 90' : 'M50 10 A40 40 0 0 0 50 90';
    // خط الفصل: يرجع للأعلى، يميل للجهة المضيئة إذا هلال، وللمظلمة إذا أحدب
    const crescent = k > 0;
    const sweep = waxing ? (crescent ? 0 : 1) : (crescent ? 1 : 0);
    return { d: outer + ' A' + rx.toFixed(2) + ' 40 0 0 ' + sweep + ' 50 10 Z', lit: (1 - k) / 2 };
  }

  // ===== احتفال الهدف =====
  function celebrate(o) {
    const st = document.getElementById('stage');
    const old = document.getElementById('goal'); if (old) old.remove();
    const el = document.createElement('div');
    el.id = 'goal'; el.className = 'goal';
    let conf = '';
    const cols = ['#F2C27B', '#FFFFFF', '#7BE0B3', '#FF9E7A', '#9CC8FF'];
    for (let i = 0; i < 46; i++) {
      conf += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;background:' + cols[i % cols.length] +
        ';animation-delay:' + (Math.random() * 1.2).toFixed(2) + 's;animation-duration:' + (2.6 + Math.random() * 2).toFixed(2) + 's;transform:rotate(' + Math.round(Math.random() * 360) + 'deg)"></i>';
    }
    const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
    const logo = /^https:\/\/[a-z0-9.]*espncdn\.com\//.test(o.logo || '') ? '<img src="' + esc(o.logo) + '" alt="">' : '';
    el.innerHTML = '<div class="goal-conf">' + conf + '</div><div class="goal-in">' + logo +
      '<div class="goal-word">قووووول!</div><div class="goal-team">' + esc(o.team) + '</div>' +
      '<div class="goal-score"><span>' + esc(o.home) + '</span><b>' + esc(o.hs) + ' - ' + esc(o.as) + '</b><span>' + esc(o.away) + '</span></div></div>';
    st.appendChild(el);
    setTimeout(() => el.classList.add('out'), 8500);
    setTimeout(() => el.remove(), 9500);
  }

  window.Extras = { hijri, todayItems, parseEvents, moonAge, moonPath, celebrate, pad };
})();
