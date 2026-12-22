// Block graphics in the shape language of the logo. Everything is flat polygons, drawn at build time.
import fs from "node:fs";
const C = { W: ["#ffffff", "#dfe4de", "#bcc4bb"], K: ["#3b403c", "#161916", "#060706"], G: ["#8df7ae", "#35e06b", "#1cae4c"], D: ["#d3d9d2", "#aeb6ad", "#8c958b"], S: ["#f3f6f2", "#e2e7e1", "#c9d0c8"] };
const f1 = (n) => +n.toFixed(1);
export function vox(cubes, { s = 16, label = "", cls = "", group = null, edge = "" } = {}) {
  const key = (x, y, z) => `${x},${y},${z}`, set = new Set(cubes.map(([x, y, z]) => key(x, y, z)));
  const P = (x, y, z) => [(x - y) * s * 0.866, (x + y) * s * 0.5 - z * s];
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const groups = new Map();
  cubes.sort((p, q) => p[0] + p[1] - q[0] - q[1] || p[2] - q[2] || p[0] - q[0]);
  cubes.forEach(([x, y, z, k]) => {
    const [t, l, r] = C[k], F = [];
    if (!set.has(key(x, y, z + 1))) F.push([t, [P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)]]);
    if (!set.has(key(x, y + 1, z))) F.push([l, [P(x, y + 1, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x, y + 1, z)]]);
    if (!set.has(key(x + 1, y, z))) F.push([r, [P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x + 1, y, z)]]);
    if (!F.length) return;
    const g = group ? group(x, y, z, k) : key(x, y, z), svg = F.map(([col, pts]) => { pts.forEach(([u, v]) => { a = Math.min(a, u); c = Math.max(c, u); b = Math.min(b, v); d = Math.max(d, v); }); return `<path fill="${col}" stroke="${edge || col}" d="M${pts.map((p) => p.map(f1).join(" ")).join("L")}Z"/>`; }).join("");
    if (!groups.has(g)) groups.set(g, []); groups.get(g).push(svg);
  });
  const n = groups.size; let i = 0;
  const body = [...groups.values()].map((v) => `<g class="vx" style="--i:${f1((i++ / n) * 100)}">${v.join("")}</g>`).join("");
  return `<svg class="vox ${cls}" viewBox="${f1(a - 2)} ${f1(b - 2)} ${f1(c - a + 4)} ${f1(d - b + 4)}" stroke-width=".5" stroke-linejoin="round" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} data-vox>${body}</svg>`;
}
export const sprite = (rows, depth = 2) => { const o = [], h = rows.length; rows.forEach((r, j) => [...r].forEach((k, x) => { if (k !== ".") for (let y = 0; y < depth; y++) o.push([x, y, h - 1 - j, k]); })); return o; };
export const ART = {
  chat: sprite([".KKKKKKKKKKK.", "KKKKKKKKKKKKK", "KKKKKKKKKKKKK", "KKGGKKGGKKGGK", "KKGGKKGGKKGGK", "KKKKKKKKKKKKK", "KKKKKKKKKKKKK", ".KKKKKKKKKKK.", "..KKKK.......", "..KKK........", "..KK........."], 3),
  browser: sprite(["KKKKKKKKKKKKKKK", "KGKWKWKKKKKKKKK", "KKKKKKKKKKKKKKK", "KWWWWWWWWWWWWWK", "KWGGGGGGWKKKKWK", "KWGGGGGGWWWWWWK", "KWGGGGGGWKKKWWK", "KWGGGGGGWWWWWWK", "KWWWWWWWWWWWWWK", "KWDDDWDDDWDDDWK", "KWDDDWDDDWDDDWK", "KWWWWWWWWWWWWWK", "KKKKKKKKKKKKKKK"], 2),
  photo: sprite(["KKKKKKKKKKKKKKK", "KWWWWWWWWWWWWWK", "KWWWWWWWWWGGGWK", "KWWWWWWWWWGGGWK", "KWWWWKWWWWGGGWK", "KWWWKKKWWWWWWWK", "KWWKKKKKWWKWWWK", "KWKKKKKKKKKKWWK", "KKKKKKKKKKKKKWK", "KKKKKKKKKKKKKKK"], 2),
  key: sprite(["..GGGGG...........", ".GGGGGGG..........", "GGG...GGG.........", "GG.....GGGGGGGGGGG", "GG.....GGGGGGGGGGG", "GGG...GGG...GG..GG", ".GGGGGGG....GG..GG", "..GGGGG.....GG...."], 2),
};
const person = (shirt, hair) => { const o = [];
  for (let x = 0; x < 6; x++) for (let y = 0; y < 5; y++) for (let z = 0; z < 6; z++) if (x === 0 || x === 5 || y === 0 || y === 4 || z === 5 || z === 0) o.push([x + 1, y, z + 5, z === 5 || (y < 2 && z > 1) || (hair && z === 4 && (x < hair || y < 3)) ? "K" : y === 4 && z === 2 && (x === 1 || x === 4) ? "K" : "W"]);
  for (let x = 0; x < 8; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 5; z++) o.push([x, y, z, shirt]); return o; };
ART.toby = person("G", 4); ART.tom = person("K", 1);
// Three stacked slabs for "in your name": domain, hosting, code.
export const slab = (k) => { const o = []; for (let x = 0; x < 9; x++) for (let y = 0; y < 9; y++) for (let z = 0; z < 2; z++) if (x === 8 || y === 8 || z === 1) o.push([x, y, z, k]); return o; };
export function island() {
  const g = JSON.parse(fs.readFileSync("src/data/guernsey.json", "utf8")), rings = g.features.flatMap((f) => (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates)).map((p) => p[0]);
  const R = rings.sort((a, b) => b.length - a.length)[0], xs = R.map((p) => p[0]), ys = R.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), N = 34, step = (x1 - x0) / N, stepY = step * Math.cos((49.46 * Math.PI) / 180), M = Math.ceil((y1 - y0) / stepY);
  const inside = (x, y) => { let c = false; for (let i = 0, j = R.length - 1; i < R.length; j = i++) { const [a, b] = R[i], [d, e] = R[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
  const at = (lon, lat) => [Math.floor((lon - x0) / step), Math.floor((y1 - lat) / stepY)], [px, py] = at(-2.5385, 49.4565), o = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) if (inside(x0 + (i + 0.5) * step, y1 - (j + 0.5) * stepY)) { const town = Math.abs(i - px) <= 0 && Math.abs(j - py) <= 0; o.push([i, j, 0, "K"]); if (town) for (let z = 1; z < 5; z++) o.push([i, j, z, "G"]); }
  if (!o.some((c) => c[3] === "G")) { for (let z = 0; z < 5; z++) o.push([px, py, z, "G"]); }
  return o;
}

// The pile of blocks on the prices page. Every block is drawn whole, so they can be shown one at a time.
export const tower = (s = 30) => {
  const O = [[1, 1, 0], [0, 1, 0], [1, 0, 0], [2, 1, 0], [1, 2, 0], [1, 1, 1], [0, 1, 1], [1, 0, 1], [2, 2, 0], [2, 1, 1], [1, 2, 1], [1, 1, 2], [0, 1, 2], [1, 0, 2], [1, 1, 3]];
  const P = (x, y, z) => `${f1((x - y) * s * 0.866)} ${f1((x + y) * s * 0.5 - z * s)}`, face = (k, p) => `<path class="${k}" d="M${p.map((q) => P(...q)).join("L")}Z"/>`;
  const g = O.map(([x, y, z], n) => ({ d: (x + y) * 10 + z, h: `<g class="tb" data-n="${n}">${face("t", [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])}${face("l", [[x, y + 1, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x, y + 1, z]])}${face("r", [[x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x + 1, y, z]])}</g>` })).sort((a, b) => a.d - b.d);
  return `<svg class="tower" viewBox="${f1(-3 * s * 0.866)} ${-3.6 * s} ${f1(6 * s * 0.866)} ${6.8 * s}" aria-hidden="true">${g.map((q) => q.h).join("")}</svg>`;
};
