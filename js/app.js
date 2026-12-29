const app = document.getElementById('app');
const KEY = 'codely-v1';
const MAX_HEARTS = 5;

// ---------- ذخیره‌سازی ----------
const fresh = () => ({ xp: 0, streak: 0, lastDay: '', done: [], course: 'js' });
let state = fresh();
try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

// ---------- ابزارها ----------
const fa = n => n.toLocaleString('fa-IR');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const img = name => `<img src="assets/mascot/${name}.png" alt="">`;
const icon = name => `<img class="ico" src="assets/icons/${name}.png" alt="">`;
const shuffle = a => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
// گزینه‌های کدی چپ‌به‌راست نمایش داده می‌شوند
const text = s => /[\u0600-\u06FF]/.test(s) ? esc(s) : `<bdi class="ltr">${esc(s)}</bdi>`;
const dayKey = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toDateString(); };
const streakNow = () => [dayKey(), dayKey(-1)].includes(state.lastDay) ? state.streak : 0;

// ---------- صفحه اصلی ----------
function home() {
  const course = COURSES[state.course] || COURSES.js;
  const LESSONS = course.lessons;
  const next = LESSONS.findIndex(l => !state.done.includes(l.id));
  const shift = [0, 60, 90, 30, -50];
  app.innerHTML = `
    <header class="top"><span class="logo">Codely</span><span>🔥 ${fa(streakNow())}</span><span>${icon('star')} ${fa(state.xp)}</span></header>
    <div class="tabs">${Object.entries(COURSES).map(([id, c]) =>
      `<button data-course="${id}" class="${c === course ? 'sel' : ''}">${icon(c.icon)}<span>${c.name}</span></button>`).join('')}</div>
    <section class="hero">${img(next < 0 ? 'love' : 'hello')}
      <div><b>${next < 0 ? `آفرین! دوره‌ی <bdi>${course.name}</bdi> را تمام کردی.` : `سلام! بیا <bdi>${course.name}</bdi> یاد بگیریم.`}</b></div></section>
    <nav class="path">${LESSONS.map((l, i) => {
      const done = state.done.includes(l.id), open = i === next;
      return `<div class="node ${done ? 'done' : open ? 'open' : ''}" style="--x:${shift[i % shift.length]}px">
        <button data-i="${i}" ${done || open ? '' : 'disabled'} aria-label="${l.title}">${icon(l.icon)}${done ? '<i>✓</i>' : open ? '' : '<i>🔒</i>'}</button>
        <span>${l.title}</span></div>`;
    }).join('')}</nav>
    <button class="link">پاک کردن پیشرفت</button>`;
  app.querySelectorAll('.node button').forEach(b => b.onclick = () => intro(LESSONS[b.dataset.i]));
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
    state.course = b.dataset.course; save(); home();
  });
  app.querySelector('.link').onclick = () => {
    if (confirm('همه‌ی پیشرفت پاک شود؟')) { state = fresh(); save(); home(); }
  };
}

// صفحه‌ی ساده‌ی تمام‌قد: تصویر، متن و دکمه
function screen(mascot, html, label, onClick) {
  app.innerHTML = `<div class="center">${img(mascot)}${html}</div><div class="footer"><button class="primary">${label}</button></div>`;
  app.querySelector('.primary').onclick = onClick;
  scrollTo(0, 0);
}

const intro = lesson => screen('read', `<h2>${lesson.title}</h2><p>${lesson.intro}</p>`, 'شروع', () => play(lesson));

// ---------- اجرای درس ----------
function play(lesson) {
  const queue = [...lesson.questions];
  const total = queue.length;
  let solved = 0, hearts = MAX_HEARTS, mistakes = 0;
  ask();

  function ask() {
    const q = queue[0];
    let selected = null; // گزینه‌ی انتخابی (choice / fill)
    let picked = [];     // خط‌های چیده‌شده (order)
    const options = q.type === 'order' ? shuffle(q.lines.map((_, i) => i)) : shuffle(q.options.map((_, i) => i));
    // اگر ترتیب تصادفی همان جواب بود، جابه‌جا کن
    if (q.type === 'order' && options.every((v, i) => v === i)) options.reverse();

    app.innerHTML = `
      <div class="bar-row"><button class="quit" aria-label="خروج">✕</button>
        <div class="bar"><i style="width:${solved / total * 100}%"></i></div><b>❤️ ${fa(hearts)}</b></div>
      <div class="body">
        <div class="ask">${img(q.type === 'order' ? 'idea' : 'think')}<div class="bubble">${q.q}</div></div>
        <div class="work"></div>
      </div>
      <div class="footer"><button class="primary" disabled>بررسی</button></div>`;
    scrollTo(0, 0);
    const work = app.querySelector('.work'), check = app.querySelector('.primary');
    app.querySelector('.quit').onclick = home;
    draw();

    function draw() {
      if (q.type === 'order') {
        const chip = i => `<button class="ltr" data-i="${i}" style="text-align:left;white-space:pre">${esc(q.lines[i])}</button>`;
        work.innerHTML = `<div class="answer">${picked.map(chip).join('')}</div>
          <div class="chips">${options.filter(i => !picked.includes(i)).map(chip).join('')}</div>`;
        work.querySelectorAll('button').forEach(b => b.onclick = () => {
          const i = +b.dataset.i;
          picked = picked.includes(i) ? picked.filter(x => x !== i) : [...picked, i];
          draw();
        });
        check.disabled = picked.length !== q.lines.length;
        return;
      }
      let code = q.code ? esc(q.code) : '';
      if (q.type === 'fill') code = code.replace('___', `<span class="slot">${selected === null ? '&nbsp;' : esc(q.options[selected])}</span>`);
      work.innerHTML = `${code ? `<pre>${code}</pre>` : ''}<div class="options">${options.map(i =>
        `<button class="${i === selected ? 'sel' : ''}" data-i="${i}">${text(q.options[i])}</button>`).join('')}</div>`;
      work.querySelectorAll('button').forEach(b => b.onclick = () => { selected = +b.dataset.i; draw(); });
      check.disabled = selected === null;
    }

    check.onclick = () => {
      // مقایسه‌ی متن خط‌ها تا خط‌های تکراری هم درست حساب شوند
      const ok = q.type === 'order' ? picked.every((v, i) => q.lines[v] === q.lines[i]) : selected === q.answer;
      queue.shift();
      if (ok) solved++;
      else { hearts--; mistakes++; queue.push(q); } // سؤال اشتباه دوباره پرسیده می‌شود
      feedback(ok, q);
    };
  }

  function feedback(ok, q) {
    app.querySelectorAll('.work button').forEach(b => b.disabled = true);
    app.querySelector('.bar i').style.width = `${solved / total * 100}%`;
    app.querySelector('.bar-row b').textContent = `❤️ ${fa(hearts)}`;
    const footer = app.querySelector('.footer');
    footer.className = `footer ${ok ? 'good' : 'bad'}`;
    footer.innerHTML = `<div class="fb">${img(ok ? 'wink' : 'sad')}<div><b>${ok ? 'عالی بود!' : 'دقیق نبود'}</b><br>${q.tip}</div></div>
      <button class="primary">ادامه</button>`;
    footer.querySelector('button').onclick = () => {
      if (hearts === 0) return screen('wow', '<h2>قلب‌هایت تمام شد!</h2><p>اشکالی ندارد، دوباره امتحان کن.</p>', 'بازگشت', home);
      queue.length ? ask() : finish();
    };
  }

  function finish() {
    const xp = mistakes ? 10 : 15; // درس بدون اشتباه امتیاز بیشتری دارد
    state.xp += xp;
    if (state.lastDay !== dayKey()) { state.streak = streakNow() + 1; state.lastDay = dayKey(); }
    if (!state.done.includes(lesson.id)) state.done.push(lesson.id);
    save();
    screen('laugh', `${icon('trophy').replace('ico', 'big')}<h2>درس تمام شد! 🎉</h2><div class="stats"><div>${icon('star')} ${fa(xp)}+</div><div>🔥 ${fa(state.streak)}</div></div>`, 'ادامه', home);
  }
}

home();
