// The logo in 3D: six blocks that fly in and lock together. Drag to turn, tap or hover a block to light it up.
import { Scene, PerspectiveCamera, WebGLRenderer, Mesh, MeshStandardMaterial, Group, Color, DirectionalLight, HemisphereLight, Raycaster, Vector2, Vector3, PMREMGenerator, PCFShadowMap, SRGBColorSpace, NoToneMapping, MathUtils, BoxGeometry, MeshBasicMaterial, BackSide } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const MARK = [[1.87, 1.42, 0.1], [0.18, 0.56, -0.12], [-0.88, -0.36, 0.14], [1.2, -0.36, 0.05], [-1.86, -1.0, -0.1], [0.18, -1.42, 0.16]];
const GREEN = new Color("#22e05e"), WHITE = new Color("#f1f3f0");
const ease = (t) => (t >= 1 ? 1 : 1 - Math.pow(1 - t, 4));
export function mount(el, { still = false } = {}) {
  const small = matchMedia("(max-width: 899px)").matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = NoToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 1.8));
  el.appendChild(renderer.domElement);
  const scene = new Scene(), cam = new PerspectiveCamera(30, 1, 0.1, 60);
  // a tiny studio for reflections: dark room, three soft boxes
  const room = new Scene(), add = (c, i, p, s) => { const m = new Mesh(new BoxGeometry(), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(i) })); m.position.set(...p); m.scale.set(...s); room.add(m); };
  const shell = new Mesh(new BoxGeometry(20, 20, 20), new MeshBasicMaterial({ color: "#2a332d", side: BackSide })); room.add(shell);
  add("#ffffff", 7, [0, 8, 2], [9, 0.3, 6]); add("#d9ffe6", 3, [-8, 1, 3], [0.3, 6, 6]); add("#ffffff", 2, [7, -2, 6], [0.3, 4, 4]);
  const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(room, 0.03).texture; scene.environmentIntensity = 0.62; pm.dispose();
  scene.add(new HemisphereLight("#ffffff", "#123a22", 0.35));
  const sun = new DirectionalLight("#ffffff", 2.45); sun.position.set(-3.6, 5, 8.5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 4; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 }); scene.add(sun);
  const kick = new DirectionalLight("#35e06b", 1.1); kick.position.set(6, -4, -2); scene.add(kick);
  const geo = new RoundedBoxGeometry(0.97, 0.97, 0.97, 4, 0.075), root = new Group(), blocks = []; scene.add(root);
  MARK.forEach((p, i) => {
    const m = new Mesh(geo, new MeshStandardMaterial({ color: WHITE.clone(), roughness: 0.32, metalness: 0.02 })); m.castShadow = m.receiveShadow = true;
    const a = i * 1.9 + 0.6; m.userData = { home: new Vector3(...p), from: new Vector3(Math.cos(a) * 7, Math.sin(a) * 5 + 2, -9 + (i % 3) * 5), spin: new Vector3(2.4 + i * 0.5, -3 + i * 0.7, 1.2), hot: 0, push: 0, delay: [0.42, 0.24, 0.1, 0.32, 0, 0.16][i] };
    m.position.copy(m.userData.from); root.add(m); blocks.push(m);
  });
  const lit = blocks[1]; lit.userData.stay = 1;
  let w = 0, h = 0, on = true, raf = 0, last = 0, t0 = 0, now = 0, open = 0, openT = 0, hover = null;
  const size = () => { w = el.clientWidth; h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; const fit = Math.max(4.9 / 2 / Math.tan(MathUtils.degToRad(15)), 5.7 / 2 / Math.tan(MathUtils.degToRad(15)) / cam.aspect); cam.position.set(0, 0, fit + 0.8); cam.updateProjectionMatrix(); };
  size(); new ResizeObserver(() => { size(); if (still) draw(performance.now()); }).observe(el);
  const rot = { x: 0.2, y: -0.5, vx: 0, vy: 0 }, mouse = { x: 0, y: 0 }, ray = new Raycaster(), v2 = new Vector2(); let drag = null;
  const pick = (e) => { const r = el.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); return ray.intersectObjects(blocks)[0]?.object || null; };
  addEventListener("pointermove", (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy); rot.vy = dx * 0.0065; rot.vx = dy * 0.004; } }, { passive: true });
  el.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && !drag) { hover = pick(e); el.style.cursor = hover ? "pointer" : "grab"; } }, { passive: true });
  el.addEventListener("pointerleave", () => { hover = null; });
  el.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; el.style.cursor = "grabbing"; });
  const up = (e) => { if (drag && drag.moved < 6 && e.type === "pointerup") { const b = pick(e); if (b) { b.userData.stay = b.userData.stay ? 0 : 1; b.userData.kick = 1; } } drag = null; el.style.cursor = ""; };
  addEventListener("pointerup", up); addEventListener("pointercancel", up);
  addEventListener("scroll", () => { openT = Math.min(1, scrollY / (innerHeight * 0.9)); }, { passive: true });
  const q = new Vector3();
  function draw(ts) {
    const dt = Math.min(0.05, (ts - last) / 1000 || 0.016); last = ts; if (!t0) t0 = ts; now = still ? 9 : (ts - t0) / 1000;
    const k = (r) => 1 - Math.pow(r, dt * 60); open += (openT - open) * k(0.88);
    blocks.forEach((m, i) => {
      const u = m.userData, e = ease(Math.min(1, Math.max(0, (now - u.delay) / 1.25)));
      u.hot += ((hover === m || u.stay ? 1 : 0) - u.hot) * k(0.84); u.push += ((hover === m ? 1 : 0) - u.push) * k(0.86); u.kick = (u.kick || 0) * Math.pow(0.9, dt * 60);
      q.copy(u.home).multiplyScalar(1 + open * 0.55); q.z += u.push * 0.42 + u.kick * 0.8 + (i - 2.5) * open * 0.5 + (still ? 0 : Math.sin(now * 0.8 + i * 1.3) * 0.045);
      m.position.lerpVectors(u.from, q, e);
      const s = 1 - e; m.rotation.set(u.spin.x * s + open * 0.5 * (i % 2 ? 1 : -1), u.spin.y * s + open * 0.4, u.spin.z * s);
      m.material.color.lerpColors(WHITE, GREEN, u.hot);
    });
    if (!drag) { rot.vx *= Math.pow(0.94, dt * 60); rot.vy *= Math.pow(0.94, dt * 60); }
    rot.y += rot.vy; rot.x += rot.vx;
    if (!drag && Math.abs(rot.vy) < 0.002) { const near = Math.round(rot.y / (Math.PI * 2)) * Math.PI * 2; rot.y += (near + (still ? -0.42 : -0.42 + Math.sin(now * 0.35) * 0.2 + mouse.x * 0.3) - rot.y) * k(0.965); rot.x += (0.24 + (still ? 0 : mouse.y * 0.16) - rot.x) * k(0.965); }
    rot.x = MathUtils.clamp(rot.x, -0.9, 0.9); root.rotation.set(rot.x, rot.y, 0);
    renderer.render(scene, cam);
  }
  const loop = (ts) => { draw(ts); raf = on ? requestAnimationFrame(loop) : 0; };
  if (still) { draw(0); return; }
  const go = (v) => { v = v && !document.hidden; if (v === on && raf) return; on = v; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  let seen = true; new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(seen); }).observe(el); document.addEventListener("visibilitychange", () => go(seen));
  raf = requestAnimationFrame(loop);
}
