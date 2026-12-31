// صداها با Web Audio ساخته می‌شوند و فایل صوتی لازم ندارند
const Sound = (() => {
  let ctx, out, timer = null, step = 0;
  let cfg = { sfx: true, music: false, volume: 0.6 };

  // هر نت: [فرکانس، زمان شروع، مدت، شکل موج]
  const EFFECTS = {
    tap: [[520, 0, .06]],
    correct: [[659, 0, .12], [988, .09, .22]],
    wrong: [[233, 0, .16, 'sawtooth'], [175, .13, .26, 'sawtooth']],
    finish: [[523, 0, .14], [659, .12, .14], [784, .24, .14], [1047, .36, .45]],
    over: [[392, 0, .2], [330, .2, .2], [262, .4, .45]],
  };
  const MELODY = [262, 330, 392, 440, 392, 330, 294, 0, 349, 440, 523, 440, 392, 330, 294, 0]; // صفر یعنی مکث

  function ready() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!ctx) { ctx = new AC(); out = ctx.createGain(); out.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    out.gain.value = cfg.volume;
    return true;
  }

  function tone(freq, start, dur, type = 'triangle', level = .3) {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), t = ctx.currentTime + start;
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(.0001, t);
    gain.gain.exponentialRampToValueAtTime(level, t + .01);
    gain.gain.exponentialRampToValueAtTime(.0001, t + dur);
    osc.connect(gain).connect(out);
    osc.start(t);
    osc.stop(t + dur + .02);
  }

  function music() {
    const on = cfg.music && ctx && !document.hidden;
    if (on && !timer) timer = setInterval(() => {
      const f = MELODY[step++ % MELODY.length];
      if (f && ctx.state === 'running') tone(f, 0, .6, 'sine', .09);
    }, 380);
    if (!on && timer) { clearInterval(timer); timer = null; }
  }

  return {
    // بعد از لمس کاربر صدا زده می‌شود، چون مرورگرها پخش خودکار را می‌بندند
    apply(settings) { cfg = settings; if (ready()) music(); },
    refresh: music,
    play(name) {
      if (!cfg.sfx || !ready()) return;
      const level = name === 'wrong' ? .14 : .3;
      EFFECTS[name].forEach(([f, start, dur, type]) => tone(f, start, dur, type, level));
    },
  };
})();
