import { imgMsg, save } from "./storage";
import { randomStats } from "./roster-helpers";
import { BASE } from "./config";
import { renderAll } from "./roster-ui";
import { build } from "./game";
import { S } from "./state";
export let imgCache: any;

      export function getImg(d) {
        if (!d.img || d.img[0] === "@") return null;
        let i = imgCache.get(d.img);
        if (!i) {
          i = new Image();
          i.src = d.img;
          imgCache.set(d.img, i);
          if (imgCache.size > 80) imgCache.delete(imgCache.keys().next().value);
        }
        return i;
      }

      // Downscale to max 320px so many PNGs fit in storage; keeps transparency.
      export async function fileToPng(file, max = 320, mime = "image/png") {
        const draw = (src, w, h) => {
          const k = Math.min(1, max / Math.max(w, h)), c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(w * k));
          c.height = Math.max(1, Math.round(h * k));
          c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
          return c.toDataURL(mime, 0.9);
        };
        const load = (url) => new Promise((res) => {
          const im = new Image();
          im.onload = () => res(im);
          im.onerror = () => res(null);
          im.src = url;
        });
        // 1) createImageBitmap sniffs the real format, whatever the extension says
        try {
          const bm = await createImageBitmap(file);
          const r = draw(bm, bm.width, bm.height);
          if (bm.close) bm.close();
          return r;
        } catch (e) {}
        // 2) blob URL, 3) data URL
        const u = URL.createObjectURL(file);
        let im = await load(u);
        URL.revokeObjectURL(u);
        if (!im) {
          const d = await new Promise((res) => {
            const r = new FileReader();
            r.onload = () => res(r.result);
            r.onerror = () => res(null);
            r.readAsDataURL(file);
          });
          if (d) im = await load(d);
        }
        // @ts-ignore — значение из динамического кэша
        if (!im || !im.width) return null;
        // @ts-ignore — значение из динамического кэша
        // @ts-ignore — значение из динамического кэша
        try { return draw(im, im.width, im.height); } catch (e) { return null; }
      }

      export async function addFromFiles(files) {
        const list = [...files].filter((f) => f.type.startsWith("image/"));
        for (const f of list) {
          const img = await fileToPng(f);
          if (!img) { imgMsg("Could not read " + ((f && f.name) || "that file") + " as an image (" + ((f && f.type) || "unknown type") + ", " + Math.round(((f && f.size) || 0) / 1024) + " KB). Try PNG, JPG or WebP."); continue; }
          const d = randomStats({
            ...BASE,
            name: f.name.replace(/\.[^.]+$/, "").slice(0, 20),
            img,
          });
          d.color =
            "#" +
            Math.floor(Math.random() * 0xffffff)
              .toString(16)
              .padStart(6, "0");
          S.roster.push(d);
          S.sel = S.roster.length - 1;
        }
        save();
        renderAll();
        if (S.state === "ready") build();
      }

export function init() {
  imgCache = new Map();
}
