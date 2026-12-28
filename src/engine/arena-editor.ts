import { $ } from "./config";
import { FACE0, GEO } from "./arena-geometry";
import { geoSan, spOf, drawSpr, vc, SLOTS, SP0, vcv, SPIN0, DEFCOL, COLLBL, SCENE } from "./scene";
import { ABIL, ATYPE } from "./abilities";
import { WPAR, wp, updHint, renderAbilityCards } from "./per-fighter-ability-settings";
import { WINFO } from "./weapons";
import { save } from "./storage";
import { fileToPng } from "./images";
import { renderRoster } from "./roster-ui";
import { build } from "./game";
import { S } from "./state";
export let gmsg: any;
export let PRESETS: any;

      export function geoPreset(c, k) {
        const { face, ...rest } = PRESETS[k];
        Object.assign(c, rest);
        c.faces = c.faces.map(() => ({ ...face }));
      }

      export function geoRefit() {
        S.fighters.forEach((f) => { const q = GEO.fix(f.x, f.y, f.rad); f.x = q.x; f.y = q.y; });
        S.bullets = S.bullets.filter((b) => GEO.inside(b.x, b.y, 0));
      }

      export function geoSave() { try { localStorage.setItem("arena-geo5", JSON.stringify(GEO.cfg)); } catch (e) {} }

      export function geoApply(fn) {
        const old = JSON.stringify(GEO.cfg), c = JSON.parse(old);
        fn(c);
        if (!GEO.set(geoSan(c))) { gmsg("That shape would break the arena, so the change was rejected."); geoUI(); return; }
        if (S.gArm) { S.gUndo.push(old); if (S.gUndo.length > 40) S.gUndo.shift(); S.gArm = false; }
        gmsg(""); geoSave(); geoRefit(); geoUI();
      }

      export function geoUI() {
        const C = GEO.cfg;
        if (GEO.sel >= C.n) GEO.sel = 0;
        const f = C.faces[GEO.sel];
        document.documentElement.dataset.astyle = C.style;
        document.querySelectorAll<any>("[data-g]").forEach((el) => (el.value = C[el.dataset.g]));
        document.querySelectorAll<any>("[data-gi]").forEach((el) => (el.value = C.img[el.dataset.gi]));
        document.querySelectorAll<any>("[data-f]").forEach((el) => (el.value = f[el.dataset.f]));
        const fp = $("#fpick");
        if (fp.children.length !== C.n) fp.innerHTML = Array.from({ length: C.n }, (_, i) => `<button type="button" data-fi="${i}">${i + 1}</button>`).join("");
        $("#fNum").textContent = GEO.sel + 1;
        $("#showPhys").checked = GEO.showPhys;
        document.querySelectorAll<any>("[data-fi]").forEach((b) => b.classList.toggle("on", +b.dataset.fi === GEO.sel));
      }

export function renderAbCat() {
        const q = ($("#abQ").value || "").toLowerCase(), t = $("#abT").value, d = S.roster[S.sel];
        $("#abCat").innerHTML = Object.entries(ABIL).filter(([k, a]) => (!t || a.type === t) && (!q || (a.name + " " + a.desc + " " + a.tags + " " + a.type).toLowerCase().includes(q))).map(([k, a]) =>
          `<div class="acard" style="border-left:4px solid ${a.color};padding:6px;margin:6px 0"><b style="color:${a.color}">${a.name}</b> <small>${ATYPE[a.type]} · cd ${a.cd}s</small><p class="hint">${a.desc}</p><div class="row"><button type="button" data-asl="1:${k}" class="${d.ab1 === k ? "on" : ""}">Slot 1</button><button type="button" data-asl="2:${k}" class="${d.ab2 === k ? "on" : ""}">Slot 2</button></div></div>`).join("") || '<p class="hint">Nothing found.</p>';
      }

      export function renderWPar() {
        const d = S.roster[S.sel], defs = WPAR[d.weapon], el = $("#wPar");
        el.innerHTML = defs ? "<h2 style='grid-column:1/-1'>" + WINFO[d.weapon].name + " settings</h2>" + Object.entries(defs).map(([k, q]) => `<label>${q.label}<input type="range" data-wpk="${k}" min="${q.min}" max="${q.max}" step="${q.step}" value="${wp(d, k)}" /><output>${wp(d, k)}</output></label>`).join("") : "";
      }
export let lkVis: any;

      export function lkPrev() {
        const c = $("#lkPrev"), g = c.getContext("2d"), d = S.roster[S.sel], slot = $("#lkSlot").value;
        for (let y = 0; y < 190; y += 10) for (let x = 0; x < 160; x += 10) { g.fillStyle = (x + y) / 10 % 2 ? "#2c2c2c" : "#383838"; g.fillRect(x, y, 10, 10); }
        const u = d.simg && d.simg[slot], sp = spOf(d, slot);
        if (sp) { drawSpr(g, sp, 80, 80, 100, 1, 0); g.strokeStyle = "#f2b134"; g.beginPath(); g.moveTo(75, 80); g.lineTo(85, 80); g.moveTo(80, 75); g.lineTo(80, 85); g.stroke(); S.lkTry = 0; }
        else { g.fillStyle = "#999"; g.font = "12px sans-serif"; g.textAlign = "center"; g.fillText(u ? "loading…" : "default look (no image)", 80, 84); if (u && S.lkTry++ < 30) setTimeout(lkPrev, 100); }
        const v = d.vis || {}; g.globalAlpha = v.ca != null ? v.ca : 1; g.strokeStyle = vc(d, "cable"); g.lineWidth = v.cw != null ? v.cw : 2; g.beginPath(); g.moveTo(20, 175); g.lineTo(140, 165); g.stroke(); g.globalAlpha = 1;
      }

      export function renderLook() {
        const d = S.roster[S.sel], v = lkVis(), sl = $("#lkSlot");
        $("#lkName").textContent = d.name;
        const cur = sl.value;
        sl.innerHTML = Object.entries(SLOTS).map(([k, n]) => `<option value="${k}">${d.simg && d.simg[k] ? "● " : ""}${n}</option>`).join("");
        sl.value = cur || "titan";
        const p = { ...SP0, ...(v.sp && v.sp[sl.value]) };
        document.querySelectorAll<any>("[data-sp]").forEach((el) => (el.value = p[el.dataset.sp]));
        document.querySelectorAll<any>("[data-vv]").forEach((el) => (el.value = vcv(d, el.dataset.vv, el.dataset.vv === "cw" ? 2 : 1)));
        const sp = { ...SPIN0, ...v.spin };
        document.querySelectorAll<any>("[data-sv]").forEach((el) => { const k = el.dataset.sv; if (el.type === "checkbox") el.checked = !!sp[k]; else el.value = sp[k]; });
        $("#lkCols").innerHTML = Object.keys(DEFCOL).map((k) => `<label>${COLLBL[k]}<div style="display:flex;gap:6px"><input type="color" data-vc="${k}" value="${vc(d, k)}" /><input type="text" data-vh="${k}" maxlength="7" value="${vc(d, k)}" /></div></label>`).join("");
        lkPrev();
      }

      export function geoUIInit() {
        const lp = $("#lookPane");
        lp.addEventListener("input", (e) => {
          const t = e.target, d = S.roster[S.sel], v = lkVis();
          if (t.dataset.sp) { v.sp = v.sp || {}; const sl = $("#lkSlot").value; v.sp[sl] = { ...SP0, ...v.sp[sl], [t.dataset.sp]: parseFloat(t.value) }; }
          else if (t.dataset.vv) v[t.dataset.vv] = parseFloat(t.value);
          else if (t.dataset.sv) { v.spin = { ...SPIN0, ...v.spin, [t.dataset.sv]: t.type === "checkbox" ? t.checked : t.tagName === "SELECT" && t.dataset.sv !== "mode" ? parseFloat(t.value) : t.type === "range" ? parseFloat(t.value) : t.value }; }
          else if (t.dataset.vc || t.dataset.vh) {
            const k = t.dataset.vc || t.dataset.vh;
            if (!/^#[0-9a-f]{6}$/i.test(t.value)) return;
            v.col = { ...v.col, [k]: t.value.toLowerCase() };
            lp.querySelector(`[data-vc="${k}"]`).value = v.col[k]; lp.querySelector(`[data-vh="${k}"]`).value = v.col[k];
          } else return;
          save(); lkPrev();
        });
        $("#lkSlot").addEventListener("change", renderLook);
        $("#lkFile").onchange = async (e) => {
          const f = e.target.files[0]; e.target.value = ""; if (!f) return;
          const img = await fileToPng(f, 512);
          if (!img) { $("#lkMsg").textContent = "Could not read " + f.name + " as an image (" + (f.type || "unknown type") + "). Try PNG, JPG or WebP."; return; }
          $("#lkMsg").textContent = ""; const d = S.roster[S.sel]; d.simg = { ...d.simg, [$("#lkSlot").value]: img }; save(); renderLook();
        };
        $("#lkRm").onclick = () => { const d = S.roster[S.sel]; if (d.simg) { delete d.simg[$("#lkSlot").value]; save(); renderLook(); } };
        $("#lkRs").onclick = () => { const v = lkVis(); if (v.sp) { delete v.sp[$("#lkSlot").value]; save(); renderLook(); } };
        $("#lkCol").onclick = () => { delete lkVis().col; save(); renderLook(); };
        $("#lkAll").onclick = () => { const d = S.roster[S.sel]; delete d.vis; delete d.simg; save(); renderLook(); };
        $("#abQ").oninput = $("#abT").onchange = renderAbCat;
        $("#abCat").addEventListener("click", (e) => {
          const b = e.target.closest("[data-asl]"); if (!b) return;
          const [n, k] = b.dataset.asl.split(":"), d = S.roster[S.sel], o = n === "1" ? "ab2" : "ab1", me = "ab" + n;
          d[me] = d[me] === k ? "" : k; if (d[o] === d[me]) d[o] = "";
          document.querySelector<any>('[data-k="ab1"]').value = d.ab1; document.querySelector<any>('[data-k="ab2"]').value = d.ab2;
          save(); updHint(); renderAbilityCards(); renderAbCat(); renderRoster(); if (S.state === "ready") build();
        });
        $("#abCards").addEventListener("change", (e) => {
          const id = e.target.dataset.aon; if (!id) return;
          const d = S.roster[S.sel]; d.abOff = { ...d.abOff, [id]: !e.target.checked }; save(); if (S.state === "ready") build();
        });
        $("#wPar").addEventListener("input", (e) => {
          const k = e.target.dataset.wpk; if (!k) return;
          const d = S.roster[S.sel], v = parseFloat(e.target.value);
          d.wpar = { ...d.wpar, [d.weapon]: { ...(d.wpar && d.wpar[d.weapon]), [k]: v } };
          e.target.nextElementSibling.textContent = v; save();
        });
        $("#pause").onclick = () => { S.paused = !S.paused; $("#pause").textContent = S.paused ? "Resume" : "Pause"; };
        addEventListener("keydown", (e) => { if (e.code === "KeyP" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) $("#pause").click(); });
        try { S.FXQ = parseFloat(localStorage.getItem("arena-fxq")) || 1; } catch (e) {}
        $("#fxq").value = String(S.FXQ);
        $("#fxq").onchange = (e) => { S.FXQ = parseFloat(e.target.value); try { localStorage.setItem("arena-fxq", String(S.FXQ)); } catch (x) {} };
        $("#fpick").onclick = (e) => { const b = e.target.closest("[data-fi]"); if (b) { GEO.sel = +b.dataset.fi; geoUI(); } };
        const pane = $("#arenaPane");
        pane.addEventListener("input", (e) => {
          const g = e.target.dataset.g, f = e.target.dataset.f, gi = e.target.dataset.gi;
          if (!g && !f && !gi) return;
          const v = e.target.type === "range" ? parseFloat(e.target.value) : e.target.value;
          geoApply((c) => { if (g) c[g] = v; else if (gi) c.img[gi] = v; else c.faces[GEO.sel][f] = v; });
        });
        pane.addEventListener("change", () => (S.gArm = true));
        pane.addEventListener("click", (e) => {
          const a = e.target.dataset.ga;
          if (!a) return;
          const s = GEO.sel;
          S.gArm = true;
          if (a === "reset") geoApply((c) => (c.faces[s] = { ...FACE0 }));
          else if (a === "copy") { S.gClip = { ...GEO.cfg.faces[s] }; gmsg("Face style copied."); }
          else if (a === "paste") { if (S.gClip) geoApply((c) => (c.faces[s] = { ...S.gClip, off: c.faces[s].off })); }
          else if (a === "all") { const src = { ...GEO.cfg.faces[s] }; geoApply((c) => (c.faces = c.faces.map((f) => ({ ...src, off: f.off })))); }
          else if (a.startsWith("shape:")) geoApply((c) => { const N = +a.slice(6), st = 360 / N; c.n = N; c.rot = ((90 % st) + st) % st; c.faces.forEach((f) => (f.off = 0)); });
          else if (a === "arReset") { SCENE.setArena(null); geoApply((c) => Object.assign(c, GEO.def())); }
          else if (a === "fit") {
            const im = SCENE.arImg;
            if (im) geoApply((c) => { const k = ((c.img.s / 100) * S.CW) / im.naturalWidth; c.R = Math.round(Math.min(im.naturalWidth, im.naturalHeight) * k * 0.43); c.faces.forEach((f) => (f.off = 0)); });
            gmsg("Walls fitted to the picture. Fine-tune with Wall distance, Size, or move single walls in / out.");
          }
          else if (PRESETS[a]) geoApply((c) => geoPreset(c, a));
          else if (a === "undo" && S.gUndo.length) {
            if (GEO.set(geoSan(JSON.parse(S.gUndo.pop())))) { geoSave(); geoRefit(); geoUI(); gmsg(""); }
          }
          S.gArm = true;
        });
        $("#toggle").onclick = () => {
          const p = $("#panel");
          p.hidden = !p.hidden;
          document.querySelector(".app").classList.toggle("open", !p.hidden);
          $("#toggle").classList.toggle("on", !p.hidden);
          GEO.showSel = S.curTab === "arena" && !p.hidden;
          if (!p.hidden) setTimeout(() => p.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
          else window.scrollTo({ top: 0, behavior: "smooth" });
        };
        geoUI();
      }

export function init() {
  S.gUndo = [];
  S.gArm = true;
  S.gClip = null;
  gmsg = (t) => ($("#geoMsg").textContent = t);
  PRESETS = {
        p_fire: { style: "proc", n: 8, R: 250, rot: 22.5, floor: "#8a6a45", bg1: "#3b1d10", bg2: "#0a0605", vig: 0.6, deco: { fx: "sand", torch: true, banners: true, water: false },
          face: { color: "#4a4440", thick: 36, off: 0, bright: 0.9, glow: 6, glowC: "#ff8a2a", mat: "blocks" } },
        p_water: { style: "proc", n: 8, R: 250, rot: 22.5, floor: "#7d8a70", bg1: "#1f7f9c", bg2: "#0a3550", vig: 0.35, deco: { fx: "cracks", torch: false, banners: false, water: true },
          face: { color: "#8b8f78", thick: 30, off: 0, bright: 1, glow: 8, glowC: "#bfefff", mat: "blocks" } },
        p_sand: { style: "proc", n: 8, R: 250, rot: 22.5, floor: "#d6b57a", bg1: "#3a2a1c", bg2: "#0d0907", vig: 0.45, deco: { fx: "sand", torch: false, banners: false, water: false }, face: { ...FACE0 } },
      };
  lkVis = () => { const d = S.roster[S.sel]; return (d.vis = d.vis || {}); };
  S.lkTry = 0;
}
