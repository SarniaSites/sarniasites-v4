import { LOOKS } from "./looks.mjs";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches, base = new URL("../../", import.meta.url).href;
const wa = (t) => `https://wa.me/447781326938?text=${encodeURIComponent(t)}`;
const seen = (els, fn, o = {}) => { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px", ...o }); els.forEach((e) => io.observe(e)); };

/* header, menu, bottom bar */
const hero = $("[data-hero]"), top = $("[data-top]"), bar = $("[data-bar]"), menu = $("#menu"), mb = $("[data-menu]");
if (hero) new IntersectionObserver(([e]) => { const past = !e.isIntersecting; top.classList.toggle("solid", past); bar?.classList.toggle("show", past); }, { rootMargin: `-${innerWidth < 700 ? 130 : innerWidth < 1100 ? 160 : 200}px 0px 0px 0px` }).observe(hero.classList.contains("hero-case") ? $("h1", hero) : hero);
const setMenu = (v) => { root.classList.toggle("menu-open", v); mb.setAttribute("aria-expanded", v); mb.setAttribute("aria-label", v ? "Close menu" : "Menu"); menu.inert = !v; document.body.style.overflow = v ? "hidden" : ""; };
mb.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); mb.focus(); } }); addEventListener("pagehide", () => setMenu(false));

/* reveals */
const add = (e) => e.classList.add("in");
seen($$("[data-rise],.stack"), add); seen($$(".edge"), add, { threshold: 0, rootMargin: "0px" }); seen($$("[data-vox]:not(.flat)"), add, { threshold: 0.25 });
seen($$("[data-blocks]"), (el) => { add(el); if (still) return;
  const w = el.clientWidth, h = el.clientHeight, n = w < 260 ? 3 : w < 700 ? 6 : 10, m = Math.max(2, Math.round((h / w) * n)), g = document.createElement("div");
  g.className = "cells"; g.style.gridTemplate = `repeat(${m},1fr)/repeat(${n},1fr)`; g.innerHTML = "<i></i>".repeat(n * m); el.append(g);
  [...g.children].forEach((c, i) => c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, delay: 60 + (((i % n) + (m - Math.floor(i / n))) / (n + m)) * 480 + Math.random() * 190, fill: "both" })); setTimeout(() => g.remove(), 900);
}, { threshold: 0.15 });

/* 3D logo */
const three = $("[data-3d]");
if (three) { let ok = false; try { const gl = document.createElement("canvas").getContext("webgl2"), x = gl?.getExtension("WEBGL_debug_renderer_info"); ok = !!gl && !/swiftshader|llvmpipe|software|basic render/i.test(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : ""); gl?.getExtension("WEBGL_lose_context")?.loseContext(); } catch {}
  if (!ok) three.classList.add("fallback"); else import("./hero3d.js").then((m) => { m.mount(three, { still }); three.classList.add("on"); }).catch(() => three.classList.add("fallback")); }

/* example designs: pick one, see your own name on it */
const box = $("[data-looks]");
if (box) { const views = $$("[data-v]", box), info = $("[data-info]", box), strip = $(".lk-strip", box), tabs = $$("button", strip), input = $("[data-name]", box); let at = -1, run = 0, held;
  const label = () => input.value.trim() || "Your business";
  const fit = (el) => { const l = el.look, q = el.kind === "d" ? l.n : l.p, W = el.closest(".lk-v").clientWidth; el.textContent = label(); el.style.fontSize = q[3] + "cqw"; const w = el.offsetWidth, m = (q[2] / 100) * W; if (w > m) el.style.fontSize = (q[3] * m) / w + "cqw"; };
  const fitAll = () => $$(".lk-n", box).forEach(fit);
  // screens are only made (and downloaded) when someone picks them
  const screen = (v, l) => { const k = v.dataset.v; let s = $(`[data-id=${l.id}]`, v); if (s) return s; const q = k === "d" ? l.n : l.p; s = document.createElement("div"); s.className = "lk-s"; s.dataset.id = l.id; s.innerHTML = `<img alt="" decoding="async" src="${base}assets/img/look-${l.id}${k === "d" ? "" : "-p"}.webp"><span class="lk-n"></span>`;
    const n = $("span", s); n.look = l; n.kind = k; n.style.cssText = `left:${q[0]}%;top:${q[1]}%;color:${l.c};font-family:lk-${l.id},Host Grotesk,sans-serif;font-weight:${l.w || 400};${l.up ? "text-transform:uppercase;" : ""}${l.a && k === "d" ? "translate:-50% -50%" : "translate:0 -50%"}`; v.append(s); return s; };
  const ready = (i) => (i.complete && i.naturalWidth ? 0 : Promise.race([new Promise((r) => { i.onload = i.onerror = r; }), new Promise((r) => setTimeout(r, 4000))]));
  const wipe = (v, l, swap) => { if (still) return swap(); const n = v.dataset.v === "d" ? 12 : 5, m = Math.max(3, Math.round((v.clientHeight / v.clientWidth) * n)), g = document.createElement("div"); g.className = "lk-cells"; g.style.gridTemplate = `repeat(${m},1fr)/repeat(${n},1fr)`; g.innerHTML = "<i></i>".repeat(n * m); v.append(g);
    [...g.children].forEach((c, i) => { const d = (((i % n) + Math.floor(i / n)) / (n + m)) * 0.8 + Math.random() * 0.2; c.style.background = l.sw[Math.floor(Math.random() * 3)]; c.animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: d * 0.36 }, { opacity: 1, offset: d * 0.36 + 0.03 }, { opacity: 1, offset: 0.5 + d * 0.42 }, { opacity: 0, offset: 0.53 + d * 0.42 }, { opacity: 0, offset: 1 }], { duration: 820, fill: "both" }); });
    setTimeout(swap, 370); setTimeout(() => g.remove(), 840); };
  const pick = async (i, first) => { if (i === at) return; const l = LOOKS[i], me = ++run; at = i; tabs.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    const t = tabs[i]; strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2, behavior: still || first ? "auto" : "smooth" });
    const ss = views.map((v) => screen(v, l)); await Promise.all(ss.map((s) => ready($("img", s)))); if (me !== run) return;
    box.style.setProperty("--lb", l.bg); box.style.setProperty("--lf", l.fg);
    const show = (v, s) => { $$(".lk-s", v).forEach((x) => x.classList.toggle("on", x === s)); fit($("span", s)); };
    views.forEach((v, k) => (first ? show(v, ss[k]) : wipe(v, l, () => me === run && show(v, ss[k]))));
    document.fonts?.load(`${l.w || 400} 20px lk-${l.id}`).then(fitAll, () => {});
    if (first && !i) return; info.innerHTML = `<h3>${l.t}</h3><p>${l.d}</p><ul>${l.has.map((h) => `<li>${h}</li>`).join("")}</ul><div class="lk-sw" aria-hidden="true">${l.sw.map((x) => `<i style="background:${x}"></i>`).join("")}</div>`; };
  tabs.forEach((b, i) => b.addEventListener("click", () => pick(i)));
  const want = LOOKS.findIndex((l) => l.id === new URLSearchParams(location.search).get("look"));
  let begun = 0; const begin = () => { if (!begun) { begun = 1; pick(Math.max(0, want), 1); } }; seen([box], begin, { threshold: 0, rootMargin: "700px 0px" }); if (want > 0) begin();
  new IntersectionObserver(([e]) => box.classList.toggle("play", e.isIntersecting), { threshold: 0.25 }).observe($(".lk-stage", box));
  // hold the pages at the top while someone types, so they can see their name
  const hold = (v) => { clearTimeout(held); if (v) box.classList.add("hold"); else held = setTimeout(() => box.classList.remove("hold"), 1500); };
  input.addEventListener("focus", () => hold(1)); input.addEventListener("blur", () => hold(0));
  input.addEventListener("input", () => { fitAll(); $("[data-host]", box).textContent = (label().toLowerCase().normalize("NFD").replace(/&/g, "and").replace(/[^a-z0-9]/g, "") || "yourbusiness") + ".com"; });
  addEventListener("resize", fitAll);
  $("[data-use]", box).addEventListener("click", () => { try { sessionStorage.setItem("mock", JSON.stringify({ name: input.value.trim(), look: LOOKS[Math.max(0, at)].t })); } catch {} }); }

/* how it works */
seen($$("[data-hw]>li"), add, { threshold: 0.35 });
const steps = $("[data-steps]");
if (steps) { const T = $$(".stp-text", steps), A = $$(".stp-art", steps), wide = matchMedia("(min-width:900px)"); let now = -1;
  const go = (i) => { if (i === now) return; now = i; A.forEach((a, k) => { a.classList.toggle("on", k === i); if (wide.matches) $(".vox", a).classList.toggle("in", k === i); }); T.forEach((t, k) => t.classList.toggle("done", k <= i)); };
  go(0); const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(T.indexOf(e.target)); }), { rootMargin: "-48% 0px -48% 0px" }); T.forEach((t) => io.observe(t)); }

/* project pages: computer or phone. Phones start on the phone view. */
$$("[data-dev]").forEach((g) => { const st = $("[data-stage]", g.closest(".case")); g.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", g).forEach((x) => x.setAttribute("aria-pressed", x === b)); st.dataset.stage = b.value; }); if (innerWidth < 700) $('[value="p"]', g).click(); });
$$("[data-compare]").forEach((c) => { const i = $("input", c), set = () => c.style.setProperty("--p", i.value + "%"); i.addEventListener("input", set); set(); });

/* get a quote: tick what you need, watch it stack up, send it */
const quote = $("[data-quote]");
if (quote) { const list = $("[data-list]", quote), blocks = $$(".tb", quote), self = $('[value="Add products yourself"]', quote), big = $('[value="A bigger site"]', quote);
  const pick = () => { const d = new FormData(quote); return { size: d.get("size"), extra: d.getAll("extra"), address: d.get("address") }; };
  const text = (q) => ["Hi, could I get a quote for a website?", `Size: ${q.size.toLowerCase()}`, q.extra.length ? `Extras: ${q.extra.map((x) => x.toLowerCase()).join(", ")}` : "", `Web address: ${{ Yes: "got one", "Not yet": "need one", "Not sure": "not sure" }[q.address]}`].filter(Boolean).join("\n");
  const draw = () => { const q = pick(), items = [q.size, ...q.extra], old = $$("li", list).map((l) => l.textContent);
    items.forEach((t) => { if (!old.includes(t)) { const l = document.createElement("li"); l.textContent = t; list.append(l); } }); $$("li", list).forEach((l) => { if (!items.includes(l.textContent)) l.remove(); }); list.prepend($$("li", list).find((l) => l.textContent === q.size));
    const n = Math.min(15, { "One page": 3, "A few pages": 5, "A bigger site": 7 }[q.size] + q.extra.length); blocks.forEach((b) => { const i = +b.dataset.n; b.classList.toggle("on", i < n); b.classList.toggle("top", i === n - 1); b.style.transitionDelay = quote.dataset.ready ? "" : i * 45 + "ms"; }); };
  // adding your own products comes with the bigger sites
  quote.addEventListener("change", (e) => { quote.dataset.ready = 1; if (e.target === self && self.checked) big.checked = true; if (e.target.name === "size" && !big.checked) self.checked = false; draw(); }); seen([$(".tower", quote)], draw); draw();
  quote.addEventListener("submit", (e) => { e.preventDefault(); open(wa(text(pick())), "_blank", "noopener"); });
  $("[data-to-form]", quote).addEventListener("click", () => { try { sessionStorage.setItem("quote", text(pick())); } catch {} }); }

/* forms: the real site saves to the dashboard (Admin, Enquiries). The GitHub preview has no dashboard, so it emails. */
const PREVIEW = /github\.io$/.test(location.hostname), opened = Date.now();
$$("[data-form]").forEach((f) => { const kind = f.dataset.form, msg = $("[data-msg]", f), note = $("[data-from-mock]", f); let mock = null;
  try { mock = JSON.parse(sessionStorage.getItem("mock")); } catch {} if (kind !== "Free draft" || !mock?.look) mock = null;
  if (mock) { if (mock.name && f.business) f.business.value = mock.name; note.hidden = false; note.textContent = `We’ll start from the ${mock.look.toLowerCase()} design you picked.`; }
  if (kind === "Message") try { const q = sessionStorage.getItem("quote"); if (q) { f.message.value = q; f.message.rows = 6; } } catch {}
  const trade = kind === "Free draft" && new URLSearchParams(location.search).get("for"); if (trade && !mock) { note.hidden = false; note.textContent = `We’ll start with a ${trade.toLowerCase().slice(0, 40)} website.`; mock = { look: trade.slice(0, 40) }; }
  const say = (t, ok) => { msg.textContent = t; msg.className = "form-msg" + (ok ? " ok" : ""); };
  const data = () => { const d = Object.fromEntries([...new FormData(f)].filter(([k, v]) => v && k[0] !== "_")); if (mock) d.design = mock.look; return d; };
  const valid = () => { let bad = null; $$("[required]", f).forEach((i) => { const b = !i.value.trim(); i.closest(".f").classList.toggle("bad", b); i.setAttribute("aria-invalid", b); if (b && !bad) bad = i; }); if (bad) { bad.focus(); say("Please fill in the boxes marked in red."); } return !bad; };
  f.addEventListener("input", (e) => e.target.closest(".f")?.classList.remove("bad"));
  $("[data-wa]", f).addEventListener("click", () => { const d = data(), L = { name: "Name", business: "Business", contact: "Contact", link: "Page", design: "Design", message: "Message" }; open(wa([kind === "Free draft" ? "Hi, I’d like a free draft." : "Hi,", ...Object.entries(d).map(([k, v]) => `${L[k] || k}: ${v}`)].join("\n")), "_blank", "noopener"); });
  f.addEventListener("submit", async (e) => { e.preventDefault(); if (f._honey.value || !valid()) return; const b = $("[type=submit]", f); b.disabled = true; b.textContent = "Sending";
    try { const d = data(), r = await fetch(PREVIEW ? "https://formsubmit.co/ajax/hello@sarnia.site" : "/api/contact", { method: "POST", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify(PREVIEW ? { ...d, _subject: `${kind} from ${d.business || d.name}`, ...(/@/.test(d.contact) ? { _replyto: d.contact } : {}) } : { ...d, kind, ts: opened }), signal: AbortSignal.timeout(15000) }), j = await r.json().catch(() => ({})); if (j.error) { say(j.error); b.disabled = false; b.textContent = "Send"; return; } if (!r.ok || !(j.ok === true || String(j.success) === "true")) throw 0; f.reset(); try { sessionStorage.removeItem("mock"); sessionStorage.removeItem("quote"); } catch {} say("Thanks, we’ve got it. We’ll reply within a working day.", 1); }
    catch { say("That didn’t send. Use the WhatsApp button and it’ll come straight to us."); } b.disabled = false; b.textContent = "Send"; }); });
