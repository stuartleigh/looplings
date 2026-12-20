import { bpm, sounds } from './sounds.js';

import { midnight } from './midnight.js';

const beatLength = night => 60 / (night ? 80 : bpm);
const tau = Math.PI * 2;
const hz = note => 440 * 2 ** ((note - 69) / 12);
const sine = phase => Math.sin(tau * phase);
const roots = [41, 40, 38, 36]; // F, E, D, C
const chords = [[57,60,64,67], [55,59,62,67], [53,57,60,64], [52,55,59,62]];

// Render each instrument once. Wrapping the release tails keeps the seam quiet.
function render(context, id, night) {
  const beat = beatLength(night);
  const duration = 16 * beat;
  const rate = 32000;
  const buffer = context.createBuffer(1, Math.round(duration * rate), rate);
  const out = buffer.getChannelData(0);
  let seed = 419;
  const noise = () => (seed = seed * 16807 % 2147483647) / 1073741824 - 1;
  function event(at, length, volume, voice, attack = .002) {
    const start = Math.round(at * beat * rate);
    for (let i = 0; i < length * rate; i++) {
      const t = i / rate;
      const envelope = Math.min(1, t / attack, (length - t) / .028);
      out[(i + start) % out.length] += volume * envelope * voice(t);
    }
  }
  function hat(at, gain, open = false) {
    let last = 0;
    event(at, open ? .27 : .1, gain, t => {
      const sample = noise();
      const value = (sample - last) * Math.exp(-t * (open ? 17 : 52));
      last = sample;
      return value;
    });
  }
  function sing(at, note, length, formants, gain, attack = .038) {
    const f = hz(note);
    const weights = Array.from({length: 14}, (_, i) => {
      const harmonic = (i + 1) * f;
      return (i === 0 ? .55 : 0) + formants.reduce((total, center) =>
        total + Math.exp(-(((harmonic - center) / 150) ** 2)), 0) / Math.sqrt(i + 1);
    });
    event(at, length, gain, t => {
      const phase = f * (t + .00017 * sine(t * 5.3) - .003 * (1 - Math.exp(-t * 35)));
      let sum = 0;
      for (let h = 0; h < weights.length; h++) sum += weights[h] * sine(phase * (h + 1));
      return sum * Math.min(1, (length - t) / .1);
    }, attack);
  }
  if (night) {
    midnight(id, {event, beat, noise, sing});
    // Circular delay taps keep echoes from cutting off at the loop boundary.
    const dry = out.slice();
    for (const [beats, gain] of [[.75,.19], [1.5,.09], [2.25,.04]]) {
      const delay = Math.round(beats*beat*rate);
      for (let i=0; i<out.length; i++) out[(i+delay)%out.length] += dry[i]*gain;
    }
    return buffer;
  }
  for (let bar = 0; bar < 4; bar++) {
    const b = 4 * bar;
    const root = roots[bar];
    const chord = chords[bar];
    switch (id) {
      case 'cat':
        for (const step of [0, 1.53, 2, bar % 2 ? 3.75 : 2.78]) {
          event(b + step, .39, step % 1 ? .43 : .62, t =>
            Math.exp(-10 * t) * sine(52 * t + 3.4 * (1 - Math.exp(-38 * t))) +
            .24 * noise() * Math.exp(-250 * t));
        }
        for (let i = 0; i < 4; i++) hat(b + i + .54, .061);
        break;
      case 'bot':
        for (const step of [1,3]) {
          event(b + step, .22, .19, t => sine(185 * t) * Math.exp(-22 * t));
          for (const offset of [0, .018, .037]) {
            let low = 0;
            event(b + step + offset, .28, .28, t => {
              low += .45 * (noise() - low);
              return low * Math.exp(-t * (offset < .03 ? 75 : 15));
            });
          }
        }
        break;
      case 'bat':
        for (let i = 0; i < 4; i++) {
          hat(b + i, .065);
          hat(b + i + .28, .035);
          hat(b + i + .54, .088, i === 3);
          if (i % 2) hat(b + i + .78, .044);
        }
        break;
      case 'frog':
      case 'bear':
      case 'whale': {
        const line = id === 'frog' ? [[0,0,.64],[.77,12,.23],[1.54,0,.42],[2.52,7,.38],[3.26,12,.36]]
          : id === 'bear' ? [[0,0,1.8],[2,0,1.42],[3.54,7,.35]]
          : [[.5,12,.95],[1.75,7,.55],[2.75,12,1]];
        for (const [step, interval, len] of line) {
          const f = hz(root + interval);
          event(b + step, len * beat, .31, t => {
            const p = f * (id === 'whale' ? t + .012 * Math.exp(-18 * t) : t);
            return (.82 * sine(p) + .34 * sine(2 * p) + .22 * sine(3 * p) * Math.exp(-15*t)) *
              Math.exp(-t * (id === 'bear' ? 1 : 3));
          }, .007);
        }
        break;
      }
      case 'bunny':
        for (const step of [0, 1.54, 2.77]) {
          chord.forEach((note, i) => {
            const f = hz(note);
            event(b + step + i * .016, .86, .087, t =>
              (sine(f*t + .13 * sine(2*f*t) * Math.exp(-12*t)) + .18 * sine(3.002*f*t)) * Math.exp(-4.8*t), .009);
          });
        }
        break;
      case 'chick':
      case 'mushroom': {
        const bells = id === 'chick';
        const pattern = bells ? [[.53,2],[1,3],[2.53,1],[3.54,0]] : [[0,0],[.78,1],[1.54,2],[2.28,1],[3,3]];
        for (const [step,index] of pattern) {
          const f = hz(chord[index] + (bells ? 12 : 0));
          for (const delay of [0,.75]) event(b + step + delay, .79, delay ? .036 : .15, t =>
            (sine(f*t) + .33 * sine((bells ? 3.51 : 2)*f*t) * Math.exp(-8*t)) * Math.exp(-(bells ? 6 : 12)*t), .004);
        }
        break;
      }
      case 'flower':
        sing(b + .52, [69,67,65,64][bar], .44, [380,900], .14);
        sing(b + 1.52, [72,71,69,67][bar], bar % 2 ? .68 : .34, [400,980], .13);
        if (!(bar % 2)) sing(b + 2.54, 67, .46, [370,850], .12);
        break;
      case 'alien':
        for (const step of [.28,1.28,2.78,3.28]) {
          sing(b + step, chord[Math.floor(step)], .16, [520,1250], .18);
        }
        break;
      case 'dog':
        sing(b, chord[1], 1.04, [760,1140,2500], .093);
        sing(b + 2, chord[2], .89, [730,1090,2450], .089);
        break;
    }
  }
  return buffer;
}

export class Band {
  #context;
  #master;
  #buffers = new Map();
  #nodes = new Map();
  #levels = new Map();
  #start = 0;
  #offset = 0;
  #playing = false;
  #volume = .75;
  #night = false;

  get night() { return this.#night; }
  get duration() { return 16 * beatLength(this.#night); }
  async switchMode(ids) {
    const next = !this.#night;
    if (this.#playing) await this.prepare(ids, next);
    const phase = this.phase;
    if (this.#playing) this.update([], .04);
    this.#night = next;
    this.#offset = phase * beatLength(next);
    if (this.#playing) {
      this.#start = this.#context.currentTime - this.#offset;
      this.update(ids, .04);
    }
  }


  get playing() { return this.#playing; }
  get position() {
    return this.#playing ? Math.max(0, this.#context.currentTime - this.#start) % this.duration : this.#offset;
  }
  get phase() { return this.position / beatLength(this.#night); }
  // Use the sound itself for the mouth animation, including imported loops.
  isSinging(id) {
    const levels = this.#levels.get(this.#night + id);
    return levels && levels[Math.floor(this.position / this.duration * levels.length)] > .23;
  }

  set volume(value) {
    this.#volume = value;
    this.#master?.gain.setTargetAtTime(value, this.#context.currentTime, .015);
  }

  async play(ids) {
    if (!this.#context) {
      const context = this.#context = new AudioContext();
      this.#master = context.createGain();
      this.#master.gain.value = this.#volume;
      const limiter = context.createDynamicsCompressor();
      limiter.threshold.value = -9;
      limiter.ratio.value = 6;
      limiter.attack.value = .003;
      this.#master.connect(limiter).connect(context.destination);
    }
    await this.#context.resume();
    await this.prepare(ids);
    this.#playing = true;
    this.#start = this.#context.currentTime + .04 - this.#offset;
    this.update(ids);
  }

  async prepare(ids, night = this.#night) {
    await Promise.all(ids.map(async id => {
      const key = night + id;
      if (this.#buffers.has(key)) return;
      const { file } = sounds.find(s => s.id === id);
      let buffer;
      if (file && !night) {
        const response = await fetch(file);
        if (!response.ok) throw new Error('Cannot load ' + file);
        buffer = await this.#context.decodeAudioData(await response.arrayBuffer());
      } else {
        buffer = render(this.#context, id, night);
      }
      const samples = buffer.getChannelData(0);
      const levels = new Float32Array(128);
      for (let i = 0; i < samples.length; i++) {
        const bin = Math.floor(i / samples.length * levels.length);
        levels[bin] = Math.max(levels[bin], Math.abs(samples[i]));
      }
      const peak = Math.max(.001,...levels);
      this.#levels.set(key, levels.map(level => level / peak));
      this.#buffers.set(key, buffer);
    }));
  }

  update(ids, fade = .006) {
    if (!this.#playing) return;
    const now = this.#context.currentTime;
    const duration = this.duration;
    for (const [id, {source, level}] of this.#nodes) {
      if (ids.includes(id)) continue;
      level.gain.setTargetAtTime(0, now, fade);
      source.stop(now + fade * 8);
      this.#nodes.delete(id);
    }
    const when = Math.max(now + .012, this.#start);
    for (const id of ids) {
      if (this.#nodes.has(id)) continue;
      const source = this.#context.createBufferSource();
      source.buffer = this.#buffers.get(this.#night + id);
      source.loop = true;
      const speed = source.buffer.duration / duration;
      source.playbackRate.value = speed;
      const level = this.#context.createGain();
      level.gain.value = 0;
      level.gain.setTargetAtTime(1, when, fade);
      source.connect(level).connect(this.#master);
      source.start(when, ((when - this.#start) % this.duration) * speed);
      this.#nodes.set(id, {source, level});
    }
  }

  pause(reset = false) {
    this.#offset = reset ? 0 : this.position;
    this.update([]);
    this.#playing = false;
  }
}
