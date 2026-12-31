const app = document.getElementById('app');
const KEY = 'codely-v1';
const MAX_HEARTS = 5;

// ---------- ذخیره‌سازی ----------
const fresh = () => ({
  xp: 0, streak: 0, lastDay: '', done: [], course: 'js',
  settings: { sfx: true, music: false, volume: 0.6, outfit: 'black' },
});
let state = fresh();
try {
  const saved = JSON.parse(localStorage.getItem(KEY)) || {};
  state = { ...state, ...saved, settings: { ...state.settings, ...saved.settings } };
} catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

// ---------- ابزارها ----------
const fa = n => n.toLocaleString('fa-IR');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icon = (name, cls = 'ico') => `<img class="${cls}" src="assets/icons/${name}.png" alt="">`;
const mascot = (pose, outfit = state.settings.outfit) => `<img src="assets/mascot/${outfit}/${pose}.png" alt="">`;
const shuffle = a => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
// تکه‌های انگلیسی و کدی وسط جمله‌ی فارسی جدا می‌شوند تا علامت‌هایشان جابه‌جا نشود
const rich = s => s.split(/([!-~]+(?: +[!-~]+)*)/).map((part, i) => {
  if (i % 2 === 0) return esc(part);
  const [, core, tail] = part.match(/^(.*?)([.,:]*)$/);
  return /[A-Za-z0-9=<>&|+*\/$#%-]/.test(core) ? `<bdi dir="ltr">${esc(core)}</bdi>${tail}` : esc(part);
}).join('');
// گزینه‌های کدی چپ‌به‌راست نمایش داده می‌شوند
const text = s => /[\u0600-\u06FF]/.test(s) ? rich(s) : `<bdi class="ltr">${esc(s)}</bdi>`;
const dayKey = (offset = 0) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toDateString(); };
const streakNow = () => [dayKey(), dayKey(-1)].includes(state.lastDay) ? state.streak : 0;
const currentCourse = () => COURSES[state.course] || COURSES.js;
const lessonsOf = course => course.units.flatMap(u => u.lessons);
const isDone = lesson => state.done.includes(lesson.id);

// ---------- صفحه اصلی ----------
function home(focusNext) {
  const course = currentCourse();
  const lessons = lessonsOf(course);
  const next = lessons.find(l => !isDone(l));
  const shift = [0, 60, 90, 30, -50, -90, -60];
  let i = 0;

  const node = lesson => {
    const done = isDone(lesson), open = lesson === next, x = shift[i++ % shift.length];
    return `<div class="node ${done ? 'done' : open ? 'open' : 'locked'}" style="--x:${x}px">
      <button data-id="${lesson.id}" ${done || open ? '' : 'disabled'}>
        ${icon(lesson.icon)}${done ? '<i>✓</i>' : open ? '' : icon('lock', 'badge')}</button>
      <span>${rich(lesson.title)}</span></div>`;
  };
  const unit = (u, n) => {
    const count = u.lessons.filter(isDone).length;
    return `<div class="unit">${icon(count === u.lessons.length ? 'medal' : 'flag')}
      <div><b>بخش ${fa(n + 1)}: ${u.title}</b><small>${fa(count)} از ${fa(u.lessons.length)} درس</small></div></div>
      ${u.lessons.map(node).join('')}`;
  };

  app.innerHTML = `
    <header class="top"><span class="logo">Codely</span>
      <span>${icon('fire')} ${fa(streakNow())}</span><span>${icon('star')} ${fa(state.xp)}</span>
      <button class="plain gear" aria-label="تنظیمات">${icon('gear')}</button></header>
    <div class="tabs">${Object.entries(COURSES).map(([id, c]) => `
      <button data-course="${id}" class="${c === course ? 'sel' : ''}">
        ${icon(c.icon)}<bdi>${c.name}</bdi>${lessonsOf(c).every(isDone) ? icon('crown', 'crown') : ''}</button>`).join('')}</div>
    <section class="hero">${mascot(next ? 'stand' : 'cheer')}
      <b>${rich(next ? `سلام! بیا ${course.name} یاد بگیریم.` : `آفرین! دوره‌ی ${course.name} را تمام کردی.`)}</b></section>
    <nav class="path">${course.units.map(unit).join('')}</nav>`;

  app.querySelector('.gear').onclick = () => { Sound.play('tap'); settings(); };
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
    Sound.play('tap'); state.course = b.dataset.course; save(); home();
  });
  app.querySelectorAll('.node button').forEach(b => b.onclick = () => {
    Sound.play('tap'); intro(lessons.find(l => l.id === b.dataset.id));
  });
  // بعد از تمام شدن درس، مرحله‌ی بعدی داخل صفحه دیده شود
  scrollTo(0, 0);
  const open = app.querySelector('.node.open');
  if (focusNext === true && open && open.getBoundingClientRect().bottom > innerHeight) open.scrollIntoView({ block: 'center' });
}

// ---------- تنظیمات ----------
function settings() {
  const s = state.settings;
  const toggle = (key, img, label) =>
    `<label class="row">${icon(img)}<span>${label}</span><input type="checkbox" class="switch" data-key="${key}" ${s[key] ? 'checked' : ''}></label>`;
  app.innerHTML = `
    <header class="top"><button class="plain back" aria-label="بازگشت">→</button><b>تنظیمات</b><span></span></header>
    <section class="card">
      ${toggle('sfx', 'bell', 'جلوه‌های صوتی')}
      ${toggle('music', 'joystick', 'موسیقی پس‌زمینه')}
      <label class="row"><em>🔊</em><span>بلندی صدا</span><input type="range" min="0" max="100" value="${s.volume * 100}"></label>
    </section>
    <section class="card"><b>لباس مسکات</b>
      <div class="outfits">${[['black', 'مشکی'], ['yellow', 'زرد']].map(([id, label]) =>
        `<button data-outfit="${id}" class="${s.outfit === id ? 'sel' : ''}">${mascot('stand', id)}<span>${label}</span></button>`).join('')}</div>
    </section>
    <section class="card"><button class="row reset">${icon('trash')}<span>پاک کردن پیشرفت</span></button></section>`;

  const apply = () => { save(); Sound.apply(s); };
  app.querySelector('.back').onclick = () => { Sound.play('tap'); home(); };
  app.querySelectorAll('.switch').forEach(el => el.onchange = () => {
    s[el.dataset.key] = el.checked; apply(); Sound.play('tap');
  });
  const range = app.querySelector('[type=range]');
  range.oninput = () => { s.volume = range.value / 100; apply(); };
  range.onchange = () => Sound.play('correct'); // نمونه‌ی صدا با بلندی جدید
  app.querySelectorAll('[data-outfit]').forEach(b => b.onclick = () => {
    s.outfit = b.dataset.outfit; apply(); Sound.play('tap'); settings();
  });
  app.querySelector('.reset').onclick = () => {
    if (!confirm('امتیاز و پیشرفت همه‌ی دوره‌ها پاک شود؟')) return;
    state = { ...fresh(), settings: s }; save(); home();
  };
  scrollTo(0, 0);
}

// صفحه‌ی ساده‌ی تمام‌قد: تصویر، متن و دکمه
function screen(pose, html, label, onClick) {
  app.innerHTML = `<div class="center">${mascot(pose)}${html}</div><div class="footer"><button class="primary">${label}</button></div>`;
  app.querySelector('.primary').onclick = onClick;
  scrollTo(0, 0);
}

const intro = lesson => screen('book', `<h2>${rich(lesson.title)}</h2><p class="note">${rich(lesson.intro)}</p>`, 'شروع', () => play(lesson));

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
    const options = shuffle((q.type === 'order' ? q.lines : q.options).map((_, i) => i));
    // اگر ترتیب تصادفی همان جواب بود، برعکسش کن
    if (q.type === 'order' && options.every((v, i) => v === i)) options.reverse();

    app.innerHTML = `
      <div class="bar-row"><button class="plain quit" aria-label="خروج">✕</button>
        <div class="bar"><i style="width:${solved / total * 100}%"></i></div><b>${icon('heart')} ${fa(hearts)}</b></div>
      <div class="body">
        <div class="ask">${mascot(q.type === 'order' ? 'book' : 'think')}<div class="bubble">${rich(q.q)}</div></div>
        <div class="work"></div>
      </div>
      <div class="footer"><button class="primary" disabled>بررسی</button></div>`;
    scrollTo(0, 0);
    const work = app.querySelector('.work'), check = app.querySelector('.primary');
    app.querySelector('.quit').onclick = () => home();
    draw();

    function draw() {
      if (q.type === 'order') {
        const chip = i => `<button class="ltr chip" data-i="${i}">${esc(q.lines[i])}</button>`;
        work.innerHTML = `<div class="answer">${picked.map(chip).join('')}</div>
          <div class="chips">${options.filter(i => !picked.includes(i)).map(chip).join('')}</div>`;
        work.querySelectorAll('button').forEach(b => b.onclick = () => {
          const i = +b.dataset.i;
          picked = picked.includes(i) ? picked.filter(x => x !== i) : [...picked, i];
          Sound.play('tap'); draw();
        });
        check.disabled = picked.length !== q.lines.length;
        return;
      }
      let code = q.code ? esc(q.code) : '';
      if (q.type === 'fill') {
        const slot = `<span class="slot">${selected === null ? '&nbsp;' : esc(q.options[selected])}</span>`;
        code = code.replace('___', () => slot); // تابع، تا $ در گزینه تفسیر نشود
      }
      work.innerHTML = `${code ? `<pre>${code}</pre>` : ''}<div class="options">${options.map(i =>
        `<button class="${i === selected ? 'sel' : ''}" data-i="${i}">${text(q.options[i])}</button>`).join('')}</div>`;
      work.querySelectorAll('button').forEach(b => b.onclick = () => { selected = +b.dataset.i; Sound.play('tap'); draw(); });
      check.disabled = selected === null;
    }

    check.onclick = () => {
      // متن خط‌ها مقایسه می‌شود تا خط‌های تکراری هم درست حساب شوند
      const ok = q.type === 'order' ? picked.every((v, i) => q.lines[v] === q.lines[i]) : selected === q.answer;
      queue.shift();
      if (ok) solved++;
      else { hearts--; mistakes++; queue.push(q); } // سؤال اشتباه دوباره پرسیده می‌شود
      Sound.play(ok ? 'correct' : 'wrong');
      feedback(ok, q);
    };
  }

  function feedback(ok, q) {
    app.querySelectorAll('.work button').forEach(b => b.disabled = true);
    app.querySelector('.bar i').style.width = `${solved / total * 100}%`;
    app.querySelector('.bar-row b').innerHTML = `${icon('heart')} ${fa(hearts)}`;
    const footer = app.querySelector('.footer');
    footer.className = `footer ${ok ? 'good' : 'bad'}`;
    footer.innerHTML = `<div class="fb">${mascot(ok ? 'laptop' : 'think')}<div><b>${ok ? 'عالی بود!' : 'دقیق نبود'}</b><br>${rich(q.tip)}</div></div>
      <button class="primary">ادامه</button>`;
    footer.querySelector('button').onclick = () => {
      if (hearts === 0) {
        Sound.play('over');
        return screen('think', '<h2>قلب‌هایت تمام شد!</h2><p class="note">اشکالی ندارد، دوباره امتحان کن.</p>', 'بازگشت', () => home(true));
      }
      queue.length ? ask() : finish();
    };
  }

  function finish() {
    const xp = mistakes ? 10 : 15; // درس بدون اشتباه امتیاز بیشتری دارد
    const first = !isDone(lesson);
    state.xp += xp;
    if (state.lastDay !== dayKey()) { state.streak = streakNow() + 1; state.lastDay = dayKey(); }
    if (first) state.done.push(lesson.id);
    save();

    const course = currentCourse();
    const unit = course.units.find(u => u.lessons.includes(lesson));
    let [prize, title] = ['trophy', 'درس تمام شد!'];
    if (first && unit.lessons.every(isDone)) [prize, title] = ['medal', 'یک بخش را کامل کردی!'];
    if (first && lessonsOf(course).every(isDone)) [prize, title] = ['crown', `دوره‌ی ${course.name} را تمام کردی!`];

    Sound.play('finish');
    screen('cheer', `${icon(prize, 'big')}<h2>${rich(title)}</h2>
      <div class="stats"><div>${icon('star')} ${fa(xp)}+</div><div>${icon('fire')} ${fa(state.streak)}</div></div>`, 'ادامه', () => home(true));
  }
}

// ---------- شروع ----------
document.addEventListener('click', () => Sound.apply(state.settings), true);
document.addEventListener('visibilitychange', () => Sound.refresh());
home();
