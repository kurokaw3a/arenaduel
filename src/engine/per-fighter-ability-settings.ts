import { WEAP, WINFO, abSound, shoot } from "./weapons";
import { ABIL } from "./abilities";
import { $ } from "./config";
import { save } from "./storage";
import { renderRoster } from "./roster-ui";
import { sfx } from "./audio";
import { dmgPop, addText } from "./game";
import { puff, tickNote, hand, vc, READY, ACT, startOdm } from "./scene";
import { S } from "./state";
export let P: any;
export let CD: any;
export let APAR: any;
export let WPAR: any;
export let wp: any;

      export function ap(c, id, k) {
        const v = c.asets && c.asets[id] && c.asets[id][k];
        if (v != null) return v;
        return k === "color" ? ABIL[id].color : APAR[id][k].def;
      }
export let hex6: any;

      export function renderAbilityCards() {
        const el = $("#abCards");
        if (!el) return;
        const d = S.roster[S.sel];
        const ids = [...new Set([d.ab1, d.ab2])].filter((id) => ABIL[id]);
        el.innerHTML = ids
          .map((id) => {
            const col = ap(d, id, "color");
            const rows = Object.entries(APAR[id])
              .map(([k, p]) => {
                const v = ap(d, id, k);
                return `<label>${p.label}<div class="arow"><input type="range" data-aid="${id}" data-ak="${k}" min="${p.min}" max="${p.max}" step="${p.step}" value="${v}"><output>${v}</output></div></label>`;
              })
              .join("");
            return `<div class="acard" style="border-left-color:${col}"><div class="ahead"><b style="color:${col}">${ABIL[id].name}</b><input type="checkbox" data-aon="${id}" ${d.abOff && d.abOff[id] ? "" : "checked"} title="Enabled" /><input type="color" data-aid="${id}" data-ak="color" value="${hex6(col)}" title="Effect color"><button type="button" data-areset="${id}">Reset</button></div><div class="grid">${rows}</div></div>`;
          })
          .join("");
      }

      export function ko(a, b) {
        if (S.state === "over") return;
        S.state = "over";
        S.winner = a;
        a.cfg.wins = (a.cfg.wins || 0) + 1;
        save();
        renderRoster();
        sfx.ko();
        S.punch = 0.9;
        S.fx = b.x;
        S.fy = b.y;
        S.slowT = 1.3;
      }

      export function hurt(b, a, dmg, label, big, quiet?) {
        if (S.state !== "fight") return;
        dmg = Math.max(1, Math.round(dmg));
        b.hp = Math.max(0, b.hp - dmg);
        b.flash = 0.12;
        if (!quiet || Math.random() < 0.25) dmgPop(b, dmg, big, quiet);
        if (b.hp <= 0) ko(a || S.fighters[1 - b.i], b);
      }

      export function tickAbilities(dt) {
        S.fighters.forEach((f) => {
          const o = S.fighters[1 - f.i];
          f.swing -= dt; f.muzzle -= dt; f.slow -= dt; f.noAtk -= dt;
          if (f.titan > 0) { f.titan -= dt; if (f.titan <= 0) { addText(f, "NORMAL", "#ccc"); puff(f.x, f.y, "#ddd", 16, 200, 0.5, 8); } }
          if (f.note) tickNote(f, o, dt);
          if (f.ras) {
            if (f.stun > 0) f.ras = null;
            else {
              f.ras.t += dt;
              const h = hand(f, o); if (Math.random() < 0.6) puff(h.x, h.y, vc(f, "rasengan"), 1, 70, 0.3, 3);
              if (f.ras.t >= f.ras.charge) { f.ras = null; f.dash = { left: ap(f.cfg, "rasengan", "range"), sp: ap(f.cfg, "rasengan", "speed") }; S.shake = 6; }
            }
          }
          if (f.stun > 0 || S.state !== "fight") return;
          f.ab.forEach((id) => {
            f.cd[id] -= dt;
            if (f.cd[id] <= 0 && (!READY[id] || READY[id](f, o))) { f.cd[id] = ap(f.cfg, id, "cd"); abSound(id); ACT[id](f, o); }
          });
          if (f.cfg.weapon === "pistol") {
            f.gunT = (f.gunT ?? 1.5) - dt;
            if (f.gunT <= 0) { f.gunT = 2.2; shoot(f, o); }
          }
          if (f.cfg.weapon === "odm" && !(f.odmT > 0) && !f.dash) {
            f.odmCd -= dt;
            if (f.odmCd <= 0) f.odmCd = startOdm(f, o) ? wp(f.cfg, "cd") : 0.5;
          }
        });
      }

      export function fillAbilitySelects() {
        const o =
          '<option value="">none</option>' +
          Object.entries(ABIL)
            .map(
              ([k, a]) =>
                `<option value="${k}">${a.name}${a.cd ? "" : " (passive)"}</option>`,
            )
            .join("");
        document
          .querySelectorAll<any>("select[data-k^=ab]")
          .forEach((s) => (s.innerHTML = o));
      }

      export function updHint() {
        const d = S.roster[S.sel];
        $("#abHint").innerHTML = [d.ab1, d.ab2]
          .filter((k) => ABIL[k])
          .map(
            (k) =>
              `<b style="color:${ABIL[k].color}">${ABIL[k].name}</b>: ${ABIL[k].desc}${ABIL[k].cd ? (ABIL[k].cd > 999 ? " (once)" : " (every " + ap(d, k, "cd") + "s)") : ""}`,
          )
          .join("<br>");
      }

export function init() {
  P = (label, min, max, step, def) => ({
        label,
        min,
        max,
        step,
        def,
      });
  CD = (min, max, def) => P("Cooldown (s)", min, max, 0.5, def);
  APAR = {
        clones: { cd: CD(4, 40, 10), count: P("Clones", 1, 5, 1, 3), dur: P("Lifetime (s)", 2, 15, 0.5, 6), speed: P("Clone speed", 150, 600, 10, 380), power: P("Clone damage", 1, 25, 1, 5), hp: P("Clone HP", 5, 80, 1, 15) },
        rasengan: { cd: CD(2, 30, 7), power: P("Damage", 5, 80, 1, 22), range: P("Dash range", 150, 700, 10, 380), speed: P("Dash speed", 500, 1800, 50, 1100), knock: P("Knockback", 0, 300, 5, 140), charge: P("Charge (s)", 0.2, 2, 0.1, 0.6) },
        gojo: { cd: CD(8, 60, 18), dur: P("Duration (s)", 2, 12, 0.5, 5), radius: P("Radius", 100, 320, 5, 230), power: P("Slow %", 10, 95, 5, 60), dmg: P("Damage per second", 0, 15, 1, 3) },
        sukuna: { cd: CD(8, 60, 18), dur: P("Duration (s)", 1, 10, 0.5, 4), radius: P("Radius", 100, 320, 5, 230), rate: P("Hits per second", 2, 20, 1, 8), power: P("Damage per hit", 1, 10, 1, 2) },
        mahoraga: { cd: CD(10, 60, 22), hp: P("HP", 20, 300, 5, 80), power: P("Damage", 4, 40, 1, 14), speed: P("Speed", 150, 600, 10, 330), dur: P("Lifetime (s)", 4, 30, 1, 12) },
        titan: { cd: CD(8, 60, 20), size: P("Size ×", 1.2, 3, 0.1, 1.8), dur: P("Duration (s)", 3, 20, 0.5, 8), power: P("Bonus damage", 0, 30, 1, 8), speed: P("Speed %", -30, 80, 5, 20), knock: P("Knockback", 0, 200, 5, 70) },
        deathnote: { cd: CD(10, 90, 30), prep: P("Prep time (s)", 1, 8, 0.5, 3), range: P("Max range", 200, 900, 10, 600), power: P("Damage", 10, 150, 5, 60), kill: P("Instant kill below HP %", 0, 50, 5, 25) },
        purple: { cd: CD(8, 60, 22), form: P("Forming (s)", 0.6, 4, 0.1, 1.6), speed: P("Speed", 300, 1400, 20, 700), power: P("Damage", 20, 150, 5, 70), size: P("Size", 20, 90, 2, 40), range: P("Range", 300, 1500, 50, 1000), knock: P("Knockback", 0, 300, 10, 160) },
      };
  WPAR = { odm: { cd: P("Maneuver cooldown (s)", 1, 10, 0.5, 3.5), range: P("Cable range", 200, 800, 10, 520), pull: P("Pull force", 600, 4000, 50, 1800), maxv: P("Max speed", 500, 1800, 50, 1000), dur: P("Maneuver time (s)", 0.4, 3, 0.1, 1.2) } };
  wp = (c, k) => { const v = c.wpar && c.wpar[c.weapon] && c.wpar[c.weapon][k]; return v != null ? v : WPAR[c.weapon][k].def; };

      WEAP.odm = { cd: 0.3, dmg: 2 };

      WINFO.odm = { name: "ODM Gear", desc: "Fires two cables at the walls behind the enemy and swings through them at high speed. Slashing while swinging adds damage and knockback.",
        svg: '<svg viewBox="0 0 48 48"><rect x="8" y="22" width="14" height="10" fill="#5a5f6a"/><path d="M22 25 L44 23 L44 25 L22 29Z" fill="#c9d1dc"/><path d="M10 22 L30 8" stroke="#aaa" stroke-width="1.5"/></svg>' };
  hex6 = (c) =>
        /^#[0-9a-f]{3}$/i.test(c)
          ? "#" +
            c
              .slice(1)
              .split("")
              .map((x) => x + x)
              .join("")
          : c;
}
