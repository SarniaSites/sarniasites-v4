import fs from "node:fs"; import sharp from "sharp"; import { PHOTOS, LOCAL, HEROES } from "./photos.mjs";
const out = "assets/img"; fs.mkdirSync(out, { recursive: true }); fs.mkdirSync("src/photos", { recursive: true });
const need = (f) => !fs.existsSync(`${out}/${f}`);
// castle-hero-m.webp was made by hand (extra sky on top for phones). Keep it.
await Promise.all([...Object.entries(PHOTOS), ...Object.entries(LOCAL).map(([n, fx]) => [n, [null, fx]])].map(async ([n, [id, fx]]) => {
  const src = `src/photos/${n}.jpg`, hero = HEROES.includes(n);
  if (id && !fs.existsSync(src)) fs.writeFileSync(src, Buffer.from(await (await fetch(`https://images.unsplash.com/photo-${id}?w=2600&fm=jpg&q=85`)).arrayBuffer()));
  for (const w of hero ? [900, 1600, 2400] : [640, 1200, 1800]) if (need(`${n}-${w}.webp`)) await sharp(src).resize({ width: w }).webp({ quality: hero ? 58 : 70 }).toFile(`${out}/${n}-${w}.webp`);
  if (hero && need(`${n}-m.webp`)) { // portrait crop for phones
    const m = await sharp(src).metadata(), cw = Math.round(m.height * 0.62), left = Math.max(0, Math.min(m.width - cw, Math.round(m.width * fx - cw / 2)));
    await sharp(src).extract({ left, top: 0, width: cw, height: m.height }).resize({ width: 900 }).webp({ quality: 50 }).toFile(`${out}/${n}-m.webp`);
  }
}));
console.log("images ready");
