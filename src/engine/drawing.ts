import { ctx, cv, ARENA } from "./config";
import { GEO } from "./arena-geometry";
import { vc, spOf, drawSpr, rgba, hand, vcv, puff, SCENE } from "./scene";
import { getImg } from "./images";
import { drawWeapon } from "./weapons";
import { update, build } from "./game";
import { randomPair } from "./roster-helpers";
import { S } from "./state";


      // ---------- Drawing ----------
export function orb(x, y, r, c1, c2, spin) {
        const g = ctx.createRadialGradient(x, y, 1, x, y, r);
        g.addColorStop(0, "#fff"); g.addColorStop(0.35, c1); g.addColorStop(1, c2);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
        if (spin != null) { ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { const a = spin + i * 2.09; ctx.beginPath(); ctx.arc(x, y, r * 0.7, a, a + 1.2); ctx.stroke(); } }
      }

      export function drawFloorFx() {
        for (const e of S.ents) {
          if (e.k !== "dom") continue;
          const k = Math.min(1, e.age / 0.5), fade = Math.min(1, e.life / 0.6), R = e.r * (1 - Math.pow(1 - k, 3)), gojo = e.t === "gojo";
          ctx.save();
          ctx.beginPath(); GEO.V.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.clip();
          ctx.globalAlpha = fade;
          const g = ctx.createRadialGradient(e.x, e.y, R * 0.1, e.x, e.y, Math.max(2, R));
          const bc = vc(e.o, gojo ? "gojo" : "sukuna"), ds = spOf(e.o, gojo ? "gojo" : "sukuna");
          if (ds) { drawSpr(ctx, ds, e.x, e.y, R * 2, 1, e.age * (gojo ? 0.2 : -0.3)); ctx.restore(); continue; }
          g.addColorStop(0, rgba(bc, 0.2)); g.addColorStop(0.8, rgba(bc, 0.45)); g.addColorStop(1, rgba(bc, 0.85));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y, R, 0, 7); ctx.fill();
          const n = Math.round((gojo ? 50 : 24) * S.FXQ);
          for (let i = 0; i < n; i++) {
            const h = Math.sin(e.seed + i * 12.9898) * 43758.5453, fr = h - Math.floor(h);
            const a = fr * 6.283 + e.age * (gojo ? 0.3 : -0.5), d = Math.sqrt(Math.sin(i * 78.2 + e.seed) * 0.5 + 0.5) * R * 0.95;
            const x = e.x + Math.cos(a) * d, y = e.y + Math.sin(a) * d;
            if (gojo) { ctx.fillStyle = "rgba(255,255,255," + (0.4 + 0.5 * Math.sin(e.age * 4 + i)) + ")"; ctx.fillRect(x, y, 2, 2); }
            else { ctx.strokeStyle = "rgba(255,80,80,.6)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 1) * 18, y + Math.sin(a + 1) * 18); ctx.stroke(); }
          }
          ctx.strokeStyle = bc; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.x, e.y, R, 0, 7); ctx.stroke();
          ctx.restore();
        }
      }

export function sph(o, slot, x, y, r, key, spin) {
        const sp = spOf(o, slot);
        if (sp) drawSpr(ctx, sp, x, y, r * 2.6, 1, spin * 0.2);
        else orb(x, y, r, vc(o, key), rgba(vc(o, key), 0), spin);
      }

      export function drawEnts() {
        for (const e of S.ents) {
          if (e.k === "clone") {
            const c = e.o.cfg, im = getImg(c);
            ctx.save(); ctx.globalAlpha = Math.min(1, e.age / 0.4) * Math.min(1, e.life / 0.4) * 0.8; ctx.translate(e.x, e.y);
            const cs = spOf(e.o, "clone");
            if (cs) drawSpr(ctx, cs, 0, 0, e.r * 2.6, e.dir * (c.mirror ? -1 : 1), 0);
            else if (im && im.complete && im.naturalWidth) { const k = (e.r * 2.6) / Math.max(im.naturalWidth, im.naturalHeight); ctx.scale(e.dir * (c.mirror ? -1 : 1), 1); ctx.drawImage(im, (-im.naturalWidth * k) / 2, (-im.naturalHeight * k) / 2, im.naturalWidth * k, im.naturalHeight * k); }
            else { ctx.beginPath(); ctx.arc(0, 0, e.r, 0, 7); ctx.fillStyle = c.color; ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(-e.r * 0.4, -e.r * 0.3, 6, 6); ctx.fillRect(e.r * 0.15, -e.r * 0.3, 6, 6); }
            ctx.restore();
          } else if (e.k === "maha") {
            const s2 = Math.min(1, e.age / 0.6), r = e.r * s2;
            ctx.save(); ctx.translate(e.x, e.y); ctx.globalAlpha = Math.min(1, e.life / 0.4);
            const ms = spOf(e.o, e.sw > 0 ? "maha_atk" : "maha") || spOf(e.o, "maha");
            if (ms) drawSpr(ctx, ms, 0, 0, r * 2.6, e.dir || 1, 0);
            else {
            ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = "#cfcfd2"; ctx.fill(); ctx.strokeStyle = "#222"; ctx.lineWidth = 4; ctx.stroke();
            ctx.fillStyle = "#222"; ctx.fillRect(-r * 0.45, -r * 0.2, r * 0.3, 6); ctx.fillRect(r * 0.15, -r * 0.2, r * 0.3, 6); ctx.fillRect(-r * 0.3, r * 0.25, r * 0.6, 5);
            ctx.save(); ctx.translate(0, -r * 1.15); ctx.rotate(e.age * 2); ctx.strokeStyle = "#fc3"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r * 0.4, 0, 7); ctx.stroke();
            for (let i = 0; i < 8; i++) { ctx.rotate(0.785); ctx.beginPath(); ctx.moveTo(r * 0.4, 0); ctx.lineTo(r * 0.6, 0); ctx.stroke(); } ctx.restore();
            const sw = e.sw > 0 ? (e.sw / 0.3) * 2 - 1 : 0;
            ctx.rotate(e.ang + sw); ctx.strokeStyle = "#eef"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(r * 0.8, 0); ctx.lineTo(r * 1.9, 0); ctx.stroke();
            }
            ctx.restore();
            ctx.fillStyle = "#000"; ctx.fillRect(e.x - 40, e.y - r - 40, 80, 6); ctx.fillStyle = "#fff"; ctx.fillRect(e.x - 40, e.y - r - 40, (80 * Math.max(0, e.hp)) / e.max, 6);
          } else if (e.k === "pur") {
            if (e.ph === "form") {
              ctx.strokeStyle = "rgba(200,150,255,.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(e.bx, e.by); ctx.lineTo(e.rx, e.ry); ctx.stroke();
              sph(e.o, "pBlue", e.bx, e.by, 16, "pBlue", e.age * 8); sph(e.o, "pRed", e.rx, e.ry, 16, "pRed", -e.age * 8);
            } else { const pc = vc(e.o, "purple"), ps = spOf(e.o, "purple"); if (ps) drawSpr(ctx, ps, e.x, e.y, e.size * 3.6, 1, e.age * 3); else { orb(e.x, e.y, e.size * 1.8, rgba(pc, 0.5), rgba(pc, 0), null); orb(e.x, e.y, e.size * (1 + 0.08 * Math.sin(e.age * 30)), pc, rgba(pc, 0), e.age * 10); } }
          }
        }
        S.fighters.forEach((f) => {
          const o = S.fighters[1 - f.i];
          if (f.ras) { const h = hand(f, o); sph(f, "rasengan", h.x, h.y, 12 + (14 * f.ras.t) / f.ras.charge, "rasengan", f.ras.t * 20); }
          if (f.dash) sph(f, "rasengan", f.x + Math.cos(Math.atan2(f.vy, f.vx)) * f.rad, f.y + Math.sin(Math.atan2(f.vy, f.vx)) * f.rad, 24, "rasengan", performance.now() / 40);
          if (f.note) {
            const bx = f.x, by = f.y - f.rad - 28;
            const ns = spOf(f, "note");
            if (ns) drawSpr(ctx, ns, bx, by, 36, 1, 0); else { ctx.fillStyle = "#111"; ctx.fillRect(bx - 14, by - 10, 28, 20); }
            ctx.strokeStyle = ns ? "rgba(0,0,0,0)" : "#fff"; ctx.lineWidth = 1;
            for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(bx - 10, by - 5 + i * 5); ctx.lineTo(bx - 10 + ((f.note.t * 20 + i * 7) % 20), by - 5 + i * 5); ctx.stroke(); }
            ctx.save(); ctx.setLineDash([6, 6]); ctx.lineDashOffset = -performance.now() / 40; ctx.strokeStyle = "rgba(255,50,50,.8)"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(o.x, o.y, o.rad + 10, 0, 7); ctx.stroke(); ctx.restore();
          }
          if (f.odmT > 0 && f.cab.length) {
            ctx.lineCap = "round";
            for (const c of f.cab) {
              const ext = Math.min(1, c.age / 0.15), ex = f.x + (c.x - f.x) * ext, ey = f.y + (c.y - f.y) * ext;
              ctx.globalAlpha = vcv(f, "ca", 1); ctx.strokeStyle = vc(f, "cable"); ctx.lineWidth = vcv(f, "cw", 2); ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(ex, ey); ctx.stroke();
              ctx.fillStyle = vc(f, "cable"); ctx.beginPath(); ctx.arc(ex, ey, 2 + vcv(f, "cw", 2), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
            }
          }
        });
        for (const q of S.parts) { ctx.globalAlpha = Math.max(0, q.life / q.max); ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(q.x, q.y, q.s, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1;
      }

      export function drawFighter(f) {
        const r = f.rad,
          c = f.cfg;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.spinA || 0);
        if (f.titan > 0 && !spOf(f, "titan")) {
          ctx.beginPath(); ctx.arc(0, 0, r * 1.08, 0, 7); ctx.fillStyle = rgba(vc(f, "titan"), 0.28); ctx.fill();
          ctx.strokeStyle = vc(f, "titan"); ctx.lineWidth = 5; ctx.stroke();
          if (Math.random() < 0.3 * S.FXQ) puff(f.x + (Math.random() - 0.5) * r * 2, f.y - r * 0.8, "#ddd", 1, 40, 0.6, 10);
        }
        if (f.slow > 0) { ctx.strokeStyle = "rgba(120,160,255,.7)"; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.arc(0, 0, r * 1.1, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
        if (f.evade > 0) ctx.globalAlpha = 0.55;
        const im = getImg(c), ts = f.titan > 0 ? spOf(f, "titan") : null;
        if (ts) {
          if (f.flash > 0) ctx.filter = "brightness(3)";
          drawSpr(ctx, ts, 0, 0, r * 2.6, f.face * (c.mirror ? -1 : 1), 0);
          ctx.filter = "none";
        } else if (im && im.complete && im.naturalWidth) {
          const k = (r * 2.6) / Math.max(im.naturalWidth, im.naturalHeight);
          const w = im.naturalWidth * k,
            h = im.naturalHeight * k;
          const dir = f.face * (c.mirror ? -1 : 1);
          ctx.scale(dir, 1);
          ctx.filter = f.flash > 0 ? "brightness(3)" : f.titan > 0 ? "sepia(1) saturate(4) hue-rotate(-30deg)" : "none";
          ctx.drawImage(im, -w / 2, -h / 2 - r * 0.1, w, h);
          ctx.filter = "none";
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, 7);
          ctx.fillStyle = f.titan > 0 ? "#b44" : c.color;
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(-14, -8, 8, 0, 7);
          ctx.arc(14, -8, 8, 0, 7);
          ctx.fill();
          ctx.fillStyle = "#000";
          ctx.beginPath();
          ctx.arc(-14, -8, 3, 0, 7);
          ctx.arc(14, -8, 3, 0, 7);
          ctx.fill();
          ctx.fillRect(-12, 14, 24, 4);
          if (f.flash > 0) {
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, 7);
            ctx.fillStyle = "rgba(255,255,255,.6)";
            ctx.fill();
          }
        }
        ctx.restore();
      }

      export function rrect(g, x, y, w, h, r) {
        r = Math.min(r, h / 2, w / 2);
        g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
      }

      // HP bar under a fighter: flat square bar, black outline, solid colours.
      export function drawHP(f) {
        if (!f || f.hp <= 0) return;
        const c = f.cfg, pct = Math.max(0, Math.min(1, f.hp / c.hp)), tp = Math.max(pct, Math.min(1, (f.hpT == null ? f.hp : f.hpT) / c.hp));
        const b = 3;                                                                 // border thickness
        const w = Math.round(Math.max(48, f.rad * 1.3)), h = 18, x = Math.round(f.x - w / 2), y = Math.round(f.y + f.rad * 1.2 + 6 + b);
        ctx.save();
        ctx.fillStyle = "#000"; ctx.fillRect(x - b, y - b, w + 2 * b, h + 2 * b);  // outline
        ctx.fillStyle = "#4a1212"; ctx.fillRect(x, y, w, h);                        // empty part
        ctx.fillStyle = "#e6c229"; ctx.fillRect(x, y, Math.round(w * tp), h);       // just-lost part
        ctx.fillStyle = pct > 0.5 ? "#2fb344" : pct > 0.25 ? "#e8a317" : "#d62b2b";
        ctx.fillRect(x, y, Math.round(w * pct), h);
        ctx.restore();
      }

      // Damage number: plain sans-serif digits with a thin black outline, floats up and fades.
      export function drawDmgText(t) {
        const a = Math.max(0, Math.min(1, t.life / 0.4)), size = t.small ? 20 : t.big ? 32 : 26;
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(Math.round(t.x), Math.round(t.y));
        ctx.font = size + "px Arial, Helvetica, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
        ctx.lineWidth = 3; ctx.strokeStyle = "#000"; ctx.strokeText(t.s, 0, 0);
        ctx.fillStyle = t.big ? "#ffd21f" : "#ff3030"; ctx.fillText(t.s, 0, 0);
        ctx.restore();
      }
export let CAM: any;

      export function draw() {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.setTransform(S.QUAL, 0, 0, S.QUAL, 0, 0);
        ctx.save();
        ctx.beginPath();
        ctx.rect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
        ctx.clip();
        ctx.fillStyle = "#22222c";
        ctx.fillRect(ARENA.x, ARENA.y, ARENA.w, ARENA.h);
        if (S.shake > 0)
          ctx.translate(
            (Math.random() - 0.5) * S.shake,
            (Math.random() - 0.5) * S.shake,
          );
        // camera: smoothly follows the fighters (off while the arena editor is open so mouse picking stays exact)
        {
          const now = performance.now(), dtc = Math.min(0.05, (now - (CAM.t || now)) / 1000); CAM.t = now;
          const live = S.fighters.filter((f) => f.hp > 0), src = live.length ? live : S.fighters;
          const tz = GEO.showSel ? 1 : CAM.zoom;
          let tx = S.CW / 2, ty = S.CH / 2;
          if (src.length && !GEO.showSel) {
            tx = src.reduce((q, f) => q + f.x, 0) / src.length; ty = src.reduce((q, f) => q + f.y, 0) / src.length;
            const hx = S.CW / (2 * tz) - SCENE.m, hy = S.CH / (2 * tz) - SCENE.m; // never show past the drawn background
            tx = Math.min(S.CW - hx, Math.max(hx, tx)); ty = Math.min(S.CH - hy, Math.max(hy, ty));
          }
          const k = CAM.on ? 1 - Math.exp(-dtc * 2) : 1; CAM.on = true;
          CAM.x += (tx - CAM.x) * k; CAM.y += (ty - CAM.y) * k; CAM.z += (tz - CAM.z) * k;
          ctx.translate(S.CW / 2, S.CH / 2); ctx.scale(CAM.z, CAM.z); ctx.translate(-CAM.x, -CAM.y);
        }
        const z = 1 + S.punch;
        ctx.translate(S.fx, S.fy);
        ctx.scale(z, z);
        ctx.translate(-S.fx, -S.fy);
        GEO.draw(ctx);
        drawFloorFx();
        [...S.fighters]
          .sort((a, b) => a.y - b.y)
          .forEach((f) => {
            drawFighter(f);
            drawWeapon(f);
          });
        drawEnts();
        S.fighters.forEach(drawHP);
        S.beams.forEach((b) => {
          ctx.globalAlpha = Math.min(1, b.life / 0.3);
          ctx.strokeStyle = b.color;
          ctx.lineWidth = (16 * b.life) / 0.3 + 2;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(b.x1, b.y1);
          ctx.lineTo(b.x2, b.y2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        });
        S.bullets.forEach((p) => {
          ctx.fillStyle = vc(p.src, "bullet");
          ctx.beginPath();
          ctx.arc(p.x, p.y, 5, 0, 7);
          ctx.fill();
          ctx.strokeStyle = rgba(vc(p.src, "trail"), 0.5);
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03);
          ctx.stroke();
        });
        S.texts.forEach(drawDmgText);
        ctx.restore();
      }

      export function loop(now) {
        const raw = Math.min(0.05, (now - S.last) / 1000);
        S.last = now;
        const dt = S.slowT > 0 ? raw * 0.25 : raw;
        S.slowT -= raw;
        if (!S.paused) update(dt);
        if (S.state === "over" && S.mode === "auto" && (S.overT += raw) > 3) {
          randomPair();
          build();
          S.state = "fight";
        }
        draw();
        requestAnimationFrame(loop);
      }

export function init() {
  CAM = { on: false, x: 360, y: 360, z: 1, zoom: 1.2, t: 0 };
  S.last = performance.now();
}
