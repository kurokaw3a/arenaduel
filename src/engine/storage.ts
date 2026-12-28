import { $, BASE, START_ROSTER } from "./config";
import { idbDo } from "./saved-sounds";
import { renderAll } from "./roster-ui";
import { ABIL } from "./abilities";
import { S } from "./state";
export let imgMsg: any;
export let imgIds: any;

      export function save() {
        clearTimeout(S.saveT); S.saveT = setTimeout(doSave, 150);
        try { // instant write so a quick reload never loses edits
          let ok = true;
          const r = (u) => { if (!u || u[0] === "@") return u; const id = imgIds.get(u); if (!id) { ok = false; return u; } return "@" + id; };
          const lite = S.roster.map((d) => { const m = { ...d }; m.img = r(d.img); if (d.wimgs) { m.wimgs = {}; for (const k in d.wimgs) m.wimgs[k] = r(d.wimgs[k]); } if (d.simg) { m.simg = {}; for (const k in d.simg) m.simg[k] = r(d.simg[k]); } return m; });
          if (ok) localStorage.setItem("arena-roster", JSON.stringify(lite));
        } catch (e) {}
      }
export let imgHash: any;

      export async function imgRef(u) {
        if (!u || u[0] === "@") return u;
        let id = imgIds.get(u);
        if (!id) {
          id = imgHash(u);
          const ok = await idbDo("readwrite", (st) => st.put(u, "img:" + id));
          if (ok === null) return u; // IndexedDB unavailable: keep inline
          imgIds.set(u, id);
        }
        return "@" + id;
      }

      export async function doSave() {
        const lite = [];
        for (const d of S.roster) {
          const m = { ...d };
          m.img = await imgRef(d.img);
          if (d.wimgs) { m.wimgs = {}; for (const k in d.wimgs) m.wimgs[k] = await imgRef(d.wimgs[k]); }
          if (d.simg) { m.simg = {}; for (const k in d.simg) m.simg[k] = await imgRef(d.simg[k]); }
          lite.push(m);
        }
        try { localStorage.setItem("arena-roster", JSON.stringify(lite)); }
        catch (e) { console.warn("Could not save roster", e); imgMsg("Browser storage is full or blocked: changes will be lost on reload."); }
      }

      export async function resolveImgs() {
        const get = async (u) => {
          if (!u || u[0] !== "@") return u;
          const v = await idbDo("readonly", (st) => st.get("img:" + u.slice(1)));
          if (v) imgIds.set(v, u.slice(1));
          return v || null;
        };
        for (const d of S.roster) {
          d.img = await get(d.img);
          if (d.wimgs) for (const k in d.wimgs) d.wimgs[k] = await get(d.wimgs[k]);
          if (d.simg) for (const k in d.simg) d.simg[k] = await get(d.simg[k]);
        }
        renderAll();
      }

            export function load() {
        try {
          const r = JSON.parse(localStorage.getItem("arena-roster") || "null");
          if (Array.isArray(r) && r.length >= 2)
            return r.map((d) => {
              const m = { ...BASE, ...d };
              if (!ABIL[m.ab1]) m.ab1 = "";
              if (!ABIL[m.ab2]) m.ab2 = "";
              if (m.wimg && m.weapon && !(m.wimgs && m.wimgs[m.weapon]))
                m.wimgs = { ...(m.wimgs || {}), [m.weapon]: m.wimg };
              if (
                m.weapon &&
                (m.wScale !== 1 || m.wRot || m.wDist) &&
                !(m.wsets && m.wsets[m.weapon])
              )
                m.wsets = {
                  ...(m.wsets || {}),
                  [m.weapon]: { scale: m.wScale, rot: m.wRot, dist: m.wDist },
                };
              m.wScale = 1;
              m.wRot = 0;
              m.wDist = 0;
              m.wimg = null;
              return m;
            });
        } catch (e) {}
        return START_ROSTER.map((d) => ({ ...BASE, ...JSON.parse(JSON.stringify(d)) }));
      }

export function init() {
  imgMsg = (t) => { const e = $("#imgMsg"); if (e) e.textContent = t; };
  imgIds = new Map();
  S.saveT = null;
  imgHash = (u) => { let h = 5381; for (let i = 0; i < u.length; i++) h = ((h << 5) + h + u.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + u.length.toString(36); };
}
