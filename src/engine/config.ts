import { S } from "./state";
import type { Fighter } from "./types";
export let $: (s: string) => any;
export let cv: any;
export let ctx: any;
export let SCENE0: any;
export let ARENA: any;
export let HOMING: any;
export let BASE: Fighter;
export let START_ROSTER: Fighter[];
export let NAMES: any;

export function init() {
  $ = (s) => document.querySelector(s);
  cv = $("#c");
  ctx = cv.getContext("2d");
  SCENE0 = (() => { try { return JSON.parse(localStorage.getItem("arena-scene3") || "null") || {}; } catch (e) { return {}; } })();

      if (SCENE0.look !== 2) { delete SCENE0.bg; SCENE0.bgOn = false; }
  S.CW = 720;
  S.CH = SCENE0.fmt === "sq" ? 720 : 1280;
  S.QUAL = 1.5;
  ARENA = { x: 0, y: 0, w: 720, h: 720 };

      if ([1, 1.5, 2].includes(SCENE0.q)) S.QUAL = SCENE0.q;

      ARENA.h = S.CH;

      cv.width = Math.round(S.CW * S.QUAL);
 cv.height = Math.round(S.CH * S.QUAL);

      document.documentElement.style.setProperty("--ar", String(S.CW / S.CH));
  HOMING = 1.6;
  BASE = {
        name: "Fighter",
        color: "#d33",
        hp: 100,
        speed: 430,
        radius: 50,
        dmg: 9,
        rage: 0,
        crit: 0,
        dodge: 0,
        stunEvery: 0,
        mirror: false,
        img: null,
        wins: 0,
        ab1: "",
        ab2: "",
        weapon: "",
        wimg: null,
        wScale: 1,
        wRot: 0,
        wDist: 0,
      };
  START_ROSTER = [{"name": "Gojo", "color": "#d33", "hp": 1000, "speed": 300, "radius": 50, "dmg": 9, "rage": 12, "crit": 0.2, "dodge": 0, "stunEvery": 0, "mirror": false, "img": "@1pjfu542veq", "wins": 0, "ab1": "gojo", "ab2": "purple", "weapon": "", "wimg": null, "wScale": 1, "wRot": 0, "wDist": 0, "vis": {}}, {"name": "Levi", "color": "#39d", "hp": 1000, "speed": 300, "radius": 50, "dmg": 9, "rage": 0, "crit": 0, "dodge": 0.2, "stunEvery": 5, "mirror": true, "img": "@1kfl7ft2mda", "wins": 0, "ab1": "", "ab2": "", "weapon": "odm", "wimg": null, "wScale": 1, "wRot": 0, "wDist": 0, "vis": {"col": {"cable": "#241f31"}}, "wsets": {"odm": {"scale": 0.3, "rot": -180, "dist": -30, "flipY": true, "flipX": true}}, "simg": {"titan": "@i9e0307lgu", "maha": "@jkiur88k7q"}, "wpar": {"odm": {"pull": 1400, "dur": 1.2, "cd": 1}}}, {"name": "Sukuna", "color": "#7ea8d5", "hp": 1000, "speed": 458, "radius": 46, "dmg": 9, "rage": 0, "crit": 0.16, "dodge": 0, "stunEvery": 0, "mirror": false, "img": "@1nio50u3uxm", "wins": 0, "ab1": "mahoraga", "ab2": "sukuna", "weapon": "", "wimg": null, "wScale": 1, "wRot": 0, "wDist": 0, "vis": {"sp": {"maha": {"size": 80, "x": -20, "y": 34, "rot": 10, "ax": 0.85, "ay": 0.15}}, "col": {"sukuna": "#5e5c64"}}, "simg": {"maha": "@jkiur88k7q"}}, {"name": "Eren", "color": "#1e502b", "hp": 1000, "speed": 472, "radius": 33, "dmg": 11, "rage": 12, "crit": 0, "dodge": 0, "stunEvery": 0, "mirror": false, "img": "@1139xjy3toa", "wins": 0, "ab1": "titan", "ab2": "", "weapon": "", "wimg": null, "wScale": 1, "wRot": 0, "wDist": 0, "vis": {"sp": {"titan": {"size": 175, "x": 0, "y": 0, "rot": 0, "ax": 0.5, "ay": 0.5}}}, "simg": {"titan": "@i9e0307lgu"}}];
  NAMES = [
        "Brick",
        "Viper",
        "Mochi",
        "Tank",
        "Ghost",
        "Nova",
        "Rex",
        "Pixel",
        "Bolt",
        "Yeti",
      ];
  S.roster = [];
  S.sel = 0;
  S.slot = [0, 1];
  S.mode = "duel";
  S.fighters = [];
  S.texts = [];
  S.beams = [];
  S.bullets = [];
  S.shake = 0;
  S.state = "ready";
  S.winner = null;
  S.punch = 0;
  S.fx = 360;
  S.fy = 400;
  S.slowT = 0;
  S.overT = 0;
}
