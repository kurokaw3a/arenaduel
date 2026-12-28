import { customSfx, abSound } from "./weapons";
import { ABIL } from "./abilities";
import { $ } from "./config";
import { audio, sfx } from "./audio";
import { GEO } from "./arena-geometry";
import { renderLook } from "./arena-editor";
import { S } from "./state";

      export function idbOpen() {
        return new Promise((res) => {
          try {
            const r = indexedDB.open("arena-sounds", 1);
            r.onupgradeneeded = () => r.result.createObjectStore("sfx");
            r.onsuccess = () => res(r.result);
            r.onerror = () => res(null);
            r.onblocked = () => res(null);
            setTimeout(() => res(null), 2000);
          } catch (e) {
            res(null);
          }
        });
      }

      export async function idbDo(mode, fn) {
        if (!S.idb) S.idb = await idbOpen();
        if (!S.idb) return null;
        return new Promise((res) => {
          setTimeout(() => res(null), 3000);
          try {
            const tx = S.idb.transaction("sfx", mode),
              rq = fn(tx.objectStore("sfx"));
            tx.oncomplete = () => res(rq ? rq.result : null);
            tx.onerror = () => res(null);
          } catch (e) {
            res(null);
          }
        });
      }

      export function setCustom(id, buf) {
        if (id === "hit") S.customHit = buf;
        else if (buf) customSfx[id] = buf;
        else delete customSfx[id];
      }

      export function sndList() {
        return [
          ["hit", "Hit sound (all fights)"],
          ...Object.keys(ABIL).map((k) => [k, ABIL[k].name]),
          ["deathnote_hit", "Death Note: strike"],
          ["purple_hit", "Purple: impact"],
          ["w_odm", "ODM gear"],
          ["w_pistol", "Pistol shot"],
          ["w_knife", "Knife hit"],
          ["w_greatsword", "Greatsword hit"],
        ];
      }

      export function sndMsg(t) {
        const el = $("#sndMsg");
        if (el) el.textContent = t;
      }

      export async function saveSound(id, file) {
        const raw = await file.arrayBuffer();
        let buf;
        try {
          buf = await audio().decodeAudioData(raw.slice(0));
        } catch (e) {
          sndMsg("Could not read that audio file.");
          return;
        }
        setCustom(id, buf);
        const ok = await idbDo("readwrite", (st) => st.put(raw, id));
        sndMsg(
          ok === null
            ? "Sound loaded, but this browser could not save it for next time."
            : "Saved.",
        );
        renderSounds();
      }

      export async function clearSound(id) {
        setCustom(id, null);
        await idbDo("readwrite", (st) => st.delete(id));
        sndMsg("Back to the built-in sound.");
        renderSounds();
      }

      export async function loadSounds() {
        const keys = await idbDo("readonly", (st) => st.getAllKeys());
        // @ts-ignore — значение из динамического кэша
        for (const k of keys || []) {
          if (String(k).startsWith("img:")) continue;
          const raw = await idbDo("readonly", (st) => st.get(k));
          if (raw) {
            try {
        // @ts-ignore — значение из динамического кэша
              setCustom(k, await audio().decodeAudioData(raw.slice(0)));
            } catch (e) {}
          }
        }
        renderSounds();
      }

      export function previewSound(id) {
        audio().resume();
        if (id === "hit") sfx.hit(false);
        else abSound(id);
      }

      export function renderSounds() {
        const el = $("#sndList");
        if (!el) return;
        el.innerHTML = sndList()
          .map(([k, n]) => {
            const c = k === "hit" ? S.customHit : customSfx[k];
            return `<div class="srow"><span>${n}</span>${c ? "<em>custom</em>" : ""}<button type="button" data-play="${k}">Play</button><label class="btn">Upload<input type="file" accept="audio/*" data-up="${k}" hidden></label>${c ? `<button type="button" data-clr="${k}">Reset</button>` : ""}</div>`;
          })
          .join("");
      }

      export function showTab(t) {
        S.curTab = t;
        GEO.showSel = t === "arena" && !$("#panel").hidden;
        if (t === "look") renderLook();
        document
          .querySelectorAll<any>("[data-tab]")
          .forEach((b) => b.classList.toggle("on", b.dataset.tab === t));
        document
          .querySelectorAll<any>("[data-pane]")
          .forEach((p) => (p.hidden = p.dataset.pane !== t));
      }

export function init() {
  S.idb = null;
  S.curTab = "fighter";
}
