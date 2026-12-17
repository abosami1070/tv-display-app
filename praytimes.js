// حساب مواقيت الصلاة محلياً بدون إنترنت — طريقة أم القرى
// (الفجر 18.5°، العشاء بعد المغرب بـ 90 دقيقة، و120 دقيقة في رمضان)
(function (global) {
  const rad = d => d * Math.PI / 180;
  const deg = r => r * 180 / Math.PI;
  const sin = d => Math.sin(rad(d));
  const cos = d => Math.cos(rad(d));
  const tan = d => Math.tan(rad(d));
  const arcsin = x => deg(Math.asin(x));
  const arccos = x => deg(Math.acos(Math.max(-1, Math.min(1, x))));
  const arctan2 = (y, x) => deg(Math.atan2(y, x));
  const arccot = x => deg(Math.atan(1 / x));
  const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };
  const fixAngle = a => fix(a, 360);
  const fixHour = a => fix(a, 24);

  function julian(year, month, day) {
    if (month <= 2) { year -= 1; month += 12; }
    const A = Math.floor(year / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
  }

  function sunPosition(jd) {
    const D = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * D);
    const q = fixAngle(280.459 + 0.98564736 * D);
    const L = fixAngle(q + 1.915 * sin(g) + 0.020 * sin(2 * g));
    const e = 23.439 - 0.00000036 * D;
    const RA = arctan2(cos(e) * sin(L), cos(L)) / 15;
    return { declination: arcsin(sin(e) * sin(L)), equation: q / 15 - fixHour(RA) };
  }

  // يرجّع أوقات اليوم كساعات عشرية بالتوقيت المحلي للجهاز
  function compute(date, lat, lng, opts) {
    opts = opts || {};
    const tz = -date.getTimezoneOffset() / 60;
    const jDate = julian(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);

    const midDay = t => fixHour(12 - sunPosition(jDate + t).equation);
    const sunAngleTime = (angle, t, ccw) => {
      const decl = sunPosition(jDate + t).declination;
      const noon = midDay(t);
      const T = arccos((-sin(angle) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat))) / 15;
      return noon + (ccw ? -T : T);
    };
    const asrTime = (factor, t) => {
      const decl = sunPosition(jDate + t).declination;
      return sunAngleTime(-arccot(factor + tan(Math.abs(lat - decl))), t);
    };

    // تمريرتان لتحسين الدقة
    let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18 };
    for (let i = 0; i < 2; i++) {
      const p = {}; for (const k in t) p[k] = t[k] / 24;
      t = {
        fajr: sunAngleTime(18.5, p.fajr, true),
        sunrise: sunAngleTime(0.833, p.sunrise, true),
        dhuhr: midDay(p.dhuhr),
        asr: asrTime(1, p.asr),
        maghrib: sunAngleTime(0.833, p.maghrib),
      };
    }
    const adj = tz - lng / 15;
    for (const k in t) t[k] += adj;
    t.dhuhr += 1 / 60; // احتياط دقيقة بعد الزوال
    t.isha = t.maghrib + (opts.ramadan ? 120 : 90) / 60;
    return t;
  }

  global.PrayTimes = { compute };
})(window);
