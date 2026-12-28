import { $, ctx } from "./config";
import { audio, noise, sfx } from "./audio";
import { GEO } from "./arena-geometry";
import { addText } from "./game";
import { hurt } from "./per-fighter-ability-settings";
import { getImg } from "./images";
import { vc } from "./scene";
import { S } from "./state";
export let WEAP: any;
export let WNONE: any;
export let WINFO: any;
export let wIcons: any;
export let wImgOf: any;
export let wSet: any;

      export function wIconImg(w) {
        if (!w || !WINFO[w]) return null;
        if (!wIcons[w]) {
          const i = new Image();
          i.src =
            "data:image/svg+xml;utf8," +
            encodeURIComponent(
              '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 40">' +
                WINFO[w].svg +
                "</svg>",
            );
          wIcons[w] = i;
        }
        return wIcons[w];
      }

      export function renderWPick() {
        const d = S.roster[S.sel];
        const items = [
          ["", { name: "None", svg: WNONE }],
          ...Object.entries(WINFO),
        ];
        $("#wpick").innerHTML = items
          .map(
            ([k, i]: any) =>
              `<button type="button" class="wbtn ${d.weapon === k ? "on" : ""}" data-w="${k}" title="${i.name}">${d.wimgs && d.wimgs[k] && d.wimgs[k][0] !== "@" ? `<img src="${d.wimgs[k]}" width="48" height="30" style="object-fit:contain" alt="">` : `<svg viewBox="0 0 64 40" width="48" height="30">${i.svg}</svg>`}<span>${i.name}</span></button>`,
          )
          .join("");
        $("#wDesc").textContent =
          (WINFO[d.weapon] || {}).desc || "No weapon equipped.";
        const s = wSet(d);
        document.querySelectorAll<any>("[data-ws]").forEach((el) => {
          el.value = s[el.dataset.ws];
        });
        $("#wFlipX").classList.toggle("on", !!s.flipX);
        $("#wFlipY").classList.toggle("on", !!s.flipY);
      }
export let customSfx: any;

      export function toneAt(type, f0, f1, dur, vol, delay = 0) {
        const a = audio(),
          t = a.currentTime + delay,
          o = a.createOscillator(),
          g = a.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f0, t);
        o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(g).connect(a.destination);
        o.start(t);
        o.stop(t + dur);
      }

      export function noiseAt(dur, freq, vol, delay = 0, type = "bandpass") {
        const a = audio(),
          n = noise(dur),
          fl = a.createBiquadFilter(),
          g = a.createGain(),
          t = a.currentTime + delay;
        fl.type = type;
        fl.frequency.value = freq;
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        n.connect(fl).connect(g).connect(a.destination);
        n.start(t);
      }

      export function abSound(id) {
        const a = audio();
        if (customSfx[id]) {
          const s = a.createBufferSource();
          s.buffer = customSfx[id];
          s.connect(a.destination);
          s.start();
          return;
        }
        const S = {
          clones() { noiseAt(0.25, 2500, 0.35); toneAt("sine", 900, 300, 0.25, 0.25); },
          rasengan() { toneAt("sawtooth", 250, 1600, 0.5, 0.3); noiseAt(0.5, 2000, 0.25); },
          gojo() { toneAt("sine", 200, 35, 1.4, 0.7); toneAt("triangle", 1200, 100, 1.2, 0.2); },
          sukuna() { for (let i = 0; i < 5; i++) noiseAt(0.08, 4000, 0.3, i * 0.1); toneAt("sine", 70, 40, 1, 0.6); },
          mahoraga() { toneAt("sine", 110, 55, 1.2, 0.7); toneAt("sine", 600, 600, 0.8, 0.15); },
          titan() { toneAt("sawtooth", 60, 200, 0.9, 0.6); noiseAt(0.8, 300, 0.5); },
          deathnote() { for (let i = 0; i < 8; i++) noiseAt(0.05, 5000, 0.2, i * 0.12); },
          deathnote_hit() { noiseAt(0.5, 1500, 0.8); toneAt("sawtooth", 900, 60, 0.6, 0.5); },
          purple() { toneAt("sine", 80, 1400, 1.5, 0.4); toneAt("sawtooth", 90, 700, 1.5, 0.15); },
          purple_hit() { toneAt("sine", 120, 30, 1.2, 0.9); noiseAt(0.8, 600, 0.7); },
          w_odm() { noiseAt(0.15, 5000, 0.35); toneAt("square", 800, 300, 0.08, 0.15); },
          w_pistol() {
            noiseAt(0.12, 2500, 0.8, 0, "lowpass");
            toneAt("square", 900, 60, 0.12, 0.4);
          },
          w_knife() {
            noiseAt(0.12, 6000, 0.35);
          },
          w_greatsword() {
            noiseAt(0.3, 500, 0.7, 0, "lowpass");
            toneAt("sine", 90, 30, 0.4, 0.8);
          },
        };
        (S[id] || (() => {}))();
      }

      export function shoot(f, o) {
        const a = Math.atan2(o.y - f.y, o.x - f.x);
        S.bullets.push({
          x: f.x + Math.cos(a) * f.rad,
          y: f.y + Math.sin(a) * f.rad,
          vx: Math.cos(a) * 900,
          vy: Math.sin(a) * 900,
          src: f,
          life: 1.2,
        });
        f.muzzle = 0.1;
        abSound("w_pistol");
      }

      export function tickBullets(dt) {
        S.bullets.forEach((b) => {
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.life -= dt;
          if (!GEO.inside(b.x, b.y, 0)) b.life = 0;
          const o = b.src === S.fighters[0] ? S.fighters[1] : S.fighters[0];
          if (
            S.state === "fight" &&
            Math.hypot(o.x - b.x, o.y - b.y) < o.rad
          ) {
            b.life = 0;
            if (
              Math.max(o.cfg.dodge || 0, o.evade > 0 ? o.evadeP || 0.5 : 0) >
              Math.random()
            ) {
              addText(o, "MISS", "#9cf");
              sfx.miss();
            } else {
              sfx.hit(false);
              hurt(o, b.src, 8, "SHOT ", false);
            }
          }
        });
        S.bullets = S.bullets.filter((b) => b.life > 0);
      }

      export function drawWeapon(f) {
        const w = f.cfg.weapon;
        if (!w) return;
        const o = S.fighters[1 - f.i],
          r = f.rad,
          ws = wSet(f.cfg),
          k = (r / 50) * ws.scale,
          wd = ws.dist,
          wr = (ws.rot * Math.PI) / 180;
        const ang = Math.atan2(o.y - f.y, o.x - f.x),
          sw = Math.max(0, f.swing || 0) / 0.22;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.spinA || 0);
        if (w === "notebook") {
          const a = ang + 1.6;
          ctx.translate(
            Math.cos(a) * (r * 1.1 + wd),
            Math.sin(a) * (r * 1.1 + wd) -
              5 * Math.sin(performance.now() / 300),
          );
        } else {
          ctx.rotate(ang - 1.0 * sw);
          ctx.translate(r * 0.85 + wd, 0);
          if (Math.cos(ang) < 0) ctx.scale(1, -1);
        }
        ctx.rotate(wr);
        ctx.scale(k * (ws.flipX ? -1 : 1), k * (ws.flipY ? -1 : 1));
        const wi0 = wImgOf(f.cfg);
        const im = wi0 ? getImg({ img: wi0 }) : null;
        if (im && im.complete && im.naturalWidth) {
          const h = (80 * im.naturalHeight) / im.naturalWidth;
          ctx.drawImage(im, 0, -h / 2, 80, h);
        } else if (w === "pistol") {
          ctx.fillStyle = "#555";
          ctx.fillRect(0, -5, 32, 10);
          ctx.fillStyle = "#333";
          ctx.fillRect(2, 3, 9, 15);
          ctx.fillStyle = "#888";
          ctx.fillRect(18, -7, 14, 3);
          if (f.muzzle > 0) {
            ctx.fillStyle = vc(f, "muzzle");
            ctx.beginPath();
            ctx.arc(38, 0, 9, 0, 7);
            ctx.fill();
          }
        } else if (w === "knife") {
          ctx.fillStyle = "#6b4a2b";
          ctx.fillRect(0, -4, 14, 8);
          ctx.fillStyle = "#999";
          ctx.fillRect(14, -8, 3, 16);
          ctx.fillStyle = "#dfe6ee";
          ctx.beginPath();
          ctx.moveTo(17, -6);
          ctx.lineTo(52, -1);
          ctx.lineTo(52, 2);
          ctx.lineTo(17, 6);
          ctx.closePath();
          ctx.fill();
        } else if (w === "greatsword") {
          ctx.scale(0.85, 0.85);
          ctx.fillStyle = "#3a2a1e";
          ctx.fillRect(-14, -4, 26, 8);
          ctx.fillStyle = "#777";
          ctx.fillRect(12, -14, 6, 28);
          ctx.fillStyle = "#b9bfc9";
          ctx.beginPath();
          ctx.moveTo(18, -12);
          ctx.lineTo(112, -12);
          ctx.lineTo(120, 0);
          ctx.lineTo(112, 12);
          ctx.lineTo(18, 12);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#4a4f5a";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = "#8a909c";
          ctx.fillRect(20, -2, 92, 4);
        } else if (w === "odm") {
          ctx.fillStyle = "#5a5f6a"; ctx.fillRect(0, -6, 20, 12);
          ctx.fillStyle = "#c9d1dc"; ctx.beginPath(); ctx.moveTo(20, -3); ctx.lineTo(62, -1); ctx.lineTo(62, 1); ctx.lineTo(20, 3); ctx.fill();
        } else if (w === "notebook") {
          ctx.fillStyle = "#111";
          ctx.fillRect(-14, -19, 28, 38);
          ctx.strokeStyle = "#ccc";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(-14, -19, 28, 38);
          ctx.fillStyle = "#eee";
          ctx.fillRect(-9, -12, 18, 4);
          ctx.fillRect(-9, -5, 18, 2);
          ctx.fillRect(-9, 0, 12, 2);
        }
        ctx.restore();
      }

export function init() {
  WEAP = {
        pistol: { cd: 0.35 },
        knife: { cd: 0.22, dmg: 2 },
        greatsword: { cd: 0.55, dmg: 8 },
        notebook: {},
      };
  WNONE = `<path d="M20 8 L44 32 M44 8 L20 32" stroke="#777" stroke-width="4"/>`;
  WINFO = {
        pistol: {
          name: "Pistol",
          desc: "Fires a bullet every 2.2s: 8 damage, ranged, can be dodged.",
          svg: `<rect x="6" y="10" width="40" height="12" fill="#555"/><rect x="9" y="20" width="11" height="17" fill="#333"/><rect x="28" y="8" width="18" height="4" fill="#888"/>`,
        },
        knife: {
          name: "Knife",
          desc: "+2 damage and about 40% faster hits.",
          svg: `<rect x="4" y="16" width="16" height="9" fill="#6b4a2b"/><rect x="20" y="11" width="4" height="19" fill="#999"/><path d="M24 14 L60 19 L60 22 L24 26Z" fill="#dfe6ee"/>`,
        },
        greatsword: {
          name: "Greatsword",
          desc: "+8 damage, slow heavy hits, knocks the enemy back.",
          svg: `<rect x="2" y="17" width="14" height="6" fill="#3a2a1e"/><rect x="16" y="9" width="5" height="22" fill="#777"/><path d="M21 11 H58 L62 20 L58 29 H21Z" fill="#b9bfc9" stroke="#4a4f5a" stroke-width="2"/>`,
        },
        notebook: {
          name: "Notebook",
          desc: "Death Notebook: names the enemy once per fight. They die 10s later.",
          svg: `<rect x="18" y="3" width="28" height="34" fill="#111" stroke="#ccc" stroke-width="2"/><rect x="23" y="11" width="18" height="4" fill="#eee"/><rect x="23" y="19" width="18" height="2" fill="#eee"/><rect x="23" y="25" width="12" height="2" fill="#eee"/>`,
        },
      };
  wIcons = {};
  wImgOf = (c) => (c.wimgs && c.weapon && c.wimgs[c.weapon]) || null;
  wSet = (c) => ({
        scale: 1,
        rot: 0,
        dist: 0,
        ...((c.wsets && c.weapon && c.wsets[c.weapon]) || {}),
      });
  customSfx = {};
}
