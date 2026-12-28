import { SCENE0 } from "./config";
import { GEO, sh } from "./arena-geometry";
import { idbDo } from "./saved-sounds";
import { getImg } from "./images";
import { ap, hurt, ko, wp } from "./per-fighter-ability-settings";
import { addText } from "./game";
import { ABIL } from "./abilities";
import { abSound } from "./weapons";
import { S } from "./state";
import { ARENA_ASSETS } from "./assets";
export let BG0: any;
export let SCENE: any;

      export function geoSan(j) {
        const d = GEO.def(), n = (v, a, b, f) => { v = parseFloat(v); return isFinite(v) ? Math.min(b, Math.max(a, v)) : f; };
        const k = (v, f) => (/^#[0-9a-f]{6}$/i.test(v) ? v : f);
        j = j && typeof j === "object" ? j : {};
        const fs = Array.isArray(j.faces) ? j.faces : [], im = j.img && typeof j.img === "object" ? j.img : {};
        return { style: j.style === "proc" ? "proc" : j.style === "image" ? "image" : "flat", n: Math.round(n(j.n, 3, 12, d.n)), R: n(j.R, 80, 620, d.R), rot: n(j.rot, -360, 360, d.rot),
          dx: n(j.dx, -300, 300, 0), dy: n(j.dy, -400, 400, 0), floor: k(j.floor, d.floor), bg1: k(j.bg1, d.bg1), bg2: k(j.bg2, d.bg2), vig: n(j.vig, 0, 0.9, d.vig),
          deco: ((o) => ({ fx: o.fx === "cracks" ? "cracks" : "sand", torch: !!o.torch, banners: !!o.banners, water: !!o.water }))(j.deco || {}),
          img: { s: n(im.s, 30, 150, d.img.s), rot: n(im.rot, -180, 180, 0), x: n(im.x, -300, 300, 0), y: n(im.y, -400, 400, 0), shadow: n(im.shadow, 0, 60, d.img.shadow), op: n(im.op, 0.2, 1, 1) },
          faces: d.faces.map((f, i) => { const s = fs[i] || {}; return { color: k(s.color, f.color), thick: n(s.thick, 12, 56, f.thick), off: n(s.off, -200, 200, f.off),
            bright: n(s.bright, 0.5, 1.6, f.bright), glow: n(s.glow, 0, 30, f.glow), glowC: k(s.glowC, f.glowC), mat: ["blocks", "bricks", "smooth"].includes(s.mat) ? s.mat : f.mat }; }) };
      }
export let DEFCOL: any;
export let COLLBL: any;
export let SLOTS: any;
export let SP0: any;
export let SPIN0: any;
export let vc: any;
export let vcv: any;
export let rgba: any;

      export function spOf(c, slot) {
        c = c.cfg || c;
        const u = c.simg && c.simg[slot];
        if (!u || u[0] === "@") return null;
        const im = getImg({ img: u });
        return im && im.complete && im.naturalWidth ? { im, p: { ...SP0, ...(c.vis && c.vis.sp && c.vis.sp[slot]) } } : null;
      }

      export function drawSpr(g, sp, x, y, diam, flip, rot) {
        const { im, p } = sp, k = (diam / Math.max(im.naturalWidth, im.naturalHeight)) * (p.size / 100), w = im.naturalWidth * k, h = im.naturalHeight * k;
        g.save(); g.translate(x + (p.x * diam) / 100, y + (p.y * diam) / 100); g.rotate((p.rot * Math.PI) / 180 + (rot || 0)); g.scale(flip || 1, 1);
        g.drawImage(im, -w * p.ax, -h * p.ay, w, h); g.restore();
      }
export let hand: any;

      export function puff(x, y, c, n, sp, life, sz) {
        n = Math.round(n * S.FXQ);
        for (let i = 0; i < n && S.parts.length < 500; i++) {
          const a = Math.random() * 6.283, v = sp * (0.3 + Math.random());
          S.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: life * (0.6 + Math.random() * 0.6), max: life, c, s: sz * (0.6 + Math.random() * 0.8) });
        }
      }

      export function slash(x1, y1, x2, y2, c) { if (S.beams.length < 60) S.beams.push({ x1, y1, x2, y2, life: 0.25, color: c }); }

      export function tickParts(dt) {
        for (const q of S.parts) { q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 1 - 2 * dt; q.vy *= 1 - 2 * dt; }
        S.parts = S.parts.filter((q) => q.life > 0);
      }

      export function knock(a, b, px) {
        const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const q = GEO.fix(b.x + ((b.x - a.x) / d) * px, b.y + ((b.y - a.y) / d) * px, b.rad);
        b.x = q.x; b.y = q.y;
      }
export let dodged: any;
export let ACT: any;
export let READY: any;

      export function chase(e, o, dt) {
        const dx = o.x - e.x, dy = o.y - e.y, L = Math.hypot(dx, dy) || 1;
        e.dir = dx > 0 ? 1 : -1; e.ang = Math.atan2(dy, dx);
        if (L > e.r + o.rad * 0.5) { e.x += (dx / L) * e.sp * dt; e.y += (dy / L) * e.sp * dt; }
        const q = GEO.fix(e.x, e.y, e.r); e.x = q.x; e.y = q.y;
        return L;
      }

      export function tickEnts(dt) {
        for (const e of S.ents) {
          const f = e.o, o = S.fighters[1 - f.i];
          e.age += dt;
          if (e.k !== "pur") e.life -= dt;
          if (e.k === "clone" || e.k === "maha") {
            e.hc -= dt; e.ph -= dt; e.sw -= dt;
            if (e.age < 0.4) continue;
            const L = chase(e, o, dt);
            const reach = e.k === "maha" ? 26 : 4;
            if (L < e.r + o.rad + reach && e.hc <= 0) {
              e.hc = e.k === "maha" ? 0.8 : 0.5; e.sw = 0.3;
              if (dodged(o)) addText(o, "MISS", "#aaa");
              else {
                hurt(o, f, e.dmg, e.k === "maha" ? "MAHORAGA " : "CLONE ", e.k === "maha");
                if (e.k === "maha") { knock(e, o, 50); slash(e.x, e.y, o.x, o.y, "#fff"); S.shake = 8; }
                puff(o.x, o.y, e.k === "maha" ? "#fff" : "#eee", 6, 180, 0.3, 4);
              }
              if (e.k === "clone") { e.x -= Math.cos(e.ang) * 25; e.y -= Math.sin(e.ang) * 25; }
            }
            if (L < e.r + o.rad && e.ph <= 0) { e.ph = 0.6; e.hp -= Math.max(3, o.cfg.dmg * 0.7); }
            if (e.hp <= 0) e.life = 0;
            if (e.life <= 0) puff(e.x, e.y, "#ddd", e.k === "maha" ? 30 : 10, 220, 0.5, 6);
          } else if (e.k === "dom") {
            e.x = f.x; e.y = f.y;
            const act = e.age > 0.4 && e.life > 0.5, inside = act && Math.hypot(o.x - e.x, o.y - e.y) < e.r + o.rad * 0.5;
            if (e.t === "gojo") {
              if (inside) { o.slow = 0.15; o.slowK = 1 - e.pw / 100; o.noAtk = 0.15; e.acc += dt; if (e.acc >= 0.5) { e.acc -= 0.5; hurt(o, f, e.dm * 0.5, "VOID ", false, true); } }
            } else {
              if (act) e.acc = Math.min(3, e.acc + dt * e.rate);
              while (e.acc >= 1) {
                e.acc -= 1;
                if (inside) { const a = Math.random() * 6.283; slash(o.x - Math.cos(a) * 70, o.y - Math.sin(a) * 70, o.x + Math.cos(a) * 70, o.y + Math.sin(a) * 70, vc(f, "sukuna")); hurt(o, f, e.pw, "", false, true); puff(o.x, o.y, vc(f, "sukuna"), 3, 200, 0.3, 4); }
              }
              e.vt -= dt;
              if (act && e.vt <= 0) { e.vt = 0.1; const a = Math.random() * 6.283, d = Math.random() * e.r * 0.9, x = e.x + Math.cos(a) * d, y = e.y + Math.sin(a) * d, b = Math.random() * 6.283; slash(x - Math.cos(b) * 40, y - Math.sin(b) * 40, x + Math.cos(b) * 40, y + Math.sin(b) * 40, vc(f, "sukuna")); }
            }
          } else if (e.k === "pur") {
            if (e.ph === "form") {
              if (f.stun > 0) { e.dead = true; puff(f.x, f.y, vc(f, "purple"), 10, 150, 0.4, 5); continue; }
              e.t += dt;
              const a = Math.atan2(o.y - f.y, o.x - f.x), k = Math.min(1, e.t / e.form), px = f.x + Math.cos(a) * (f.rad + 36), py = f.y + Math.sin(a) * (f.rad + 36), sep = (1 - k) * 120 * (0.25 + 0.75 * (1 - k)) + 4;
              e.a = a; e.px = px; e.py = py;
              e.bx = px + Math.cos(a + 1.571) * sep; e.by = py + Math.sin(a + 1.571) * sep;
              e.rx = px - Math.cos(a + 1.571) * sep; e.ry = py - Math.sin(a + 1.571) * sep;
              if (Math.random() < 0.5) { puff(e.bx, e.by, vc(f, "pBlue"), 1, 60, 0.3, 3); puff(e.rx, e.ry, vc(f, "pRed"), 1, 60, 0.3, 3); }
              if (k >= 1) {
                e.ph = "fly"; e.x = px; e.y = py; e.sp = ap(f.cfg, "purple", "speed"); e.vx = Math.cos(a) * e.sp; e.vy = Math.sin(a) * e.sp;
                e.life = ap(f.cfg, "purple", "range") / e.sp; puff(px, py, "#fff", 30, 400, 0.5, 8); puff(px, py, vc(f, "purple"), 24, 300, 0.6, 7); S.shake = 16; S.punch = 0.4;
              }
            } else {
              e.x += e.vx * dt; e.y += e.vy * dt;
              if (Math.random() < 0.9) puff(e.x, e.y, vc(f, "purple"), 1, 40, 0.5, e.size * 0.3);
              const boom = (hit) => { e.dead = true; puff(e.x, e.y, "#fff", 20, 500, 0.5, 9); puff(e.x, e.y, vc(f, "purple"), 30, 420, 0.8, 9); S.shake = hit ? 24 : 12; abSound("purple_hit"); };
              if (Math.hypot(o.x - e.x, o.y - e.y) < e.size + o.rad) {
                hurt(o, f, ap(f.cfg, "purple", "power"), "PURPLE ", true);
                knock(e, o, ap(f.cfg, "purple", "knock")); boom(true);
              } else if (!GEO.inside(e.x, e.y, 0)) boom(false);
              else if (e.life <= 0) { e.dead = true; puff(e.x, e.y, vc(f, "purple"), 12, 200, 0.5, 6); }
            }
            if (e.ph === "fly") e.life -= dt;
          }
        }
        S.ents = S.ents.filter((e) => !e.dead && (e.k === "pur" ? e.life > 0 : e.life > 0));
      }

      export function tickNote(f, o, dt) {
        const n = f.note;
        if (f.stun > 0 || o.hp <= 0) { f.note = null; addText(f, "INTERRUPTED", "#999"); return; }
        n.t += dt;
        if (Math.random() < 0.3) puff(f.x, f.y - f.rad - 20, "#f33", 1, 40, 0.4, 2);
        if (n.t < n.prep) return;
        f.note = null;
        if (Math.hypot(o.x - f.x, o.y - f.y) > ap(f.cfg, "deathnote", "range") * 1.2) { addText(f, "OUT OF RANGE", "#999"); return; }
        slash(o.x, o.y - 330, o.x, o.y, vc(f, "note")); puff(o.x, o.y, vc(f, "note"), 30, 320, 0.7, 6); S.shake = 20; abSound("deathnote_hit");
        if (!o.cfg.boss && o.hp <= (o.cfg.hp * ap(f.cfg, "deathnote", "kill")) / 100) { addText(o, "DEATH", "#f33"); o.hp = 0; ko(f, o); }
        else hurt(o, f, ap(f.cfg, "deathnote", "power"), "DEATH NOTE ", true);
      }

      export function dashMove(f, dt) {
        const o = S.fighters[1 - f.i], d = f.dash, dx = o.x - f.x, dy = o.y - f.y, L = Math.hypot(dx, dy) || 1;
        f.vx = (dx / L) * d.sp; f.vy = (dy / L) * d.sp; f.x += f.vx * dt; f.y += f.vy * dt; d.left -= d.sp * dt; f.face = f.vx > 0 ? 1 : -1;
        GEO.bounce(f); puff(f.x, f.y, vc(f, "rasengan"), 1, 50, 0.3, 5);
        if (Math.hypot(o.x - f.x, o.y - f.y) < f.rad + o.rad + 8) {
          f.dash = null; f.hitCd = 0.4; S.shake = 18; S.punch = 0.5; S.fx = o.x; S.fy = o.y;
          hurt(o, f, ap(f.cfg, "rasengan", "power"), "RASENGAN ", true);
          knock(f, o, ap(f.cfg, "rasengan", "knock")); puff(o.x, o.y, vc(f, "rasengan"), 24, 300, 0.5, 8);
        } else if (d.left <= 0) f.dash = null;
      }

export function spinTick(f, dt) {
        const sp = { ...SPIN0, ...(f.cfg.vis && f.cfg.vis.spin) }, on = sp.on && f.odmT > 0 && f.cab.length > 0;
        let tw = 0;
        if (on) {
          const v = Math.hypot(f.vx, f.vy), k = sp.mode === "cont" ? 1 : Math.max(0.3, Math.min(1.2, v / wp(f.cfg, "maxv")));
          const dir = sp.mode === "flipF" ? f.face : sp.mode === "flipB" ? -f.face : sp.dir;
          tw = dir * sp.speed * 6.283 * k * (f.cab.length > 1 ? 0.7 : 1);
        }
        f.spinW += (tw - f.spinW) * Math.min(1, dt * 8); f.spinA += f.spinW * dt;
        if (!on) {
          const t = Math.round(f.spinA / 6.283) * 6.283;
          f.spinA += (t - f.spinA) * Math.min(1, dt * 6);
          if (Math.abs(f.spinW) < 0.3 && Math.abs(t - f.spinA) < 0.02) { f.spinA = 0; f.spinW = 0; }
        }
      }

      export function odmMove(f, dt) {
        const pull = wp(f.cfg, "pull"), mx = wp(f.cfg, "maxv");
        let ax = 0, ay = 0;
        f.cab = f.cab.filter((c) => {
          c.age += dt;
          const dx = c.x - f.x, dy = c.y - f.y, d = Math.hypot(dx, dy) || 1;
          if (d < 50 && c.age > 0.2) return false;
          ax += (dx / d) * pull; ay += (dy / d) * pull;
          if (f.cab.length > 1) { ax += (-dy / d) * pull * 0.45 * c.s; ay += (dx / d) * pull * 0.45 * c.s; }
          return true;
        });
        f.vx += ax * dt; f.vy += ay * dt;
        const v = Math.hypot(f.vx, f.vy);
        if (v > mx) { f.vx *= mx / v; f.vy *= mx / v; }
        f.odmT -= dt;
        if (!f.cab.length || f.odmT <= 0) { f.odmT = 0; f.cab = []; return; }
        f.x += f.vx * dt; f.y += f.vy * dt; f.face = f.vx > 0 ? 1 : -1; GEO.bounce(f);
        if (Math.random() < 0.5) puff(f.x, f.y, "#ccd", 1, 30, 0.3, 3);
      }

      export function startOdm(f, o) {
        const rg = wp(f.cfg, "range"), dx = o.x - f.x, dy = o.y - f.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, cab = [];
        const sg = Math.random() < 0.5 ? 1 : -1;
        [[0, 1], [0.9 * sg, sg], [-0.9 * sg, -sg]].slice(0, 2).forEach(([r, s]) => {
          const c = Math.cos(r), n = Math.sin(r), pt = GEO.ray(o.x, o.y, ux * c - uy * n, ux * n + uy * c);
          if (Math.hypot(pt.x - f.x, pt.y - f.y) <= rg) cab.push({ x: pt.x, y: pt.y, s, age: 0 });
        });
        if (!cab.length) return false;
        f.cab = cab; f.odmT = wp(f.cfg, "dur"); abSound("w_odm"); return true;
      }

export function init() {
  BG0 = { fit: "cover", zoom: 100, x: 0, y: 0, bright: 1, blur: 0, vig: 0, color: "#6f9e8a" };
  SCENE = {
        m: 40, bgImg: null, arImg: null, bgUrl: null, arUrl: null, bgOn: SCENE0.bgOn === true,
        bg: { ...BG0, ...(SCENE0.bg || {}) },
        load(url) { return new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = url; }); },
        async refreshImgs() {
          this.bgImg = this.bgOn ? await this.load(this.bgUrl || ARENA_ASSETS.bg) : null;
          this.arImg = await this.load(this.arUrl || ARENA_ASSETS.hex);
          GEO.dirty = true;
        },
        async boot() {
          await this.refreshImgs();
          const b = await idbDo("readonly", (st) => st.get("img:scene-bg")), a = await idbDo("readonly", (st) => st.get("img:scene-arena2"));
          if (b || a) { this.bgUrl = b || null; this.arUrl = a || null; await this.refreshImgs(); }
        },
        save() { try { localStorage.setItem("arena-scene3", JSON.stringify({ fmt: S.CH > S.CW ? "v" : "sq", q: S.QUAL, bg: this.bg, bgOn: this.bgOn, look: 2 })); } catch (e) {} },
        async saveImg(kind, url) { await idbDo("readwrite", (st) => (url ? st.put(url, "img:scene-" + kind) : st.delete("img:scene-" + kind))); },
        async setBg(url) { this.bgUrl = url; this.bgOn = true; await this.refreshImgs(); this.saveImg("bg", url); this.save(); },
        async setArena(url) { this.arUrl = url; await this.refreshImgs(); this.saveImg("arena2", url); },
        drawBg(g) {
          const m = this.m, B = this.bg, FW = S.CW + 2 * m, FH = S.CH + 2 * m, im = this.bgImg;
          { const vg = g.createLinearGradient(0, -m, 0, S.CH + m); vg.addColorStop(0, sh(B.color, 1.05)); vg.addColorStop(1, sh(B.color, 0.94)); g.fillStyle = vg; g.fillRect(-m, -m, FW, FH); }
          if (im && im.naturalWidth) {
            const iw = im.naturalWidth, ih = im.naturalHeight;
            let dw, dh;
            if (B.fit === "stretch") { dw = S.CW; dh = S.CH; }
            else { const k = B.fit === "contain" ? Math.min(S.CW / iw, S.CH / ih) : Math.max(S.CW / iw, S.CH / ih); dw = iw * k; dh = ih * k; }
            dw *= B.zoom / 100; dh *= B.zoom / 100;
            const px = (S.CW - dw) / 2 + (B.x / 100) * S.CW, py = (S.CH - dh) / 2 + (B.y / 100) * S.CH;
            g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
            if (B.blur > 0) {
              // Safari has no canvas blur filter, so blur = draw small, then scale back up
              const f = 1 / (1 + B.blur * 0.6), t = document.createElement("canvas");
              t.width = Math.max(8, Math.round(dw * S.QUAL * f)); t.height = Math.max(8, Math.round(dh * S.QUAL * f));
              const tg = t.getContext("2d"); tg.imageSmoothingQuality = "high"; tg.drawImage(im, 0, 0, t.width, t.height);
              g.drawImage(t, px, py, dw, dh);
            } else g.drawImage(im, px, py, dw, dh);
          }
          if (B.bright < 1) { g.fillStyle = "rgba(0,0,0," + (1 - B.bright) + ")"; g.fillRect(-m, -m, FW, FH); }
          else if (B.bright > 1) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,255,255," + (B.bright - 1) * 0.5 + ")"; g.fillRect(-m, -m, FW, FH); g.restore(); }
          if (B.vig > 0) {
            const gr = g.createRadialGradient(S.CW / 2, S.CH / 2, Math.min(S.CW, S.CH) * 0.25, S.CW / 2, S.CH / 2, Math.hypot(S.CW, S.CH) * 0.55);
            gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0," + B.vig + ")");
            g.fillStyle = gr; g.fillRect(-m, -m, FW, FH);
          }
        },
        compose(g) {
          this.drawBg(g);
          const im = this.arImg, I = GEO.cfg.img;
          if (!im || !im.naturalWidth) return;
          const k = ((I.s / 100) * S.CW) / im.naturalWidth, w = im.naturalWidth * k, h = im.naturalHeight * k;
          g.save();
          g.translate(GEO.cx + I.x, GEO.cy + I.y); g.rotate((I.rot * Math.PI) / 180);
          if (I.shadow > 0) { g.shadowColor = "rgba(0,0,0,.65)"; g.shadowBlur = I.shadow * S.QUAL; g.shadowOffsetY = I.shadow * 0.25 * S.QUAL; }
          g.globalAlpha = I.op; g.imageSmoothingQuality = "high"; g.drawImage(im, -w / 2, -h / 2, w, h);
          g.restore();
        },
      };

      (function () {
        let j = null;
        try { j = JSON.parse(localStorage.getItem("arena-geo5") || "null"); } catch (e) {}
        if (!GEO.set(geoSan(j))) GEO.set(GEO.def());
      })();
  S.ents = [];
  S.parts = [];
  S.paused = false;
  S.FXQ = 1;
  DEFCOL = { cable: "#cfd3da", bullet: "#ffdd33", trail: "#ffdc50", muzzle: "#ffdd33", rasengan: "#66ccff", pBlue: "#44aaff", pRed: "#ff4444", purple: "#cc44ff", gojo: "#6688ff", sukuna: "#ff3030", titan: "#ee5544", note: "#ff3333" };
  COLLBL = { cable: "Cable", bullet: "Bullet", trail: "Bullet trail", muzzle: "Muzzle flash", rasengan: "Rasengan energy", pBlue: "Purple: blue sphere", pRed: "Purple: red sphere", purple: "Purple: merged ball", gojo: "Domain: Gojo", sukuna: "Domain / slashes: Sukuna", titan: "Titan aura", note: "Death Note strike" };
  SLOTS = { titan: "Titan form", maha: "Mahoraga (idle)", maha_atk: "Mahoraga (attack)", clone: "Shadow clone", pBlue: "Purple: blue sphere", pRed: "Purple: red sphere", purple: "Purple: merged ball", rasengan: "Rasengan orb", gojo: "Domain: Gojo", sukuna: "Domain: Sukuna", note: "Death Note book" };
  SP0 = { size: 100, x: 0, y: 0, rot: 0, ax: 0.5, ay: 0.5 };
  SPIN0 = { on: true, mode: "spin", speed: 1.5, dir: 1 };
  vc = (f, k) => { const c = f.cfg || f; return (c.vis && c.vis.col && c.vis.col[k]) || DEFCOL[k]; };
  vcv = (f, k, d) => { const c = f.cfg || f; return c.vis && c.vis[k] != null ? c.vis[k] : d; };
  rgba = (h, a) => "rgba(" + [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(",") + "," + a + ")";
  hand = (f, o) => { const a = Math.atan2(o.y - f.y, o.x - f.x); return { x: f.x + Math.cos(a) * (f.rad + 16), y: f.y + Math.sin(a) * (f.rad + 16), a }; };
  dodged = (o) => Math.random() < (o.cfg.dodge || 0);
  ACT = {
        clones(f) {
          const n = ap(f.cfg, "clones", "count"), life = ap(f.cfg, "clones", "dur");
          const mine = S.ents.filter((e) => e.k === "clone" && e.o === f);
          while (mine.length + n > 6 && mine.length) mine.shift().dead = true;
          for (let i = 0; i < n; i++) {
            const a = (6.283 * i) / n + Math.random(), q = GEO.fix(f.x + Math.cos(a) * (f.rad + 30), f.y + Math.sin(a) * (f.rad + 30), f.rad * 0.7);
            S.ents.push({ k: "clone", o: f, x: q.x, y: q.y, r: f.rad * 0.7, hp: ap(f.cfg, "clones", "hp"), life, dmg: ap(f.cfg, "clones", "power"), sp: ap(f.cfg, "clones", "speed"), hc: 0, ph: 0, age: 0, dir: 1 });
            puff(q.x, q.y, "#eee", 10, 160, 0.5, 6);
          }
          addText(f, "CLONES!", ABIL.clones.color);
        },
        rasengan(f) { f.ras = { t: 0, charge: ap(f.cfg, "rasengan", "charge") }; addText(f, "RASENGAN!", ABIL.rasengan.color); },
        gojo(f) { S.ents.push({ k: "dom", t: "gojo", o: f, x: f.x, y: f.y, r: ap(f.cfg, "gojo", "radius"), life: ap(f.cfg, "gojo", "dur") + 0.6, age: 0, acc: 0, seed: Math.random() * 100, pw: ap(f.cfg, "gojo", "power"), dm: ap(f.cfg, "gojo", "dmg") }); S.shake = 14; addText(f, "DOMAIN EXPANSION", ABIL.gojo.color); },
        sukuna(f) { S.ents.push({ k: "dom", t: "suk", o: f, x: f.x, y: f.y, r: ap(f.cfg, "sukuna", "radius"), life: ap(f.cfg, "sukuna", "dur") + 0.6, age: 0, acc: 0, vt: 0, seed: Math.random() * 100, rate: ap(f.cfg, "sukuna", "rate"), pw: ap(f.cfg, "sukuna", "power") }); S.shake = 14; addText(f, "DOMAIN EXPANSION", ABIL.sukuna.color); },
        mahoraga(f) {
          S.ents.filter((e) => e.k === "maha" && e.o === f).forEach((e) => (e.dead = true));
          const q = GEO.fix(f.x + 90, f.y, 70);
          S.ents.push({ k: "maha", o: f, x: q.x, y: q.y, r: 70, hp: ap(f.cfg, "mahoraga", "hp"), max: ap(f.cfg, "mahoraga", "hp"), life: ap(f.cfg, "mahoraga", "dur"), dmg: ap(f.cfg, "mahoraga", "power"), sp: ap(f.cfg, "mahoraga", "speed"), hc: 0, ph: 0, sw: 0, ang: 0, age: 0 });
          puff(q.x, q.y, "#ddd", 30, 260, 0.7, 8); S.shake = 10; addText(f, "MAHORAGA!", "#fff");
        },
        titan(f) { f.titan = ap(f.cfg, "titan", "dur"); puff(f.x, f.y, "#e65", 36, 380, 0.8, 9); puff(f.x, f.y, "#fff", 16, 200, 0.6, 12); S.shake = 18; S.punch = 0.5; addText(f, "TITAN!", ABIL.titan.color); },
        deathnote(f) { f.note = { t: 0, prep: ap(f.cfg, "deathnote", "prep") }; addText(f, "NAME WRITTEN...", ABIL.deathnote.color); },
        purple(f) { S.ents.push({ k: "pur", o: f, ph: "form", t: 0, form: ap(f.cfg, "purple", "form"), life: 99, age: 0, size: ap(f.cfg, "purple", "size"), a: 0, bx: f.x, by: f.y, rx: f.x, ry: f.y }); addText(f, "HOLLOW PURPLE", ABIL.purple.color); },
      };
  READY = {
        rasengan: (f, o) => Math.hypot(o.x - f.x, o.y - f.y) < ap(f.cfg, "rasengan", "range") * 0.85 + f.rad && !f.ras && !f.dash,
        gojo: (f, o) => Math.hypot(o.x - f.x, o.y - f.y) < ap(f.cfg, "gojo", "radius") * 1.2,
        sukuna: (f, o) => Math.hypot(o.x - f.x, o.y - f.y) < ap(f.cfg, "sukuna", "radius") * 1.2,
        titan: (f) => !(f.titan > 0),
        deathnote: (f, o) => !f.note && o.hp > 0 && Math.hypot(o.x - f.x, o.y - f.y) < ap(f.cfg, "deathnote", "range"),
        purple: (f, o) => !S.ents.some((e) => e.k === "pur" && e.o === f) && Math.hypot(o.x - f.x, o.y - f.y) < ap(f.cfg, "purple", "range") * 0.8,
      };
}
