import { audio } from "./audio";
import { build } from "./game";
import { cv, $ } from "./config";
import { GEO } from "./arena-geometry";
import { geoUI } from "./arena-editor";
import { randomPair } from "./roster-helpers";
import { renderSlots } from "./roster-ui";
import { S } from "./state";


      // ---------- Controls ----------
      export function startOrRestart() {
        audio().resume();
        if (S.state === "ready") S.state = "fight";
        else if (S.state === "over") {
          build();
          S.state = "fight";
        }
      }

export function init() {

      cv.addEventListener("click", (e) => {
        if (GEO.showSel) {
          const r = cv.getBoundingClientRect(),
            i = GEO.pick(((e.clientX - r.left) * S.CW) / r.width, ((e.clientY - r.top) * S.CH) / r.height);
          if (i >= 0) { GEO.sel = i; geoUI(); }
          return;
        }
        startOrRestart();
      });

      document.addEventListener("keydown", (e) => {
        if (/INPUT|SELECT|TEXTAREA|BUTTON/.test((e.target as any).tagName)) return;
        if (e.code === "Space") {
          e.preventDefault();
          startOrRestart();
        }
        if (e.code === "KeyR") build();
        if (e.code === "KeyE") $("#toggle").click();
        if (e.code === "KeyF") {
          const d = document, de = d.documentElement;
          if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
          else (de.requestFullscreen || de.webkitRequestFullscreen || (() => {})).call(de);
        }
      });

      $("#start").onclick = startOrRestart;

      $("#restart").onclick = () => build();

      $("#rand").onclick = () => {
        randomPair();
        build();
      };

      $("#mode").onchange = (e) => {
        S.mode = e.target.value;
        if (S.mode === "auto" && S.state === "ready") {
          randomPair();
          build();
          startOrRestart();
        }
      };

      $("#slotA").onchange = (e) => {
        S.slot[0] = +e.target.value;
        build();
        renderSlots();
      };

      $("#slotB").onchange = (e) => {
        S.slot[1] = +e.target.value;
        build();
        renderSlots();
      };
}
