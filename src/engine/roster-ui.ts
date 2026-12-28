import { fixSlots, randomStats } from "./roster-helpers";
import { $, BASE, NAMES, START_ROSTER } from "./config";
import { renderAbCat, renderWPar, renderLook } from "./arena-editor";
import { renderWPick, wSet } from "./weapons";
import { updHint, renderAbilityCards, fillAbilitySelects } from "./per-fighter-ability-settings";
import { showTab, previewSound, clearSound, saveSound, renderSounds } from "./saved-sounds";
import { save, imgMsg, resolveImgs, load } from "./storage";
import { build } from "./game";
import { fileToPng, addFromFiles } from "./images";
import { S } from "./state";


      // ---------- Roster UI ----------
      export function renderSlots() {
        fixSlots();
        const opts = S.roster
          .map((d, i) => `<option value="${i}">${esc(d.name)}</option>`)
          .join("");
        $("#slotA").innerHTML = opts;
        $("#slotB").innerHTML = opts;
        $("#slotA").value = S.slot[0];
        $("#slotB").value = S.slot[1];
      }

      export function esc(s) {
        return String(s).replace(
          /[&<>"]/g,
          (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
        );
      }

      export function renderRoster() {
        $("#roster").innerHTML = S.roster
          .map(
            (d, i) =>
              `<div class="chip ${i === S.sel ? "on" : ""}" data-i="${i}">` +
              (d.img && d.img[0] !== "@" ? `<img src="${d.img}" alt="">`
                : `<i style="background:${esc(d.color)}"></i>`) +
              `<span>${esc(d.name)}</span><small>${d.wins || 0} wins</small></div>`,
          )
          .join("");
      }

      export function renderEditor() {
        const d = S.roster[S.sel];
        document.querySelectorAll<any>("[data-k]").forEach((el) => {
          const k = el.dataset.k,
            v = d[k];
          if (el.type === "checkbox") el.checked = !!v;
          else if (k === "crit" || k === "dodge")
            el.value = Math.round(v * 100);
          else el.value = v;
        });
        $("#del").disabled = S.roster.length <= 2;
        renderAbCat();
        renderWPar();
        if (S.curTab === "look") renderLook();
        renderWPick();
        updHint();
        renderAbilityCards();
      }

      export function renderAll() {
        S.sel = Math.min(S.sel, S.roster.length - 1);
        renderSlots();
        renderRoster();
        renderEditor();
      }
export let flipW: any;

export function init() {

      $("#roster").onclick = (e) => {
        const c = e.target.closest(".chip");
        if (!c) return;
        S.sel = +c.dataset.i;
        renderRoster();
        renderEditor();
        if (S.curTab === "match") showTab("fighter");
      };

      $("#editor").addEventListener("input", (e) => {
        const k = e.target.dataset.k;
        if (!k) return;
        const d = S.roster[S.sel];
        if (e.target.type === "checkbox") d[k] = e.target.checked;
        else if (
          k === "name" ||
          k === "color" ||
          k === "ab1" ||
          k === "ab2" ||
          k === "weapon"
        )
          d[k] = e.target.value;
        else {
          let n = parseFloat(e.target.value) || 0;
          if (k === "crit" || k === "dodge")
            n = Math.min(100, Math.max(0, n)) / 100;
          d[k] = n;
        }
        save();
        renderRoster();
        renderSlots();
        updHint();
        renderAbilityCards();
        renderAbCat();
        if (S.state === "ready") build();
      });

      $("#png").onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const img = await fileToPng(f);
        if (!img) { imgMsg("Could not read " + ((f && f.name) || "that file") + " as an image (" + ((f && f.type) || "unknown type") + ", " + Math.round(((f && f.size) || 0) / 1024) + " KB). Try PNG, JPG or WebP."); return; }
        S.roster[S.sel].img = img;
        e.target.value = "";
        save();
        renderRoster();
        if (S.state === "ready") build();
      };

      $("#clrImg").onclick = () => {
        S.roster[S.sel].img = null;
        save();
        renderRoster();
      };

      $("#wpng").onchange = async (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const img = await fileToPng(f);
        if (!img) { imgMsg("Could not read " + ((f && f.name) || "that file") + " as an image (" + ((f && f.type) || "unknown type") + ", " + Math.round(((f && f.size) || 0) / 1024) + " KB). Try PNG, JPG or WebP."); return; }
        {
          const d = S.roster[S.sel];
          if (!d.weapon) {
            $("#wDesc").textContent =
              "Pick a weapon first, then upload its image.";
            e.target.value = "";
            return;
          }
          d.wimgs = { ...(d.wimgs || {}), [d.weapon]: img };
          e.target.value = "";
          save();
          renderWPick();
        }
      };

      $("#clrW").onclick = () => {
        const d = S.roster[S.sel];
        if (d.wimgs) delete d.wimgs[d.weapon];
        save();
        renderWPick();
      };

      $("#wpick").onclick = (e) => {
        const b = e.target.closest(".wbtn");
        if (!b) return;
        S.roster[S.sel].weapon = b.dataset.w;
        save();
        renderWPick();
        renderWPar();
        if (S.state === "ready") build();
      };

      $("#wReset").onclick = () => {
        const d = S.roster[S.sel];
        if (d.wsets) delete d.wsets[d.weapon];
        save();
        renderWPick();
      };
  flipW = (key) => {
        const d = S.roster[S.sel];
        if (!d.weapon) return;
        d.wsets = { ...(d.wsets || {}) };
        d.wsets[d.weapon] = { ...wSet(d), [key]: !wSet(d)[key] };
        save();
        renderWPick();
      };

      $("#wFlipX").onclick = () => flipW("flipX");

      $("#wFlipY").onclick = () => flipW("flipY");

      $("#editor").addEventListener("input", (e) => {
        const k = e.target.dataset.ws;
        if (!k) return;
        const d = S.roster[S.sel];
        if (!d.weapon) return;
        d.wsets = { ...(d.wsets || {}) };
        d.wsets[d.weapon] = {
          ...wSet(d),
          [k]: parseFloat(e.target.value) || 0,
        };
        save();
      });

      $("#add").onclick = () => {
        S.roster.push(
          randomStats({
            ...BASE,
            name:
              NAMES[Math.floor(Math.random() * NAMES.length)] +
              " " +
              (S.roster.length + 1),
            color:
              "#" +
              Math.floor(Math.random() * 0xffffff)
                .toString(16)
                .padStart(6, "0"),
          }),
        );
        S.sel = S.roster.length - 1;
        save();
        renderAll();
        if (S.state === "ready") build();
      };

      $("#dup").onclick = () => {
        S.roster.push({
          ...S.roster[S.sel],
          wimgs: { ...(S.roster[S.sel].wimgs || {}) },
          wsets: { ...(S.roster[S.sel].wsets || {}) },
          asets: { ...(S.roster[S.sel].asets || {}) },
          name: S.roster[S.sel].name + " 2",
          wins: 0,
        });
        S.sel = S.roster.length - 1;
        save();
        renderAll();
      };

      $("#del").onclick = () => {
        if (S.roster.length > 2) {
          S.roster.splice(S.sel, 1);
          save();
          renderAll();
          build();
        }
      };

      $("#rnd").onclick = () => {
        randomStats(S.roster[S.sel]);
        save();
        renderAll();
        if (S.state === "ready") build();
      };

      $("#addPng").onclick = () => $("#multi").click();

      $("#multi").onchange = (e) => {
        addFromFiles(e.target.files);
        e.target.value = "";
      };

      $("#wipe").onclick = () => {
        S.roster = START_ROSTER.map((d) => ({ ...BASE, ...JSON.parse(JSON.stringify(d)) }));
        S.sel = 0;
        S.slot = [0, 1];
        save();
        renderAll();
        resolveImgs();
        build();
      };

      ["dragover", "dragenter"].forEach((t) =>
        document.addEventListener(t, (e) => {
          e.preventDefault();
          document.body.classList.add("drop");
        }),
      );

      ["dragleave", "drop"].forEach((t) =>
        document.addEventListener(t, (e) => {
          e.preventDefault();
          document.body.classList.remove("drop");
        }),
      );

      document.addEventListener("drop", (e) =>
        addFromFiles(e.dataTransfer.files),
      );


      fillAbilitySelects();

      S.roster = load();

      resolveImgs();

      renderAll();

      build();

      $("#abCards").addEventListener("input", (e) => {
        const id = e.target.dataset.aid,
          k = e.target.dataset.ak;
        if (!id) return;
        const v = k === "color" ? e.target.value : parseFloat(e.target.value);
        const d = S.roster[S.sel];
        d.asets = { ...(d.asets || {}) };
        d.asets[id] = { ...(d.asets[id] || {}), [k]: v };
        if (k === "color") {
          const card = e.target.closest(".acard");
          card.style.borderLeftColor = v;
          card.querySelector("b").style.color = v;
        } else {
          const out = e.target.parentElement.querySelector("output");
          if (out) out.textContent = v;
        }
        save();
      });

      $("#abCards").addEventListener("click", (e) => {
        const r = e.target.closest("[data-areset]");
        if (!r) return;
        const d = S.roster[S.sel];
        if (d.asets) {
          d.asets = { ...d.asets };
          delete d.asets[r.dataset.areset];
        }
        save();
        renderAbilityCards();
      });

      document
        .querySelectorAll<any>("[data-tab]")
        .forEach((b) => (b.onclick = () => showTab(b.dataset.tab)));

      $("#sndList").addEventListener("click", (e) => {
        const p = e.target.closest("[data-play]"),
          c = e.target.closest("[data-clr]");
        if (p) previewSound(p.dataset.play);
        if (c) clearSound(c.dataset.clr);
      });

      $("#sndList").addEventListener("change", (e) => {
        const id = e.target.dataset.up,
          f = e.target.files && e.target.files[0];
        if (id && f) saveSound(id, f);
      });

      renderSounds();
}
