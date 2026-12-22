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

/* try it: a live mock-up with your own name on */
const TR = [["Roofing", "roofer", "Roofing and roof repairs in Guernsey", ["New roofs", "Repairs", "Gutters"]], ["Plumbing", "plumber", "Plumbing and heating in Guernsey", ["Leaks", "Boilers", "Bathrooms"]], ["Café", "cafe", "Coffee, breakfast and lunch in Guernsey", ["Menu", "Opening hours", "Find us"]], ["Gardening", "gardener", "Garden care and landscaping in Guernsey", ["Hedges", "Lawns", "Planting"]], ["Salon", "salon", "Hair and beauty in Guernsey", ["Cuts", "Colour", "Book online"]], ["Dog groomer", "groomer", "Dog grooming in Guernsey", ["Full groom", "Bath and brush", "Puppies"]]];
const ST = ["Bold", "Clean", "Warm"], CO = [["Red", "#e5372c"], ["Blue", "#1f5eff"], ["Yellow", "#ffc31f"], ["Forest", "#14603a"], ["Black", "#17191a"]];
const box = $("#try");
if (box) { const S = { name: "", t: 0, s: 0, c: 0 }, mocks = $$("[data-mock]", box);
  mocks.forEach((m) => { m.innerHTML = '<div class="mk"><div class="mk-nav"><b></b><span>Services</span><span>Reviews</span><span>Contact</span><em>Call us</em></div><div class="mk-hero"><img alt=""><div><h4></h4><p></p><em>Get a quote</em></div></div><div class="mk-row"></div></div>'; });
  const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)); return r * 0.299 + g * 0.587 + b * 0.114; };
  const make = (sel, arr, key, html) => { const p = $(sel, box); p.innerHTML = arr.map(html).join(""); [...p.children].forEach((b, i) => { b.type = "button"; b.addEventListener("click", () => { S[key] = i; draw(); }); }); };
  make("[data-trades]", TR, "t", (t) => `<button class="tr"><img src="${base}assets/img/${t[1]}-640.webp" alt="" loading="lazy"><span>${t[0]}</span></button>`); make("[data-styles]", ST, "s", (s) => `<button>${s}</button>`); make("[data-colours]", CO, "c", (c) => `<button style="--c:${c[1]}" aria-label="${c[0]}"></button>`);
  const draw = () => { const n = S.name.trim() || "Your business", [, img, line, sv] = TR[S.t], c = CO[S.c][1];
    [["[data-trades]", S.t], ["[data-styles]", S.s], ["[data-colours]", S.c]].forEach(([q, v]) => [...$(q, box).children].forEach((b, i) => b.setAttribute("aria-pressed", i === v)));
    mocks.forEach((m) => { const k = m.firstChild, ph = m.classList.contains("mock-ph"), L = Math.max(...n.split(/\s+/).map((x) => x.length)), i = $("img", k), src = `${base}assets/img/${img}-${ph ? 640 : 1200}.webp`;
      k.className = "mk mk-" + S.s; k.style.setProperty("--c", c); k.style.setProperty("--ct", lum(c) > 150 ? "#111" : "#fff"); $("b", k).textContent = n; const h = $("h4", k); h.textContent = n; h.style.fontSize = ""; $("p", k).textContent = line; $(".mk-hero em", k).textContent = S.t === 2 ? "See the menu" : S.t > 3 ? "Book now" : "Get a quote";
      const cap = ph ? (S.s ? 150 : 112) / Math.max(L, 8) : (S.s === 1 ? 74 : 140) / Math.max(L, n.length / 2.2, 9); h.style.fontSize = Math.min(cap, ph ? 14.5 : S.s === 0 ? 8.4 : 6.6) + "cqw";
      $(".mk-row", k).innerHTML = sv.map((x) => `<div>${x}<small>Find out more</small></div>`).join(""); if (i.dataset.s !== src) { i.dataset.s = src; i.style.opacity = 0; const t = new Image(); t.onload = () => { if (i.dataset.s === src) { i.src = src; i.style.opacity = 1; } }; t.src = src; } });
    $("[data-host]", box).textContent = (n.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "") || "yourbusiness") + ".gg"; };
  $("[data-name]", box).addEventListener("input", (e) => { S.name = e.target.value; draw(); }); draw();
  $("[data-use]", box).addEventListener("click", () => { try { sessionStorage.setItem("mock", JSON.stringify({ name: S.name.trim(), trade: TR[S.t][0], style: ST[S.s], colour: CO[S.c][0] })); } catch {} }); }

/* project pages: computer or phone. Phones start on the phone view. */
$$("[data-dev]").forEach((g) => { const st = $("[data-stage]", g.closest(".case")); g.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", g).forEach((x) => x.setAttribute("aria-pressed", x === b)); st.dataset.stage = b.value; }); if (innerWidth < 700) $('[value="p"]', g).click(); });
$$("[data-compare]").forEach((c) => { const i = $("input", c), set = () => c.style.setProperty("--p", i.value + "%"); i.addEventListener("input", set); set(); });

/* prices: tick what you need, watch it stack up, send it */
const quote = $("[data-quote]");
if (quote) { const list = $("[data-list]", quote), year = $("strong[data-year]", quote), who = $("[data-who]", quote), blocks = $$(".tb", quote);
  const pick = () => { const d = new FormData(quote), a = $("[name=address]:checked", quote); return { size: d.get("size"), extra: d.getAll("extra"), address: d.get("address"), year: a.dataset.year }; };
  const text = (q) => ["Hi, could I get a price for a website?", `Size: ${q.size.toLowerCase()}`, q.extra.length ? `Extras: ${q.extra.map((x) => (/^Google/.test(x) ? x : x.toLowerCase())).join(", ")}` : "", `Web address: ${q.address.replace(/^A /, "a ").replace(/^I/, "I")}`].filter(Boolean).join("\n");
  const draw = () => { const q = pick(), own = /^I/.test(q.address), items = [q.size, ...q.extra], old = $$("li", list).map((l) => l.textContent);
    items.forEach((t) => { if (!old.includes(t)) { const l = document.createElement("li"); l.textContent = t; list.append(l); } }); $$("li", list).forEach((l) => { if (!items.includes(l.textContent)) l.remove(); }); const first = $$("li", list).find((l) => l.textContent === q.size); list.prepend(first);
    year.textContent = q.year; who.textContent = own ? "For the web address you already have" : "For your web address, paid to the registrar";
    const n = Math.min(15, { "One page": 3, "A few pages": 5, "A bigger site": 7 }[q.size] + q.extra.length); blocks.forEach((b) => { const i = +b.dataset.n; b.classList.toggle("on", i < n); b.classList.toggle("top", i === n - 1); b.style.transitionDelay = quote.dataset.ready ? "" : i * 45 + "ms"; }); };
  quote.addEventListener("change", () => { quote.dataset.ready = 1; draw(); }); seen([$(".tower", quote)], draw); draw();
  quote.addEventListener("submit", (e) => { e.preventDefault(); open(wa(text(pick())), "_blank", "noopener"); });
  $("[data-to-form]", quote).addEventListener("click", () => { try { sessionStorage.setItem("quote", text(pick())); } catch {} }); }

/* is this web address in use? asks public DNS */
const dom = $("[data-domain]");
if (dom) { const out = $$("[data-out] li"), T = ["gg", "com", "co.uk"]; let run = 0;
  const clean = (v) => v.toLowerCase().normalize("NFD").replace(/^(https?:\/\/)?(www\.)?/, "").replace(/\.(gg|com|co\.uk|co\.gg|uk|net|org)$/, "").replace(/&/g, "and").replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, "").slice(0, 50);
  dom.q.addEventListener("input", () => { run++; const n = clean(dom.q.value) || "yourbusiness"; out.forEach((l) => { $("span", l).firstChild.textContent = n; $("em", l).className = ""; }); });
  dom.addEventListener("submit", async (e) => { e.preventDefault(); const n = clean(dom.q.value); if (!n) return dom.q.focus(); const id = ++run;
    await Promise.all(T.map(async (t, i) => { const em = $("em", out[i]); em.className = "s wait"; em.textContent = "Checking"; let r = null; try { const j = await (await fetch(`https://cloudflare-dns.com/dns-query?name=${n}.${t}&type=NS`, { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(7000) })).json(); r = j.Status === 3 ? "free" : j.Status === 0 ? "taken" : null; } catch {}
      if (id !== run) return; em.className = "s " + (r || "wait"); em.textContent = r === "free" ? "Looks free" : r === "taken" ? "Taken" : "Couldn’t check"; })); }); }

/* forms */
$$("[data-form]").forEach((f) => { const kind = f.dataset.form, msg = $("[data-msg]", f), note = $("[data-from-mock]", f); let mock = null;
  try { mock = JSON.parse(sessionStorage.getItem("mock")); } catch {} if (kind !== "Free draft") mock = null;
  if (mock) { if (mock.name && f.business) f.business.value = mock.name; note.hidden = false; note.textContent = `We’ll start from the mock-up you made: ${mock.trade.toLowerCase()}, ${mock.style.toLowerCase()} style, ${mock.colour.toLowerCase()}.`; }
  if (kind === "Message") try { const q = sessionStorage.getItem("quote"); if (q) { f.message.value = q; f.message.rows = 6; } } catch {}
  const trade = kind === "Free draft" && new URLSearchParams(location.search).get("for"); if (trade && !mock) { note.hidden = false; note.textContent = `We’ll start with a ${trade.toLowerCase().slice(0, 40)} website.`; mock = { trade: trade.slice(0, 40), style: "any style", colour: "any colour" }; }
  const say = (t, ok) => { msg.textContent = t; msg.className = "form-msg" + (ok ? " ok" : ""); };
  const data = () => { const d = Object.fromEntries([...new FormData(f)].filter(([k, v]) => v && k[0] !== "_")); if (mock) d.mockup = `${mock.trade}, ${mock.style}, ${mock.colour}`; return d; };
  const valid = () => { let bad = null; $$("[required]", f).forEach((i) => { const b = !i.value.trim(); i.closest(".f").classList.toggle("bad", b); i.setAttribute("aria-invalid", b); if (b && !bad) bad = i; }); if (bad) { bad.focus(); say("Please fill in the boxes marked in red."); } return !bad; };
  f.addEventListener("input", (e) => e.target.closest(".f")?.classList.remove("bad"));
  $("[data-wa]", f).addEventListener("click", () => { const d = data(), L = { name: "Name", business: "Business", contact: "Contact", link: "Page", mockup: "Mock-up", message: "Message" }; open(wa([kind === "Free draft" ? "Hi, I’d like a free draft." : "Hi,", ...Object.entries(d).map(([k, v]) => `${L[k] || k}: ${v}`)].join("\n")), "_blank", "noopener"); });
  f.addEventListener("submit", async (e) => { e.preventDefault(); if (f._honey.value || !valid()) return; const b = $("[type=submit]", f); b.disabled = true; b.textContent = "Sending";
    try { const d = data(), r = await fetch("https://formsubmit.co/ajax/hello@sarnia.site", { method: "POST", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify({ ...d, _subject: `${kind} from ${d.business || d.name}`, ...(/@/.test(d.contact) ? { _replyto: d.contact } : {}) }), signal: AbortSignal.timeout(15000) }), j = await r.json(); if (!r.ok || String(j.success) !== "true") throw 0; f.reset(); try { sessionStorage.removeItem("mock"); sessionStorage.removeItem("quote"); } catch {} say("Thanks, we’ve got it. We’ll reply within a working day.", 1); }
    catch { say("That didn’t send. Use the WhatsApp button and it’ll come straight to us."); } b.disabled = false; b.textContent = "Send"; }); });
