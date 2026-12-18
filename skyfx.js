// حركة السماء في مظهر «أفق»: نجوم تتلألأ، شهب، سحاب يمشي، مطر وبرق
// لوحة رسم وحدة، بمعدل إطارات منخفض عشان الأجهزة الضعيفة
(function () {
  'use strict';
  const W = 1920, H = 1080;
  let cv, g, running = false, last = 0, raf = 0;
  const st = { on: true, stars: 1, day: 0, horizon: 640, wx: 'clear', dust: false };
  let motes = [];

  // نوع الطقس من رمز Open-Meteo
  function kind(code) {
    if (code == null) return 'clear';
    if (code >= 95) return 'storm';
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if (code >= 51 && code <= 57) return 'drizzle';
    if (code === 3 || code === 45 || code === 48) return 'cloudy';
    if (code === 2) return 'partly';
    if (code === 1) return 'few';
    return 'clear';
  }
  const CLOUDS = { clear: 2, few: 3, partly: 6, cloudy: 10, drizzle: 9, rain: 11, storm: 12 };
  const DENSE = { clear: .35, few: .45, partly: .6, cloudy: .85, drizzle: .8, rain: .9, storm: .95 };
  const RAIN = { drizzle: 90, rain: 200, storm: 260 };

  let rnd = Math.random;
  // صور سحب جاهزة (فاتحة للنهار وغامقة لليل) حتى الرسم يكون رخيص
  const sprites = { light: [], dark: [] };
  function makeCloud(w, h, light, seed) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) {
      const cx = w * (.12 + r() * .76), cy = h * (.45 + r() * .3), rad = h * (.18 + r() * .3);
      const gr = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
      const col = light ? '255,255,255' : '58,66,92';
      gr.addColorStop(0, 'rgba(' + col + ',.55)'); gr.addColorStop(1, 'rgba(' + col + ',0)');
      x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, rad, 0, 6.283); x.fill();
    }
    return c;
  }
  function buildSprites() {
    [[620, 200, 3], [460, 160, 9], [760, 230, 21], [380, 130, 33]].forEach(([w, h, sd]) => {
      sprites.light.push(makeCloud(w, h, true, sd));
      sprites.dark.push(makeCloud(w, h, false, sd));
    });
  }

  let clouds = [], drops = [], twinkles = [], meteors = [], flash = 0, nextMeteor = 0, nextBolt = 0, cloudKind = '';
  const cloudY = () => 10 + rnd() * Math.max(40, st.horizon * .32 - 60);
  function setupClouds() {
    const n = CLOUDS[st.wx] || 2;
    clouds = [];
    for (let i = 0; i < n; i++) {
      const sp = i % sprites.light.length;
      const scale = .7 + rnd() * .6;
      clouds.push({ sp, x: rnd() * (W + 800) - 400, y: cloudY(),
        s: scale, v: 6 + rnd() * 10, a: DENSE[st.wx] * (.6 + rnd() * .4) });
    }
    cloudKind = st.wx;
  }
  function setupDrops() {
    const n = RAIN[st.wx] || 0;
    drops = [];
    for (let i = 0; i < n; i++) drops.push(newDrop(true));
  }
  function newDrop(any) {
    return { x: rnd() * (W + 200), y: any ? rnd() * st.horizon : -40 - rnd() * 200, l: 16 + rnd() * 18, v: 900 + rnd() * 500, a: .25 + rnd() * .35 };
  }
  function setupTwinkles() {
    twinkles = [];
    for (let i = 0; i < 70; i++) twinkles.push({ x: rnd() * W, y: Math.pow(rnd(), 1.4) * 620, r: .8 + rnd() * 1.4, p: rnd() * 6.28, f: .6 + rnd() * 1.6 });
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    const rainy = !!RAIN[st.wx];
    const fps = rainy || meteors.length ? 30 : 15;
    if (t - last < 1000 / fps) return;
    const dt = Math.min(.1, (t - last) / 1000 || 0); last = t;
    if (cloudKind !== st.wx) { setupClouds(); setupDrops(); }
    g.clearRect(0, 0, W, H);
    const night = st.stars, now = t / 1000;
    const clearSky = !rainy && st.wx !== 'cloudy' && !st.dust;

    // نجوم تتلألأ
    if (night > .05) {
      for (const s of twinkles) {
        const a = night * (.25 + .75 * Math.pow(.5 + .5 * Math.sin(now * s.f + s.p), 3)) * (clearSky ? 1 : .3);
        if (s.y > st.horizon - 140) continue;
        g.globalAlpha = a; g.fillStyle = '#FFFFFF';
        g.beginPath(); g.arc(s.x, s.y, s.r, 0, 6.283); g.fill();
        if (a > .7) { g.globalAlpha = a * .35; g.fillRect(s.x - s.r * 4, s.y - .5, s.r * 8, 1); g.fillRect(s.x - .5, s.y - s.r * 4, 1, s.r * 8); }
      }
    }
    // شهب بالليل والسماء صافية
    if (night > .6 && clearSky && now > nextMeteor) {
      if (nextMeteor) meteors.push({ x: 300 + rnd() * 1500, y: 20 + rnd() * 220, vx: -(560 + rnd() * 240), vy: 230 + rnd() * 120, life: 0, max: 1 + rnd() * .4 });
      nextMeteor = now + 12 + rnd() * 30;
    }
    meteors = meteors.filter(m => {
      m.life += dt; m.x += m.vx * dt; m.y += m.vy * dt;
      const k = 1 - m.life / m.max; if (k <= 0) return false;
      const tx = m.x - m.vx * .3, ty = m.y - m.vy * .3;
      g.globalAlpha = k * night; g.fillStyle = '#FFFFFF';
      g.beginPath(); g.arc(m.x, m.y, 2.6, 0, 6.283); g.fill();
      g.globalAlpha = .35 * k * night; g.beginPath(); g.arc(m.x, m.y, 7, 0, 6.283); g.fill();
      const gr = g.createLinearGradient(m.x, m.y, tx, ty);
      gr.addColorStop(0, 'rgba(255,248,230,' + (.95 * k * night) + ')'); gr.addColorStop(1, 'rgba(255,248,230,0)');
      g.globalAlpha = 1; g.strokeStyle = gr; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(tx, ty); g.stroke();
      return true;
    });
    // غبار: سماء رملية وذرات تمشي مع الريح
    if (st.dust) {
      const gr = g.createLinearGradient(0, 0, 0, st.horizon + 40);
      gr.addColorStop(0, 'rgba(150,118,80,.42)'); gr.addColorStop(1, 'rgba(214,170,112,.62)');
      g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(0, 0, W, st.horizon + 40);
      if (!motes.length) for (let i = 0; i < 140; i++) motes.push({ x: rnd() * W, y: rnd() * (st.horizon + 30), r: .8 + rnd() * 2, v: 40 + rnd() * 90, a: .15 + rnd() * .35 });
      g.fillStyle = '#E8CFA2';
      for (const m of motes) {
        m.x += m.v * dt; m.y += Math.sin((now + m.x) * .01) * .15;
        if (m.x > W + 5) { m.x = -5; m.y = rnd() * (st.horizon + 30); }
        g.globalAlpha = m.a; g.beginPath(); g.arc(m.x, m.y, m.r, 0, 6.283); g.fill();
      }
    }
    // غيم ثقيل: السماء تصير رمادية
    const gray = { cloudy: .3, drizzle: .32, rain: .42, storm: .5 }[st.wx] || 0;
    if (gray) {
      const gr = g.createLinearGradient(0, 0, 0, st.horizon);
      gr.addColorStop(0, 'rgba(40,46,62,' + gray + ')'); gr.addColorStop(1, 'rgba(70,76,92,' + gray * .7 + ')');
      g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(0, 0, W, st.horizon);
    }
    // سحاب يمشي
    const day = st.day;
    for (const c of clouds) {
      c.x += c.v * dt;
      const L = sprites.light[c.sp], D = sprites.dark[c.sp], w = L.width * c.s, h = L.height * c.s;
      if (c.x > W + 40) { c.x = -w - rnd() * 300; c.y = cloudY(); }
      const heavy = rainy || st.wx === 'cloudy';
      g.globalAlpha = c.a * (heavy ? .45 : 1) * day; if (g.globalAlpha > .01) g.drawImage(L, c.x, c.y, w, h);
      g.globalAlpha = c.a * (heavy ? 1 : (1 - day) * .9 + .1); if (g.globalAlpha > .01) g.drawImage(D, c.x, c.y, w, h);
    }
    // مطر
    if (rainy) {
      g.globalAlpha = 1; g.strokeStyle = 'rgba(190,208,235,.55)'; g.lineWidth = 1.6; g.lineCap = 'round';
      g.beginPath();
      for (const d of drops) {
        d.y += d.v * dt; d.x -= d.v * .18 * dt;
        if (d.y > st.horizon + 30) Object.assign(d, newDrop(false));
        g.moveTo(d.x, d.y); g.lineTo(d.x + d.l * .18, d.y - d.l);
      }
      g.stroke();
    }
    // برق
    if (st.wx === 'storm') {
      if (now > nextBolt) { flash = 1; nextBolt = now + 6 + rnd() * 14; }
      if (flash > 0) {
        g.globalAlpha = flash * (flash > .7 ? .55 : .3); g.fillStyle = '#DDE6FF'; g.fillRect(0, 0, W, st.horizon + 40);
        flash -= dt * (flash > .7 ? 6 : 2.5);
      }
    }
    g.globalAlpha = 1;
  }

  function shoot() {
    meteors.push({ x: 600 + rnd() * 1200, y: 30 + rnd() * 160, vx: -(560 + rnd() * 240), vy: 230 + rnd() * 120, life: 0, max: 1.2 });
  }
  window.SkyFx = {
    kind, shoot,
    set(o) {
      Object.assign(st, o);
      if (!cv) {
        cv = document.getElementById('hzFx'); if (!cv || !cv.getContext) return;
        g = cv.getContext('2d'); buildSprites(); setupTwinkles();
      }
      const want = st.on;
      if (want && !running) { running = true; last = 0; setupClouds(); setupDrops(); raf = requestAnimationFrame(frame); cv.style.display = ''; }
      if (!want && running) { running = false; cancelAnimationFrame(raf); g.clearRect(0, 0, W, H); cv.style.display = 'none'; }
    },
  };
})();
