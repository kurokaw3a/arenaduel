import { SCENE } from "./scene";
import { S } from "./state";
export let FACE0: any;
export let sh: any;
export let GEO: any;

export function init() {
  FACE0 = { color: "#b79f7c", thick: 34, off: 0, bright: 1, glow: 0, glowC: "#ffcc66", mat: "blocks" };
  sh = (h, k) => "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).toString(16).padStart(2, "0")).join("");
  GEO = {
        N: 6, cx: 360, cy: 360, cfg: null, F: [], V: [], O: [], cache: null, dirty: true,
        sel: 0, showSel: false, showPhys: true, hit: new Array(12).fill(0),
        def() {
          return { style: "flat", n: 4, R: 231, rot: 0, dx: -30, dy: 0, floor: "#d6b57a", bg1: "#3a2a1c", bg2: "#0d0907", vig: 0.45,
            deco: { fx: "sand", torch: false, banners: false, water: false },
            img: { s: 61, rot: 0, x: 0, y: 0, shadow: 0, op: 1 },
            faces: Array.from({ length: 12 }, () => ({ ...FACE0, thick: 18, off: 0 })) };
        },
        compute(c) {
          const N = c.n, cx = S.CW / 2 + c.dx, cy = S.CH / 2 + c.dy, F = [];
          for (let i = 0; i < N; i++) {
            const a = ((c.rot + (i * 360) / N) * Math.PI) / 180, f = c.faces[i];
            F.push({ nx: Math.cos(a), ny: Math.sin(a), d: c.R + f.off, t: f.thick });
          }
          const meet = (a, b, k) => {
            const da = a.d + (k ? a.t : 0), db = b.d + (k ? b.t : 0), det = a.nx * b.ny - a.ny * b.nx;
            return { x: cx + (da * b.ny - db * a.ny) / det, y: cy + (a.nx * db - b.nx * da) / det };
          };
          const V = [], O = [];
          for (let i = 0; i < N; i++) { V.push(meet(F[i], F[(i + 1) % N], 0)); O.push(meet(F[i], F[(i + 1) % N], 1)); }
          return { F, V, O, N, cx, cy };
        },
        // every face must keep a real edge (no self-intersection / vanished walls)
        ok(g) {
          const N = g.N;
          for (let i = 0; i < N; i++) {
            const f = g.F[i], tx = -f.ny, ty = f.nx;
            const A = g.V[(i + N - 1) % N], B = g.V[i], A2 = g.O[(i + N - 1) % N], B2 = g.O[i];
            if ((B.x - A.x) * tx + (B.y - A.y) * ty < 14) return false;
            if ((B2.x - A2.x) * tx + (B2.y - A2.y) * ty < 4) return false;
          }
          return true;
        },
        set(c) {
          const g = this.compute(c);
          if (!this.ok(g)) return false;
          this.cfg = c; this.N = g.N; this.cx = g.cx; this.cy = g.cy; this.F = g.F; this.V = g.V; this.O = g.O; this.dirty = true;
          return true;
        },
        inside(x, y, r) {
          for (const f of this.F) if (f.nx * (x - this.cx) + f.ny * (y - this.cy) > f.d - r) return false;
          return true;
        },
        // push a circle back inside (no velocity change); handles corners via repeated passes
        fix(x, y, r) {
          for (let p = 0; p < 4; p++)
            for (const f of this.F) {
              const s = f.d - r - (f.nx * (x - this.cx) + f.ny * (y - this.cy));
              if (s < 0) { x += f.nx * s; y += f.ny * s; }
            }
          return { x, y };
        },
        // wall collision: correct position, reflect velocity about the face normal
        bounce(f) {
          const r = f.rad;
          for (let p = 0; p < 4; p++)
            this.F.forEach((w, i) => {
              const s = w.d - r - (w.nx * (f.x - this.cx) + w.ny * (f.y - this.cy));
              if (s >= 0) return;
              f.x += w.nx * s; f.y += w.ny * s;
              const vn = f.vx * w.nx + f.vy * w.ny;
              if (vn > 0) {
                f.vx -= 2 * vn * w.nx; f.vy -= 2 * vn * w.ny;
                this.hit[i] = 0.25;
              }
            });
        },
        ray(x, y, dx, dy) {
          let best = 1e9;
          for (const f of this.F) {
            const dn = f.nx * dx + f.ny * dy;
            if (dn <= 1e-6) continue;
            const t = (f.d - (f.nx * (x - this.cx) + f.ny * (y - this.cy))) / dn;
            if (t > 0 && t < best) best = t;
          }
          best = Math.max(0, best - 4);
          return { x: x + dx * best, y: y + dy * best };
        },
        spawn(i, r) { return this.fix(this.cx + (i ? 100 : -100), this.cy, r); },
        tick(dt) { for (let i = 0; i < 12; i++) if (this.hit[i] > 0) this.hit[i] -= dt; },
        pick(x, y) {
          let best = -1, bt = -1e9;
          this.F.forEach((f, i) => {
            const t = f.nx * (x - this.cx) + f.ny * (y - this.cy) - f.d;
            if (t > -4 && t < f.t + 8 && t > bt) { bt = t; best = i; }
          });
          return best;
        },
        quad(g, i) {
          const N = this.N, A = this.V[(i + N - 1) % N], B = this.V[i], B2 = this.O[i], A2 = this.O[(i + N - 1) % N];
          g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(B.x, B.y); g.lineTo(B2.x, B2.y); g.lineTo(A2.x, A2.y); g.closePath();
        },
        render() {
          // The scene is drawn once into a cache (with a margin so screen-shake never shows edges).
          const m = SCENE.m, c = this.cache || (this.cache = document.createElement("canvas"));
          c.width = Math.round((S.CW + 2 * m) * S.QUAL); c.height = Math.round((S.CH + 2 * m) * S.QUAL);
          const g = c.getContext("2d");
          g.setTransform(S.QUAL, 0, 0, S.QUAL, m * S.QUAL, m * S.QUAL);
          if (this.cfg.style === "image") { SCENE.compose(g); return; }
          if (this.cfg.style === "flat") {
            SCENE.drawBg(g);
            const pl = (P) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); };
            pl(this.V); g.fillStyle = "#666666"; g.fill(); g.lineWidth = 9; g.lineJoin = "miter"; g.strokeStyle = "#000"; g.stroke();
            return;
          }
          const C = this.cfg, V = this.V, O = this.O, cx = this.cx, cy = this.cy;
          const poly = (P) => { g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); };
          let gr = g.createRadialGradient(cx, cy, 60, cx, cy, 460);
          gr.addColorStop(0, C.bg1); gr.addColorStop(1, C.bg2);
          g.fillStyle = gr; g.fillRect(-m, -m, S.CW + 2 * m, S.CH + 2 * m);
          // sand floor
          g.save(); poly(V); g.clip();
          gr = g.createRadialGradient(cx, cy, 10, cx, cy, C.R * 1.2);
          gr.addColorStop(0, sh(C.floor, 1.12)); gr.addColorStop(1, sh(C.floor, 0.78));
          g.fillStyle = gr; g.fillRect(-m, -m, S.CW + 2 * m, S.CH + 2 * m);
          let sd = 12345; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
          for (let i = 0; i < 1400; i++) {
            g.fillStyle = rnd() < 0.5 ? "rgba(255,240,200,.10)" : "rgba(90,60,20,.12)";
            g.fillRect(cx - 300 + rnd() * 600, cy - 300 + rnd() * 600, 1 + rnd() * 2.5, 1 + rnd() * 2);
          }
          g.strokeStyle = "rgba(90,60,25,.18)"; g.lineWidth = 2;
          for (let r = 70; r < C.R; r += 55) { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); }
          g.strokeStyle = "rgba(120,60,30,.25)"; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.stroke();
          if (C.deco.fx === "cracks") {
            g.strokeStyle = "rgba(25,35,25,.38)"; g.lineWidth = 1.5;
            for (let k = 0; k < 16; k++) { let x = cx + (rnd() - 0.5) * C.R * 1.6, y = cy + (rnd() - 0.5) * C.R * 1.6; g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 6; q++) { x += (rnd() - 0.5) * 70; y += (rnd() - 0.5) * 70; g.lineTo(x, y); } g.stroke(); }
            for (let k = 0; k < 40; k++) { const a = rnd() * 6.28, r = C.R - 10 - rnd() * 25; g.fillStyle = "rgba(70,120,50,.18)"; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 6 + rnd() * 10, 0, 7); g.fill(); }
          }
          g.lineJoin = "round"; g.strokeStyle = "rgba(0,0,0,.18)";
          for (const w of [44, 28, 14]) { poly(V); g.lineWidth = w; g.stroke(); }
          g.restore();
          if (C.deco.water) { g.lineJoin = "round"; poly(O); g.strokeStyle = "rgba(120,210,235,.55)"; g.lineWidth = 46; g.stroke(); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 10; g.stroke(); }
          // walls
          for (let i = 0; i < this.N; i++) {
            const f = C.faces[i], m = this.F[i];
            const A = V[(i + this.N - 1) % this.N], B = V[i], B2 = O[i], A2 = O[(i + this.N - 1) % this.N];
            const P = (u, v) => ({
              x: (A.x + (B.x - A.x) * u) * (1 - v) + (A2.x + (B2.x - A2.x) * u) * v,
              y: (A.y + (B.y - A.y) * u) * (1 - v) + (A2.y + (B2.y - A2.y) * u) * v });
            const ix = cx + m.nx * m.d, iy = cy + m.ny * m.d;
            gr = g.createLinearGradient(ix, iy, ix + m.nx * m.t, iy + m.ny * m.t);
            gr.addColorStop(0, sh(f.color, 0.78 * f.bright)); gr.addColorStop(0.45, sh(f.color, f.bright)); gr.addColorStop(1, sh(f.color, 0.62 * f.bright));
            this.quad(g, i); g.fillStyle = gr; g.fill();
            if (f.mat !== "smooth") {
              const br = f.mat === "bricks", rows = Math.max(1, Math.round(f.thick / (br ? 9 : 15)));
              const cols = Math.max(2, Math.round(Math.hypot(B.x - A.x, B.y - A.y) / (br ? 26 : 44)));
              g.strokeStyle = "rgba(0,0,0,.38)"; g.lineWidth = 1.2; g.beginPath();
              for (let r = 0; r < rows; r++) {
                const v0 = r / rows, v1 = (r + 1) / rows;
                if (r) { const p = P(0, v0), q = P(1, v0); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); }
                for (let k = 0; k < cols; k++) {
                  const u = (k + (r % 2 ? 0.5 : 0)) / cols;
                  if (u <= 0 || u >= 1) continue;
                  const p = P(u, v0), q = P(u, v1); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y);
                }
              }
              g.stroke();
            }
            g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 2; g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(B.x, B.y); g.stroke();
            if (f.glow > 0) {
              g.save(); g.shadowColor = f.glowC; g.shadowBlur = f.glow; g.strokeStyle = f.glowC; g.lineWidth = 3;
              g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(B.x, B.y); g.stroke(); g.restore();
            }
            this.quad(g, i); g.strokeStyle = "rgba(0,0,0,.55)"; g.lineWidth = 1.5; g.stroke();
            if (C.deco.banners) {
              const q = [P(0.44, 0.05), P(0.56, 0.05), P(0.56, 0.85), P(0.5, 1), P(0.44, 0.85)];
              g.beginPath(); q.forEach((p, k) => (k ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath();
              g.fillStyle = "#8e1c1c"; g.fill(); g.strokeStyle = "#d9a441"; g.lineWidth = 1.2; g.stroke();
            }
          }
          // corner pillars
          for (let i = 0; i < this.N; i++) {
            const a = V[i], b = O[i], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = Math.hypot(b.x - a.x, b.y - a.y) / 2 + 4;
            const col = C.faces[i].color;
            gr = g.createRadialGradient(mx - r * 0.3, my - r * 0.3, 1, mx, my, r);
            gr.addColorStop(0, sh(col, 1.35)); gr.addColorStop(1, sh(col, 0.6));
            g.beginPath(); g.arc(mx, my, r, 0, 7); g.fillStyle = gr; g.fill();
            g.strokeStyle = "rgba(0,0,0,.6)"; g.lineWidth = 1.5; g.stroke();
          }
          gr = g.createRadialGradient(cx, cy, 160, cx, cy, 440);
          gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0," + C.vig + ")");
          g.fillStyle = gr; g.fillRect(-m, -m, S.CW + 2 * m, S.CH + 2 * m);
        },
        draw(x) {
          if (this.dirty || !this.cache) { this.render(); this.dirty = false; }
          const m = SCENE.m;
          x.drawImage(this.cache, -m, -m, S.CW + 2 * m, S.CH + 2 * m);
          for (let i = 0; i < this.N; i++)
            if (this.hit[i] > 0 && this.cfg.style === "flat") {
              const A = this.V[(i + this.N - 1) % this.N], B = this.V[i];
              x.save(); x.lineWidth = 9; x.lineCap = "square"; x.strokeStyle = "rgba(255,255,255," + Math.min(0.7, this.hit[i] * 2.8) + ")";
              x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.stroke(); x.restore();
            } else if (this.hit[i] > 0) { this.quad(x, i); x.fillStyle = "rgba(255,235,190," + Math.min(0.6, this.hit[i] * 2.4) + ")"; x.fill(); }
          if (this.cfg.deco.torch) {
            const t = performance.now() / 1000;
            for (let i = 0; i < this.N; i++) {
              const a = this.V[i], b = this.O[i], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 4, fl = 1 + Math.sin(t * 9 + i * 2.1) * 0.15 + Math.sin(t * 17 + i) * 0.08, r = 34 * fl;
              const g2 = x.createRadialGradient(mx, my, 1, mx, my, r);
              g2.addColorStop(0, "rgba(255,220,120,.95)"); g2.addColorStop(0.3, "rgba(255,140,30,.6)"); g2.addColorStop(1, "rgba(255,80,0,0)");
              x.fillStyle = g2; x.beginPath(); x.arc(mx, my, r, 0, 7); x.fill();
            }
          }
          if (this.showSel && this.showPhys) {
            x.save(); x.setLineDash([10, 7]); x.lineWidth = 2.5; x.strokeStyle = "rgba(0,255,230,.95)"; x.lineJoin = "round";
            x.beginPath(); this.V.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.closePath(); x.stroke();
            x.setLineDash([]); x.beginPath(); x.moveTo(this.cx - 12, this.cy); x.lineTo(this.cx + 12, this.cy); x.moveTo(this.cx, this.cy - 12); x.lineTo(this.cx, this.cy + 12); x.stroke(); x.restore();
          }
          if (this.showSel) {
            x.font = "bold 14px sans-serif"; x.textAlign = "center";
            for (let i = 0; i < this.N; i++) {
              const A = this.V[(i + this.N - 1) % this.N], B = this.O[i];
              if (i === this.sel) { this.quad(x, i); x.strokeStyle = "#f2b134"; x.lineWidth = 4; x.stroke(); }
              x.fillStyle = i === this.sel ? "#f2b134" : "#fff";
              x.fillText(i + 1, (A.x + B.x) / 2, (A.y + B.y) / 2 + 5);
            }
          }
        },
      };
}
