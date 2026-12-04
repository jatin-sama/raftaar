// An original lo-fi beat synthesised with the Web Audio API (no audio files, no samples).
const CHORDS = [[50, 53, 57, 60, 64], [46, 50, 53, 57], [43, 46, 50, 53], [45, 49, 52, 55]];
const BASS = [38, 34, 31, 33];
const PENTATONIC = [74, 77, 79, 81, 84];
const BPM = 86;
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);

export class BeatEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noise = null;
    this.timer = null;
    this.step = 0;
    this.next = 0;
    this.playing = false;
  }

  _noiseBuffer(seconds) {
    const { ctx } = this;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  _init() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 5200;
    this.master.connect(lowpass);
    lowpass.connect(ctx.destination);
    this.noise = this._noiseBuffer(2);
    // vinyl crackle
    const crackle = ctx.createBufferSource();
    crackle.buffer = this._noiseBuffer(3);
    crackle.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 3500;
    const gain = ctx.createGain();
    gain.gain.value = 0.018;
    crackle.connect(hp);
    hp.connect(gain);
    gain.connect(this.master);
    crackle.start();
  }

  _tone(type, freq, t, dur, vol, cutoff = 1800) {
    const { ctx } = this;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = type;
    osc.frequency.value = freq;
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.012 + dur);
    osc.start(t);
    osc.stop(t + dur + 0.06);
  }

  _kick(t) {
    const { ctx } = this;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    osc.connect(gain);
    gain.connect(this.master);
    gain.gain.setValueAtTime(0.9, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.start(t);
    osc.stop(t + 0.4);
  }

  _burst(t, freq, type, vol, dur) {
    const { ctx } = this;
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    src.buffer = this.noise;
    filter.type = type;
    filter.frequency.value = freq;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.start(t, Math.random());
    src.stop(t + dur + 0.02);
  }

  _schedule() {
    const { ctx } = this;
    while (this.next < ctx.currentTime + 0.12) {
      const s = this.step % 16;
      const bar = Math.floor(this.step / 16) % 4;
      const t = this.next + (s % 2 ? 0.022 : 0); // swing
      const chord = CHORDS[bar];
      if (s === 0 || s === 7 || s === 10) this._kick(t);
      if (s === 4 || s === 12) {
        this._burst(t, 1900, 'bandpass', 0.45, 0.18);
        this._tone('triangle', 190, t, 0.1, 0.22, 1200);
      }
      if (s % 2 === 0) this._burst(t, 7000, 'highpass', s % 4 === 2 ? 0.12 : 0.07, 0.05);
      if (s === 14) this._burst(t, 7000, 'highpass', 0.1, 0.22);
      if (s === 0) chord.forEach((m) => this._tone('triangle', mtof(m), t, 1.3, 0.05, 1400));
      if (s === 10) chord.slice(1).forEach((m) => this._tone('triangle', mtof(m), t, 0.45, 0.035, 1400));
      if (s === 0 || s === 6 || s === 10) this._tone('sine', mtof(BASS[bar]), t, s === 0 ? 0.55 : 0.3, 0.33, 300);
      if (s % 4 === 2 && Math.random() < 0.35) {
        this._tone('triangle', mtof(PENTATONIC[Math.floor(Math.random() * 5)]), t, 0.3, 0.05, 2200);
      }
      this.next += 60 / BPM / 4;
      this.step += 1;
    }
  }

  start() {
    this._init();
    const { ctx, master } = this;
    this.playing = true;
    ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 1.2);
    this.next = ctx.currentTime + 0.1;
    this.step = 0;
    clearInterval(this.timer);
    this.timer = setInterval(() => this._schedule(), 25);
  }

  stop() {
    if (!this.ctx) return;
    const { ctx, master } = this;
    this.playing = false;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    setTimeout(() => {
      if (!this.playing) {
        clearInterval(this.timer);
        ctx.suspend();
      }
    }, 700);
  }

  /** Pause while the tab is hidden, resume when it is visible again. */
  setHidden(hidden) {
    if (!this.ctx || !this.playing) return;
    if (hidden) this.ctx.suspend();
    else this.ctx.resume();
  }

  destroy() {
    clearInterval(this.timer);
    if (this.ctx) this.ctx.close();
  }
}
