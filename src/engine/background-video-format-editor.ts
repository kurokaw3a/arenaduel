import { SCENE, BG0 } from "./scene";
import { cv, ARENA, $ } from "./config";
import { GEO } from "./arena-geometry";
import { build } from "./game";
import { fileToPng } from "./images";
import { gmsg, geoUIInit } from "./arena-editor";
import { loadSounds, showTab } from "./saved-sounds";
import { loop } from "./drawing";
import { S } from "./state";


      // ---------- Background + video format editor ----------
      export async function prepArena(url) {
        // Removes a green-screen background (if the corners are green) and crops to the visible part.
        const im = await SCENE.load(url);
        if (!im) return url;
        const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight;
        const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0);
        let d; try { d = g.getImageData(0, 0, c.width, c.height); } catch (e) { return url; }
        const p = d.data, w = c.width, h = c.height;
        const at = (x, y) => { const i = (y * w + x) * 4; return [p[i], p[i + 1], p[i + 2], p[i + 3]]; };
        const green = (q) => q[3] > 200 && q[1] - Math.max(q[0], q[2]) > 100;
        if ([at(1, 1), at(w - 2, 1), at(1, h - 2), at(w - 2, h - 2)].filter(green).length >= 3) {
          for (let i = 0; i < p.length; i += 4) {
            const gr = p[i + 1] - Math.max(p[i], p[i + 2]);
            if (gr > 35) { let t = Math.min(1, (gr - 35) / 85); t = t * t * (3 - 2 * t); p[i + 3] = Math.round(p[i + 3] * (1 - t)); p[i + 1] = Math.min(p[i + 1], Math.max(p[i], p[i + 2]) + 8); }
          }
          g.putImageData(d, 0, 0);
        }
        let x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        if (x1 < 0) return url;
        const o = document.createElement("canvas"); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
        o.getContext("2d").drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
        return o.toDataURL("image/png");
      }

      export function relayout() {
        cv.width = Math.round(S.CW * S.QUAL); cv.height = Math.round(S.CH * S.QUAL);
        document.documentElement.style.setProperty("--ar", String(S.CW / S.CH));
        ARENA.w = S.CW; ARENA.h = S.CH; S.fx = S.CW / 2; S.fy = S.CH / 2;
        GEO.set(GEO.cfg); GEO.dirty = true;
        SCENE.save(); build();
      }

      export function bgUI() {
        document.querySelectorAll<any>("[data-bg]").forEach((el) => (el.value = SCENE.bg[el.dataset.bg]));
        $("#sFmt").value = S.CH > S.CW ? "v" : "sq";
        $("#sQ").value = String(S.QUAL);
      }

      export function bgInit() {
        $("#bgPane").addEventListener("input", (e) => {
          const k = e.target.dataset.bg;
          if (!k) return;
          SCENE.bg[k] = e.target.type === "range" ? parseFloat(e.target.value) : e.target.value;
          GEO.dirty = true; SCENE.save();
        });
        $("#sFmt").onchange = (e) => { S.CH = e.target.value === "v" ? 1280 : 720; relayout(); };
        $("#sQ").onchange = (e) => { S.QUAL = parseFloat(e.target.value); relayout(); };
        $("#bgFile").onchange = async (e) => {
          const f = e.target.files[0]; e.target.value = "";
          if (!f) return;
          const url = await fileToPng(f, 1920, "image/jpeg");
          $("#bgMsg").textContent = url ? "" : "Could not read " + f.name + " as an image. Try JPG, PNG or WebP.";
          if (url) { await SCENE.setBg(url); bgUI(); }
        };
        $("#bgDef").onclick = async () => { SCENE.bg = { ...BG0 }; await SCENE.setBg(null); bgUI(); };
        $("#bgNone").onclick = async () => { SCENE.bgOn = false; await SCENE.refreshImgs(); SCENE.save(); };
        $("#arFile").onchange = async (e) => {
          const f = e.target.files[0]; e.target.value = "";
          if (!f) return;
          let url = await fileToPng(f, 1400);
          if (!url) { gmsg("Could not read " + f.name + " as an image. Try PNG, JPG or WebP."); return; }
          if ($("#arKey").checked) url = await prepArena(url);
          await SCENE.setArena(url);
          gmsg("Picture loaded. Line it up with the dashed outline: Size / Rotation / Image X / Image Y, or press Auto-fit walls.");
        };
        $("#showPhys").onchange = (e) => { GEO.showPhys = e.target.checked; };
        bgUI();
        SCENE.boot();
      }

export function init() {

      loadSounds();

      geoUIInit();

      bgInit();

      showTab("fighter");

      requestAnimationFrame(loop);
}
