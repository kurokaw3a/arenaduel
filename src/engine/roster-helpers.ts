import { ABIL } from "./abilities";
import { renderSlots } from "./roster-ui";
import { S } from "./state";


      // ---------- Roster helpers ----------
      export function randomStats(d) {
        const r = (a, b) => Math.round(a + Math.random() * (b - a));
        d.hp = r(80, 140);
        d.speed = r(380, 480);
        d.dmg = r(7, 12);
        d.radius = r(42, 58);
        d.rage = d.crit = d.dodge = d.stunEvery = 0;
        const a = ["rage", "crit", "dodge", "stun"][r(0, 3)];
        if (a === "rage") d.rage = r(8, 14);
        if (a === "crit") d.crit = r(15, 30) / 100;
        if (a === "dodge") d.dodge = r(15, 30) / 100;
        if (a === "stun") d.stunEvery = r(4, 7);
        const keys = Object.keys(ABIL).filter((k) => k !== "death");
        d.ab1 = keys[r(0, keys.length - 1)];
        d.ab2 = Math.random() < 0.6 ? keys[r(0, keys.length - 1)] : "";
        if (d.ab2 === d.ab1) d.ab2 = "";
        return d;
      }

      export function randomPair() {
        const a = Math.floor(Math.random() * S.roster.length);
        let b = Math.floor(Math.random() * (S.roster.length - 1));
        if (b >= a) b++;
        S.slot = [a, b];
        renderSlots();
      }

      export function fixSlots() {
        S.slot = S.slot.map((s) => Math.min(s, S.roster.length - 1));
        if (S.slot[0] === S.slot[1]) S.slot[1] = (S.slot[0] + 1) % S.roster.length;
      }

export function init() {

}
