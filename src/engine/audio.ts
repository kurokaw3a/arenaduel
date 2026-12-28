import { S } from "./state";
export let audio: any;

      export function noise(dur) {
        const a = audio(),
          b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate),
          d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        const s = a.createBufferSource();
        s.buffer = b;
        return s;
      }

      export function tone(type, f0, f1, dur, vol) {
        const a = audio(),
          o = a.createOscillator(),
          g = a.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f0, a.currentTime);
        o.frequency.exponentialRampToValueAtTime(f1, a.currentTime + dur);
        g.gain.setValueAtTime(vol, a.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
        o.connect(g).connect(a.destination);
        o.start();
        o.stop(a.currentTime + dur);
      }
export let sfx: any;

export function init() {
  S.ac = null;
  S.customHit = null;
  audio = () =>
        (S.ac ||= new (window.AudioContext || window.webkitAudioContext)());
  sfx = {
        hit(big) {
          const a = audio();
          if (S.customHit) {
            const s = a.createBufferSource();
            s.buffer = S.customHit;
            s.connect(a.destination);
            s.start();
            return;
          }
          const n = noise(0.12),
            f = a.createBiquadFilter(),
            g = a.createGain();
          f.type = "lowpass";
          f.frequency.value = big ? 3000 : 1500;
          g.gain.setValueAtTime(big ? 0.9 : 0.6, a.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.12);
          n.connect(f).connect(g).connect(a.destination);
          n.start();
          tone("sine", big ? 220 : 160, 40, 0.18, 0.9);
          if (big) tone("square", 900, 300, 0.1, 0.25);
        },
        miss() {
          const a = audio(),
            n = noise(0.25),
            f = a.createBiquadFilter(),
            g = a.createGain();
          f.type = "bandpass";
          f.frequency.setValueAtTime(500, a.currentTime);
          f.frequency.exponentialRampToValueAtTime(3500, a.currentTime + 0.25);
          g.gain.setValueAtTime(0.35, a.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.25);
          n.connect(f).connect(g).connect(a.destination);
          n.start();
        },
        stun() {
          tone("square", 300, 1200, 0.3, 0.3);
        },
        ko() {
          tone("sawtooth", 500, 40, 1.0, 0.5);
        },
      };
}
