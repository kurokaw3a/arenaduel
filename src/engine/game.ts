import { fixSlots } from "./roster-helpers";
import { GEO } from "./arena-geometry";
import { ABIL } from "./abilities";
import { WEAP, abSound, tickBullets } from "./weapons";
import { sfx } from "./audio";
import { ap, hurt, tickAbilities } from "./per-fighter-ability-settings";
import { knock, puff, tickParts, tickEnts, spinTick, dashMove, odmMove } from "./scene";
import { HOMING } from "./config";
import { S } from "./state";


      // ---------- Game ----------
      export function build() {
        fixSlots();
        S.fighters = S.slot.map((ix, i) => {
          const c = S.roster[ix],
            ang = Math.random() * Math.PI * 2;
          return {
            cfg: c,
            i,
            ix,
            hp: c.hp,
            hpT: c.hp,
            ...GEO.spawn(i, c.radius),
            vx: Math.cos(ang),
            vy: Math.sin(ang),
            hitCd: 0,
            stun: 0,
            flash: 0,
            rage: 0,
            counter: false,
            stunTimer: c.stunEvery || 0,
            face: i ? -1 : 1,
            ab: [
              ...new Set([
                c.ab1,
                c.ab2,
                c.weapon === "notebook" ? "deathnote" : null,
              ]),
            ].filter((id) => ABIL[id] && !(c.abOff && c.abOff[id])),
            cd: {},
            evade: 0,
            berserk: 0,
            shield: 0,
            shieldT: 0,
            burn: 0,
            burnAcc: 0,
            rad: c.radius, spinA: 0, spinW: 0, slow: 0, slowK: 1, noAtk: 0, titan: 0, odmCd: 1.5, odmT: 0, cab: [], ras: null, dash: null, note: null,
          };
        });
        S.fighters.forEach((f) =>
          f.ab.forEach((id) => (f.cd[id] = 2 + Math.random() * 3)),
        );
        S.beams = [];
        S.bullets = [];
        S.ents = [];
        S.parts = [];
        S.texts = [];
        S.shake = 0;
        S.winner = null;
        S.state = "ready";
        S.punch = 0;
        S.slowT = 0;
        S.overT = 0;
      }

      // All floating words (MISS, STUN, ability names...) are switched off on purpose:
      // the picture is for video, so the only text left is the damage number (see dmgPop).
      export function addText(..._args: any[]) {}

      export function dmgPop(f, dmg, big, quiet) {
        if (S.texts.length > 40) S.texts.shift();
        S.texts.push({ x: f.x + (Math.random() - 0.5) * f.rad * 0.9, y: f.y - f.rad * 0.55, vx: (Math.random() - 0.5) * 70, vy: -130,
          s: "-" + dmg, big: !!big, small: !!quiet, rot: 0, age: 0, life: 1.0 });
      }

      export function attack(a, b) {
        if (a.noAtk > 0) return;
        a.hitCd = (WEAP[a.cfg.weapon] || {}).cd || 0.35;
        a.swing = 0.22;
        if (
          Math.max(b.cfg.dodge || 0, b.evade > 0 ? b.evadeP || 0.5 : 0) >
          Math.random()
        ) {
          addText(b, "MISS", "#9cf");
          sfx.miss();
          b.counter = true;
          return;
        }
        let dmg = a.cfg.dmg + ((WEAP[a.cfg.weapon] || {}).dmg || 0),
          label = "",
          big = false;
        if (a.cfg.rage) {
          dmg += a.rage;
          a.rage = Math.min(a.rage + 1, a.cfg.rage);
        }
        if (a.cfg.crit && Math.random() < a.cfg.crit) {
          dmg *= 2;
          big = true;
          label = "CRIT ";
        }
        if (a.counter) {
          dmg *= 2;
          a.counter = false;
          big = true;
          label = "COUNTER ";
        }
        if (a.titan > 0) dmg += ap(a.cfg, "titan", "power");
        if (a.odmT > 0) { dmg += Math.round(Math.hypot(a.vx, a.vy) / 120); label += "ODM "; big = true; }
        dmg = Math.round(dmg);
        sfx.hit(big);
        if (a.cfg.weapon) abSound("w_" + a.cfg.weapon);
        if (a.cfg.weapon === "greatsword") knock(a, b, 45);
        if (a.titan > 0) knock(a, b, ap(a.cfg, "titan", "knock"));
        if (a.odmT > 0) { knock(a, b, 60); a.odmT = 0; a.cab = []; puff(b.x, b.y, "#dde", 10, 260, 0.4, 5); }
        S.shake = big ? 14 : 8;
        S.punch = Math.max(S.punch, big ? 0.55 : 0.3);
        S.fx = (a.x + b.x) / 2;
        S.fy = (a.y + b.y) / 2;
        if (big) S.slowT = 0.2;
        hurt(b, a, dmg, label, big);
      }

      export function update(dt) {
        S.texts.forEach((t) => {
          t.life -= dt; t.age += dt;
          t.x += t.vx * dt; t.y += t.vy * dt;
          t.vx *= Math.exp(-3 * dt); t.vy += (-20 - t.vy) * Math.min(1, 3.2 * dt);
        });
        S.beams.forEach((b) => (b.life -= dt));
        S.beams = S.beams.filter((b) => b.life > 0);
        GEO.tick(dt);
        tickParts(dt);
        S.texts = S.texts.filter((t) => t.life > 0);
        S.shake = Math.max(0, S.shake - 40 * dt);
        const floor = S.state === "over" ? 0.35 : 0;
        S.punch = floor + (S.punch - floor) * Math.exp(-dt * 5);
        S.fighters.forEach((f) => { f.hpT = Math.max(f.hp, (f.hpT == null ? f.hp : f.hpT) - f.cfg.hp * 0.45 * dt); });
        if (S.state !== "fight") return;
        tickAbilities(dt);
        tickBullets(dt);
        tickEnts(dt);
        if (S.state !== "fight") return;

        S.fighters.forEach((f) => {
          f.hitCd -= dt;
          f.stun -= dt;
          f.flash -= dt;
          f.rad += (f.cfg.radius * (f.titan > 0 ? ap(f.cfg, "titan", "size") : 1) - f.rad) * Math.min(1, dt * 8);
          spinTick(f, dt);
          if (f.stun > 0) return;
          if (f.dash) { dashMove(f, dt); return; }
          if (f.odmT > 0) { odmMove(f, dt); return; }
          const sp = (f.cfg.speed + f.rage * 12) * (f.titan > 0 ? 1 + ap(f.cfg, "titan", "speed") / 100 : 1) * (f.slow > 0 ? f.slowK : 1),
            m = Math.hypot(f.vx, f.vy) || 1;
          const o = S.fighters[1 - f.i],
            od = Math.hypot(o.x - f.x, o.y - f.y) || 1;
          f.vx = f.vx / m + ((o.x - f.x) / od) * HOMING * dt;
          f.vy = f.vy / m + ((o.y - f.y) / od) * HOMING * dt;
          const m2 = Math.hypot(f.vx, f.vy) || 1;
          f.vx = (f.vx / m2) * sp;
          f.vy = (f.vy / m2) * sp;
          f.x += f.vx * dt;
          f.y += f.vy * dt;
          if (Math.abs(f.vx) > 20) f.face = f.vx > 0 ? 1 : -1;
          GEO.bounce(f);
        });

        S.fighters.forEach((f, i) => {
          if (!f.cfg.stunEvery) return;
          f.stunTimer -= dt;
          if (f.stunTimer <= 0) {
            f.stunTimer = f.cfg.stunEvery;
            const o = S.fighters[1 - i];
            o.stun = 0.9;
            addText(o, "STUN!", "#c6f");
            sfx.stun();
          }
        });

        const [p, q] = S.fighters;
        const dx = q.x - p.x,
          dy = q.y - p.y,
          d = Math.hypot(dx, dy) || 1,
          min = p.rad + q.rad;
        if (d < min) {
          const nx = dx / d,
            ny = dy / d,
            push = (min - d) / 2;
          p.x -= nx * push;
          p.y -= ny * push;
          q.x += nx * push;
          q.y += ny * push;
          [p, q].forEach((z) => {
            const w = GEO.fix(z.x, z.y, z.rad);
            z.x = w.x;
            z.y = w.y;
          });
          if (p.hitCd <= 0 && p.stun <= 0) attack(p, q);
          if (S.state === "fight" && q.hitCd <= 0 && q.stun <= 0) attack(q, p);
          const j = () => (Math.random() - 0.5) * 0.8;
          p.vx = -nx + j();
          p.vy = -ny + j();
          q.vx = nx + j();
          q.vy = ny + j();
        }
      }

export function init() {

}
