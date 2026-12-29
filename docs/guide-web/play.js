/* ===================================================================
   "Play with it": the interactive pictures of the Python guide (Modules 5 to 14).
   A guide block { type: "play", kind, opt, title, missions } calls makePlay(host, block).

   Every kind in PLAY has:
     init(opt)            -> the data (S)
     ops(opt, S)          -> what the student can do: [{ id, label, args: [{ n, kind: "int" | "list" | "name" | "pick", def }] }]  (one: "Show" = one picture, see makePlay)
     run(S, op, args, opt)-> { frames, S, stats }  every frame is one still picture of the operation
     look(S, opt)         -> the picture when nothing runs
     plan                 -> { opId: ["step in words", ...] }  (frame.on = which step is active)
     legend               -> [[class, text], ...]
   A frame = { say, on, count, scene(W) }. A scene = { h, n: [nodes], e: [edges] }. x and y are the CENTRE of a node.
   Nodes with the same id slide from picture to picture. W is the real width in pixels, so nothing gets too small on a phone.
   Never show the finished Python code of a course notebook here: the steps are in words.
   =================================================================== */
(() => {
  const css = `
.pl{display:grid;gap:12px}
.pl-stage{background:var(--panel);overflow:hidden}
.pl-stage svg{display:block;width:100%}
.pl-count{font-family:var(--mono);font-size:14px;margin-left:auto;white-space:pre}
.pl-low{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}
@media(min-width:720px){.pl-low.two{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.pl-plan{margin:0;padding:0;list-style:none;counter-reset:p;font-size:.95rem}
.pl-plan li{counter-increment:p;padding:5px 10px 5px 34px;position:relative;border-radius:8px;margin:0}
.pl-plan li::before{content:counter(p);position:absolute;left:10px;font-family:var(--mono);color:var(--muted)}
.pl-plan li.on{background:var(--hl);font-weight:600}
.pl-h{margin:0 0 4px;font-size:13px;font-weight:700;color:var(--muted)}
.pl-legend{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:13px;color:var(--muted)}
.pl-legend i{display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:6px;vertical-align:-2px;border:1.5px solid var(--muted);background:var(--panel)}
.pl-legend i.look{background:var(--hl);border-color:var(--hl-line)}.pl-legend i.swap{background:var(--bad-soft);border-color:var(--bad)}
.pl-legend i.done{background:var(--ok-soft);border-color:var(--ok)}.pl-legend i.new{background:var(--accent);border-color:var(--accent)}.pl-legend i.dim{opacity:.4}
.pl-mis{margin:0;padding:0;list-style:none;display:grid;gap:6px;font-size:.95rem}
.pl-mis li{margin:0;display:flex;gap:9px;align-items:flex-start}
.pl-mis li>span:first-child{flex:none;width:20px;height:20px;border:1.5px solid var(--muted);border-radius:50%;display:grid;place-items:center;font-size:12px;line-height:1;margin-top:2px}
.pl-mis li.ok>span:first-child{background:var(--ok);border-color:var(--ok);color:var(--panel)}
.ps .vz-say.bad{color:var(--bad)}
.ps-head{display:flex;align-items:baseline}
.ps-nav{margin-top:0;min-height:58px}
.ps-mid{display:grid;flex:1;align-items:center;justify-items:center}
.ps-mid>*{grid-area:1/1}
.ps .off{visibility:hidden}
.ps-pick{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:center}
.ps-seg{display:inline-flex;max-width:100%;border:1px solid var(--muted);border-radius:10px;overflow:hidden}
.ps-seg label{position:relative;margin:0;cursor:pointer}
.ps-seg input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.ps-seg span{display:grid;place-items:center;height:100%;box-sizing:border-box;padding:9px 14px;font-size:15px;font-weight:600;text-align:center}
.ps-seg label+label span{border-left:1px solid var(--line)}
.ps-seg input:checked+span{background:var(--hl);box-shadow:inset 0 -3px 0 var(--hl-line)}
.ps-seg input:focus-visible+span{outline:2px solid var(--accent);outline-offset:-3px}
.ps-f{display:inline-flex;align-items:center;gap:7px;font-size:14px;color:var(--muted)}
.ps-f[hidden]{display:none}
.ps-f input,.ps-f select{height:42px;width:68px;padding:0 10px;border:1px solid var(--muted);border-radius:8px;background:var(--panel);color:var(--ink);font:600 15px var(--mono)}
.ps-f input[data-k=list]{width:min(230px,60vw)}.ps-f select{width:auto}
.ps-play{min-height:40px;display:inline-flex;align-items:center;gap:6px}.ps-play svg{width:15px;height:15px;fill:currentColor}.ps-range{width:min(240px,38vw);accent-color:var(--accent)}.ps-of{font:600 14px var(--mono);min-width:4.6em}
.ps .vz-dots{align-items:center}.ps-nav>.btn{min-height:44px}.ps-nav [data-s=go]{min-width:132px;justify-content:center;text-align:center}
@media(max-width:760px){.ps-seg span{padding:9px 9px;font-size:14px;line-height:1.25}.ps-nav{flex-wrap:wrap}.ps-mid{order:-1;flex:1 0 100%}.ps-mid .vz-dots{order:0;margin:0}.ps-nav [data-s=go]{margin-left:auto}}
.pn rect,.pn circle{fill:var(--panel);stroke:var(--muted);stroke-width:1.5}
.pn text{fill:var(--ink);font-family:var(--mono);font-size:15px;font-weight:600;text-anchor:middle;dominant-baseline:central}
.pn .sub{font-size:13px;font-weight:600;fill:var(--ink);stroke:var(--panel);stroke-width:5px;paint-order:stroke}
.pn .dot{fill:var(--ink);stroke:none}
.pn.sm text{font-size:12.5px}
.pn.bar rect{fill:var(--t-bg);stroke:var(--t-ink)}
.pn.look rect,.pn.look circle:not(.dot){fill:var(--hl);stroke:var(--hl-line);stroke-width:2.5}
.pn.swap rect,.pn.swap circle:not(.dot){fill:var(--bad-soft);stroke:var(--bad);stroke-width:2.5}
.pn.done rect,.pn.done circle:not(.dot){fill:var(--ok-soft);stroke:var(--ok);stroke-width:2}
.pn.new rect,.pn.new circle:not(.dot){fill:var(--accent);stroke:var(--accent)}.pn.new:not(.bar) text{fill:var(--accent-ink)}.pn.new .dot{fill:var(--accent-ink)}
.pn.dim{opacity:.32}
.pn.free rect{fill:none;stroke-dasharray:4 4}
.pn.cup rect{fill:none;stroke:var(--line);stroke-width:2}
.pn.lab rect{fill:none;stroke:none}.pn.lab text{font-size:13px;font-weight:600;fill:var(--muted);font-family:var(--sans)}
.pn.tag text{font-size:13px;font-weight:700;fill:var(--accent);font-family:var(--sans)}
.pn.left text{text-anchor:start}
.pe{fill:none;stroke:var(--muted);stroke-width:1.8}
.pe.look{stroke:var(--hl-line);stroke-width:3.5}.pe.done{stroke:var(--ok);stroke-width:3}.pe.new{stroke:var(--accent);stroke-width:2.8}.pe.dim{opacity:.3}.pe.cut{stroke:var(--bad);stroke-dasharray:4 5}
.pet{fill:var(--ink);font:600 13px var(--mono);text-anchor:middle;dominant-baseline:central;paint-order:stroke;stroke:var(--panel);stroke-width:5px}
@media(prefers-reduced-motion:no-preference){.pn.in{animation:pn-in .3s ease-out}@keyframes pn-in{from{opacity:0}}}
`;
  const st = document.createElement("style"); st.id = "play-css"; st.textContent = css; document.head.appendChild(st);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const B = (x) => `<b>${esc(x)}</b>`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const times = (n, w = "time") => `${n} ${w}${n === 1 ? "" : "s"}`;

  /* ---------- drawing ---------- */
  let uid = 0;
  function Stage(host) {
    const id = "pa" + ++uid;
    const mk = (k, c) => `<marker id="${id}${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:${c}"/></marker>`;
    host.innerHTML = `<svg role="img" aria-label="Picture of the data"><defs>${mk("", "var(--muted)")}${mk("look", "var(--hl-line)")}${mk("new", "var(--accent)")}${mk("done", "var(--ok)")}${mk("cut", "var(--bad)")}</defs><g class="ge"></g><g class="gn"></g></svg>`;
    const svg = host.firstChild, ge = svg.querySelector(".ge"), gn = svg.querySelector(".gn"), NS = "http://www.w3.org/2000/svg";
    let pos = {}, els = {}, raf = 0, timer = 0;
    const inner = (n) => {
      const w = n.w, h = n.h;
      if (n.k === "circ") return `<circle r="${n.r}"/><text>${esc(n.t)}</text>${n.sub !== undefined ? `<text class="sub" y="${n.r + 11}">${esc(n.sub)}</text>` : ""}`;
      if (n.k === "text") return `<text>${esc(n.t)}</text>`;
      if (n.k === "node") { // linked-list node: data | next (prev | data | next when n.dbl)
        const d = 22, l = n.dbl ? d : 0, cx = (l - d) / 2;
        return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7"/><path d="M${w / 2 - d},${-h / 2}V${h / 2}${n.dbl ? `M${-w / 2 + d},${-h / 2}V${h / 2}` : ""}" stroke="var(--muted)" stroke-width="1.2"/><text x="${cx}">${esc(n.t)}</text><circle class="dot" cx="${w / 2 - d / 2}" r="3.5"/>${n.dbl ? `<circle class="dot" cx="${-w / 2 + d / 2}" r="3.5"/>` : ""}`;
      }
      if (n.k === "bar") return `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="4"/><text y="${-h - 11}">${esc(n.t)}</text>`;
      return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6"/><text${n.cls && n.cls.includes("left") ? ` x="${-w / 2 + 12}"` : ""}>${esc(n.t === undefined ? "" : n.t)}</text>`;
    };
    const path = (e, a, b, A, C) => {
      const k = e.k || "line";
      if (k === "line") { // between two circles
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, ra = A.r || 0, rb = (C.r || 0) + (e.dir ? 3 : 0);
        return `M${a.x + dx / d * ra},${a.y + dy / d * ra} L${b.x - dx / d * rb},${b.y - dy / d * rb}`;
      }
      const off = e.off || 0, tw = C.w || 0;
      if (k === "prev") return `M${a.x - A.w / 2 + 11},${a.y + off} L${b.x + tw / 2 + 3},${b.y + off}`;
      const x1 = a.x + A.w / 2 - 11, y1 = a.y + off;
      if (k === "loop") { const y = a.y + 44; return `M${x1},${y1 + 4} V${y} H${b.x} V${b.y + C.h / 2 + 3}`; }
      if (k === "wrap") { const ym = (a.y + b.y) / 2 - 4, xr = a.x + A.w / 2 + 8, xl = b.x - tw / 2 - 14; return `M${e.both ? a.x + A.w / 2 + 3 : x1},${y1} H${e.both ? xr + 8 : xr} V${ym} H${xl} V${b.y} H${b.x - tw / 2 - 3}`; }
      if (Math.abs(a.y - b.y) > 20) return `M${x1},${y1} L${b.x - (b.x > a.x ? tw / 4 : 0)},${b.y + (b.y > a.y ? -1 : 1) * ((C.h || 16) / 2 + 3)}`;
      if (b.x < a.x) { const y = a.y - 32; return `M${x1},${y1} V${y} H${b.x} V${b.y - C.h / 2 - 3}`; }
      return `M${x1},${y1} L${b.x - tw / 2 - 3},${b.y + off}`;
    };
    const paint = (sc, at) => {
      const by = {}; sc.n.forEach((n) => { by[n.id] = n; const p = at[n.id]; els[n.id].setAttribute("transform", `translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`); });
      ge.innerHTML = (sc.e || []).filter((e) => by[e.a] && by[e.b]).map((e) => {
        const a = at[e.a], b = at[e.b], m = ["look", "new", "done", "cut"].find((c) => (e.cls || "").includes(c)) || "";
        const lx = a.x + (b.x - a.x) * .5, ly = a.y + (b.y - a.y) * .5;
        return `<path class="pe ${e.cls || ""}" d="${path(e, a, b, by[e.a], by[e.b])}"${e.dir || (e.k && e.k !== "line") ? ` marker-end="url(#${id}${m})"${e.both ? ` marker-start="url(#${id}${m})"` : ""}` : ""}/>${e.t !== undefined ? `<text class="pet" x="${lx}" y="${ly}">${esc(e.t)}</text>` : ""}`;
      }).join("");
    };
    return {
      show(sc, W, H, dur) {
        cancelAnimationFrame(raf); clearTimeout(timer);
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = H + "px";
        const from = {}, to = {}, keep = {};
        sc.n.forEach((n) => {
          let g = els[n.id];
          if (!g) { g = document.createElementNS(NS, "g"); els[n.id] = g; }
          gn.appendChild(g); keep[n.id] = 1;
          const cls = `pn ${n.k === "bar" ? "bar " : ""}${n.cls || ""}${pos[n.id] ? "" : " in"}`;
          if (g.getAttribute("class") !== cls) g.setAttribute("class", cls);
          const h = inner(n); if (g._h !== h) { g.innerHTML = h; g._h = h; }
          to[n.id] = { x: n.x, y: n.y }; from[n.id] = pos[n.id] || to[n.id];
        });
        Object.keys(els).forEach((k) => { if (!keep[k]) { els[k].remove(); delete els[k]; } });
        pos = to;
        if (!dur || reduced.matches || document.hidden) { paint(sc, to); return; }
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, Math.max(0, (t - t0) / dur)), q = 1 - Math.pow(1 - p, 3), at = {};
          for (const k in to) at[k] = { x: from[k].x + (to[k].x - from[k].x) * q, y: from[k].y + (to[k].y - from[k].y) * q };
          paint(sc, at); if (p < 1) raf = requestAnimationFrame(tick);
        };
        paint(sc, from); raf = requestAnimationFrame(tick);
        timer = setTimeout(() => { cancelAnimationFrame(raf); paint(sc, to); }, dur + 120); // a page in the background gets no animation frames
      },
    };
  }

  /* ---------- the widget ---------- */
  const PLAY = {};
  window.PLAY = PLAY;
  const readArgs = (host, o, bad) => {
    const v = {};
    for (const a of o.args || []) {
      const el = [...host.querySelectorAll("[data-n]")].find((x) => x.dataset.n === a.n), t = el.value.trim();
      if (a.kind === "int") { if (!/^-?\d{1,3}$/.test(t)) { bad(`Type a whole number from -999 to 999 in <b>${esc(a.n)}</b>, for example ${a.def}.`); el.focus(); return null; } v[a.n] = +t; }
      else if (a.kind === "list") {
        const p = t.split(/[\s,]+/).filter(Boolean);
        if (p.length < (a.min || 1) || p.length > 8 || p.some((x) => !/^\d{1,2}$/.test(x))) { bad(`Type ${a.min || 1} to 8 numbers from 0 to 99, for example <b>${esc(a.def)}</b>.`); el.focus(); return null; }
        v[a.n] = p.map(Number);
      } else if (a.kind === "name") { if (!t || t.length > 5) { bad(`Type a short name in <b>${esc(a.n)}</b> (up to 5 letters).`); el.focus(); return null; } v[a.n] = t; } else v[a.n] = t;
    }
    return v;
  };
  const field = (a) => `${esc(a.n)}${a.kind === "pick" ? `<select data-n="${esc(a.n)}">${a.of.map((v) => `<option>${esc(v)}</option>`).join("")}</select>` : `<input data-n="${esc(a.n)}" data-k="${a.kind}" value="${esc(a.def)}" autocomplete="off" spellcheck="false"${a.kind === "int" ? ' inputmode="numeric"' : ""}>`}`;

  /* It looks and works like the "Picture it" box.
     One bar at the bottom, one main button, always in the same place: Start, then Next, then Do another.
     The choices are there only while you choose. Back, the dots and Next are there only while you step.
     An operation with one picture (op.one = the word on the button) shows its result at once, and the choices stay. */
  const LONG = 12, WAIT = 1300; // more parts than LONG: a slider and a small Play button in place of the dots
  window.makePlay = function (host, b) {
    const K = PLAY[b.kind], opt = b.opt || {}, plans = { ...(K.plan || {}), ...(opt.circ && K.planCirc ? K.planCirc : {}) }, mis = b.missions || [];
    let S = K.init(opt), res = null, one = null, at = 0, last = null, moved = false, err = "", timer = 0;
    const ops = K.ops(opt, S), uid = "ps" + Math.random().toString(36).slice(2, 8), args = [];
    let cur = ops[0];
    ops.forEach((o) => (o.args || []).forEach((a) => { if (!args.some((x) => x.n === a.n)) args.push(a); }));
    const anyPlan = ops.some((o) => plans[o.id]), menu = ops.length > 4 || ops.map((o) => o.label).join("").length > 40;
    const chooser = ops.length < 2 ? "" : menu ? `<label class="ps-f"><select name="${uid}" aria-label="What do you want to do?">${ops.map((o) => `<option value="${o.id}">${esc(o.label)}</option>`).join("")}</select></label>`
      : `<div class="ps-seg" role="radiogroup" aria-label="What do you want to do?">${ops.map((o, i) => `<label><input type="radio" name="${uid}" value="${o.id}"${i ? "" : " checked"}><span>${esc(o.label)}</span></label>`).join("")}</div>`;
    host.innerHTML = `<div class="pl ps">
      <div><div class="vz-head ps-head"><span class="vz-k"></span><span class="pl-count"></span></div><p class="vz-t"></p><p class="vz-say" aria-live="polite"></p></div>
      <div class="pl-stage"></div>
      ${K.legend ? `<div class="pl-legend">${K.legend.map(([c, t]) => `<span><i class="${c}"></i>${esc(t)}</span>`).join("")}</div>` : ""}
      <div class="vz-nav ps-nav"><button type="button" class="btn" data-s="left"></button>
        <div class="ps-mid"><div class="ps-pick">${chooser}${args.map((a) => `<label class="ps-f" data-f="${esc(a.n)}">${field(a)}</label>`).join("")}</div><div class="vz-dots"></div></div>
        <button type="button" class="btn primary" data-s="go"></button></div>
      ${anyPlan || mis.length ? `<div class="pl-low${anyPlan && mis.length ? " two" : ""}">${anyPlan ? `<div><p class="pl-h">The steps in words</p><ol class="pl-plan"></ol></div>` : ""}
      ${mis.length ? `<div><p class="pl-h">Can you do this?</p><ul class="pl-mis">${mis.map((m) => `<li><span aria-hidden="true"></span><span>${m.t}</span></li>`).join("")}</ul></div>` : ""}</div>` : ""}</div>`;
    const $ = (q) => host.querySelector(q), box = $(".pl-stage"), stage = Stage(box), say = $(".vz-say"), planEl = $(".pl-plan"), left = $("[data-s=left]"), go = $("[data-s=go]"), pick = $(".ps-pick"), dots = $(".vz-dots");
    const titleOf = (o, v) => [o.label, ...(o.args || []).map((a) => (a.kind === "list" ? v[a.n].join(" ") : `${a.n} ${v[a.n]}`))].join(", ").replace(", ", ": ");
    const fields = (o) => host.querySelectorAll("[data-f]").forEach((el) => { el.hidden = !(o.args || []).some((a) => a.n === el.dataset.f); });
    const inputs = () => [...host.querySelectorAll("[data-n]")];
    const drawPlan = () => { if (planEl && plans[cur.id]) planEl.innerHTML = plans[cur.id].map((t) => `<li>${t}</li>`).join(""); };
    const setOp = (o) => { cur = o; const el = host.querySelector(menu ? `select[name=${uid}]` : `[name=${uid}][value="${o.id}"]`); if (el) { if (menu) el.value = o.id; else el.checked = true; } drawPlan(); };
    const drawDots = () => { // once for every operation, so that you can drag the slider
      const n = res.frames.length;
      dots.innerHTML = n > LONG ? `<button type="button" class="btn ps-play" data-s="play"></button><input type="range" class="ps-range" min="0" max="${n - 1}" value="0" aria-label="Go to a part"><span class="ps-of"></span>`
        : res.frames.map((x, i) => `<button type="button" class="vz-dot" data-i="${i}" aria-label="Part ${i + 1} of ${n}"></button>`).join("");
    };
    const check = (r) => { mis.forEach((m, i) => { let ok = false; try { ok = m.ok({ op: last.op, a: last.a, S, st: r.stats || {} }); } catch (e) { ok = false; } if (ok) { const li = host.querySelectorAll(".pl-mis li")[i]; li.classList.add("ok"); li.firstChild.textContent = "✓"; } }); };
    // Room for the longest text and the tallest picture: nothing jumps while you step.
    let big = { w: 0 }; // the most room so far: it never gets smaller while the width is the same
    const room = (fr, W) => {
      if (big.w !== W) big = { w: W };
      const keep = (k, v) => (big[k] = Math.max(big[k] || 0, v));
      const most = (el, list) => { const was = el.innerHTML; let m = 0; el.style.minHeight = ""; list.forEach((t) => { el.innerHTML = t; m = Math.max(m, el.offsetHeight); }); el.innerHTML = was; el.style.minHeight = keep(el.className.split(" ")[0], m) + "px"; };
      most(say, fr.map((x) => x.say)); most($(".vz-t"), fr.map((x) => esc(x.title || "")));
      const mid = $(".ps-mid"); let m = 0; mid.style.minHeight = ""; ops.forEach((o) => { fields(o); m = Math.max(m, pick.offsetHeight); }); mid.style.minHeight = m + "px";
      return keep("pic", Math.max(...fr.map((x) => x.scene(W).h)));
    };
    const tryOut = (o) => { const v = {}; (o.args || []).forEach((a) => { v[a.n] = a.kind === "int" ? +a.def : a.kind === "list" ? a.def.split(" ").map(Number) : a.kind === "pick" ? a.of[0] : a.def; }); return K.run(S, o.id, v, opt).frames.map((f) => ({ ...f, title: titleOf(o, v) })); };
    const idle = () => ({ say: typeof K.hello === "function" ? K.hello(opt, S) : K.hello, scene: (w) => K.look(S, opt, w) });
    let space = null; // the room of the first operation, kept while you choose
    const paint = (move) => {
      const W = Math.max(260, Math.floor(box.clientWidth) || 640), n = res ? res.frames.length : 0, f = res ? res.frames[at] : one || idle();
      if (!space || space.w !== W || space.r !== res) {
        let fr = res ? res.frames.map((x) => ({ ...x, title: res.title })) : [f];
        if (!res && !space) fr = [f, ...ops.flatMap(tryOut)];
        else if (!res) fr = space.fr;
        space = { w: W, r: res, fr, h: room(fr, W) };
      }
      const sc = f.scene(W); stage.show(sc, W, Math.max(space.h, sc.h), move ? 380 : 0);
      $(".vz-k").textContent = res ? `Part ${at + 1} of ${n}` : "Your turn";
      $(".vz-t").textContent = res ? res.title : one ? one.title : ops.length > 1 ? "What do you want to do?" : cur.label;
      say.className = "vz-say" + (err || f.bad ? " bad" : ""); say.innerHTML = err || f.say; say.setAttribute("aria-live", timer ? "off" : "polite");
      $(".pl-count").textContent = f.count || "\u00a0";
      if (planEl) [...planEl.children].forEach((li, i) => li.classList.toggle("on", !!res && f.on === i));
      const end = res && at === n - 1;
      pick.classList.toggle("off", !!res); dots.classList.toggle("off", !res);
      if (res && n > LONG) { const p = $(".ps-play"); p.innerHTML = `${Site.RUN_ICON[timer ? "pause" : "play"]} ${timer ? "Pause" : "Play"}`; $(".ps-range").value = at; $(".ps-of").textContent = `${at + 1} / ${n}`; } else if (res) [...dots.children].forEach((d, i) => { d.className = `vz-dot${i === at ? " on" : i <= res.seen ? " seen" : ""}`; });
      left.innerHTML = res ? "← Back" : "↺ Reset"; left.classList.toggle("off", !res && !moved);
      go.innerHTML = !res ? cur.one || "Start →" : end ? "Do another ↺" : "Next →";
      fields(cur);
      if (end && !res.told) { res.told = true; check(res); }
    };
    const stop = () => { clearTimeout(timer); timer = 0; };
    const show = (i) => { at = i; res.seen = Math.max(res.seen, i); paint(true); };
    const play = () => { timer = setTimeout(() => { if (!host.isConnected || !res) return stop(); if (at + 2 >= res.frames.length) stop(); else play(); show(Math.min(at + 1, res.frames.length - 1)); }, WAIT); };
    const choose = () => { stop(); res = null; at = 0; paint(true); };
    const start = () => {
      err = ""; const v = readArgs(host, cur, (t) => { err = t; one = null; paint(); }); if (!v) return;
      const title = titleOf(cur, v), r = K.run(S, cur.id, v, opt); last = { op: cur.id, a: v }; one = null;
      if (r.frames.length === 1) {
        const f = r.frames[0]; if (f.bad) err = f.say; else one = { ...f, title };
        if (r.S !== undefined) { S = r.S; moved = true; }
        if (r.set) { inputs().forEach((el) => { if (r.set[el.dataset.n] !== undefined) el.value = r.set[el.dataset.n]; }); setOp(ops[0]); }
        check(r); paint(true); return;
      }
      r.was = S; r.wasMoved = moved; if (r.S !== undefined) { S = r.S; moved = true; }
      res = r; r.title = title; r.seen = 0; drawDots(); show(0);
    };
    host.addEventListener("click", (e) => {
      const d = e.target.closest("[data-i]"), t = e.target.closest("[data-s]");
      if (d) { show(+d.dataset.i); return; }
      if (!t) return;
      if (t.dataset.s === "play") { if (timer) { stop(); paint(); } else { if (at >= res.frames.length - 1) at = 0; play(); paint(true); } return; }
      stop();
      if (t === go) { if (!res) start(); else if (at < res.frames.length - 1) show(at + 1); else choose(); return; }
      if (!res) { S = K.init(opt); moved = false; err = ""; one = null; inputs().forEach((el) => { const a = args.find((x) => x.n === el.dataset.n); if (a.kind !== "pick") el.value = a.def; }); go.focus(); paint(true); } else if (at) show(at - 1); else { S = res.was; moved = res.wasMoved; choose(); }
    });
    host.addEventListener("input", (e) => { if (e.target.type === "range") { stop(); show(+e.target.value); } });
    host.addEventListener("change", (e) => { if (e.target.name === uid) { setOp(ops.find((o) => o.id === e.target.value)); err = ""; one = null; paint(); } });
    host.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.dataset.n && e.target.tagName === "INPUT") { e.preventDefault(); start(); } });
    let w = 0; new ResizeObserver(() => { if (box.clientWidth !== w) { w = box.clientWidth; setTimeout(() => paint()); } }).observe(box);
    drawPlan(); paint();
  };

  /* ---------- small helpers for pictures ---------- */
  const row = (W, n, max = 64, gap = 0, pad = 14) => { const w = Math.min(max, (W - 2 * pad - gap * (n - 1)) / Math.max(1, n)), x0 = (W - (w * n + gap * (n - 1))) / 2 + w / 2; return { w, x: (i) => x0 + i * (w + gap) }; };
  const lab = (id, x, y, t, cls = "lab") => ({ id, k: "text", x, y, t, cls });
  const tagsAt = (list) => { const c = {}; return list.filter((t) => t.x !== undefined).map((t) => { const k = Math.round(t.x) + "," + Math.round(t.y); c[k] = (c[k] || 0) + 1; return { id: "tag-" + t.id, k: "text", x: t.x, y: t.y - (c[k] - 1) * 15, t: t.id, cls: "tag" }; }); };
  const shuffled = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const someNums = (n) => shuffled(Array.from({ length: 90 }, (_, i) => i + 5)).slice(0, n);

  /* ---------- sorting ---------- */
  const bars = (items, cls, tags) => (W) => {
    const n = items.length, r = row(W, n, 70, 8), base = 186, mx = Math.max(10, ...items.map((x) => x.v));
    const nn = items.map((x, i) => ({ id: "b" + x.id, k: "bar", x: r.x(i), y: base, w: r.w, h: 14 + x.v / mx * 100, t: x.v, cls: cls(i) }));
    items.forEach((x, i) => nn.push(lab("i" + i, r.x(i), base + 14, i)));
    tagsAt((tags || []).filter((t) => t.i >= 0 && t.i < n).map((t) => ({ id: t.t, x: r.x(t.i), y: base + 32 }))).forEach((t, i) => nn.push({ ...t, y: base + 32 }));
    return { h: 234, n: nn };
  };
  function sortFrames(algo, vals) {
    let a = vals.map((v, i) => ({ v, id: i })), c = 0, s = 0; const F = [], n = a.length, W2 = algo === "insertion" ? "moves" : "swaps";
    const push = (say, on, cls, tags) => F.push({ say, on, count: `comparisons ${c}   ${W2} ${s}`, scene: bars(a.slice(), cls, tags) });
    const swap = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; s++; };
    if (algo === "bubble") {
      push("Round 1 starts at the left. Every round compares neighbours.", 0, () => "");
      for (let end = n - 1; end > 0; end--) {
        const fin = (i) => (i > end ? "done" : "");
        for (let j = 0; j < end; j++) {
          c++; const x = a[j].v, y = a[j + 1].v;
          push(`Compare ${B(x)} and ${B(y)}. ${x > y ? "The left one is bigger: swap them." : "They are in the right order: do nothing."}`, 0, (i) => (i === j || i === j + 1 ? "look" : fin(i)));
          if (x > y) { swap(j, j + 1); push(`Swapped. ${B(x)} moves one place to the right.`, 1, (i) => (i === j || i === j + 1 ? "swap" : fin(i))); }
        }
        push(`End of the round. The biggest number of the unsorted part, ${B(a[end].v)}, is now in its final place.`, 2, (i) => (i >= end ? "done" : ""));
      }
    } else if (algo === "selection") {
      push("The sorted part is empty. Look for the smallest number.", 0, () => "");
      for (let k = 0; k < n - 1; k++) {
        let m = k; const f = (i) => (i < k ? "done" : "");
        push(`Place ${B(k)} is next. For now, say that ${B(a[k].v)} is the smallest.`, 0, (i) => (i === k ? "new" : f(i)), [{ t: "smallest", i: m }]);
        for (let j = k + 1; j < n; j++) {
          c++; const less = a[j].v < a[m].v, old = a[m].v; if (less) m = j;
          push(less ? `${B(a[j].v)} is smaller than ${B(old)}. Remember this place.` : `${B(a[j].v)} is not smaller than ${B(old)}. Go on.`, 1, (i) => (i === m ? "new" : i === j ? "look" : f(i)), [{ t: "smallest", i: m }]);
        }
        const v = a[m].v; if (m !== k) swap(k, m);
        push(m !== k ? `The round is over. Swap the smallest, ${B(v)}, into place ${B(k)}. Only one swap in the whole round.` : `${B(v)} is already in place ${B(k)}. No swap.`, 2, (i) => (i === k || (i === m && m !== k) ? "swap" : f(i)));
      }
      push("Only one number is left. It is the biggest, so it is in the right place.", 3, () => "done");
    } else {
      push(`One card alone is always sorted: ${B(a[0].v)}.`, 0, (i) => (i === 0 ? "done" : ""));
      for (let k = 1; k < n; k++) {
        const v = a[k].v; let j = k;
        push(`Take the next number, ${B(v)}. Where does it belong in the sorted part?`, 0, (i) => (i === k ? "new" : i < k ? "done" : ""), [{ t: "take", i: k }]);
        while (j > 0) {
          c++; const l = a[j - 1].v;
          if (l <= v) { push(`${B(l)} is not bigger than ${B(v)}. Stop: this is the place.`, 2, (i) => (i === j ? "new" : i === j - 1 ? "look" : i <= k ? "done" : "")); break; }
          push(`${B(l)} is bigger than ${B(v)}. It must move one place to the right.`, 1, (i) => (i === j ? "new" : i === j - 1 ? "look" : i <= k ? "done" : ""));
          swap(j - 1, j); j--;
          push(`${B(l)} moved. ${B(v)} looks at its next neighbour${j ? "" : ", but there is none: it is at the front"}.`, 1, (i) => (i === j ? "new" : i === j + 1 ? "swap" : i <= k ? "done" : ""));
        }
      }
    }
    push(`Sorted. ${times(c, "comparison")}, ${times(s, W2.slice(0, -1))}.`, -1, () => "done");
    return { frames: F, stats: { c, s }, S: vals };
  }
  PLAY.sort = {
    init: (o) => (o.nums || [50, 20, 90, 30, 70]).slice(),
    ops: (o, S) => [{ id: "go", label: "Sort", args: [{ n: "numbers", kind: "list", def: S.join(" "), min: 2 }] }, { id: "mix", label: "New numbers", one: "Make" }, { id: "rev", label: "Big to small", one: "Make" }, { id: "asc", label: "Already sorted", one: "Make" }],
    legend: [["look", "comparing"], ["swap", "just moved"], ["new", "holding / smallest so far"], ["done", "sorted part"]],
    hello: "Press <b>Start</b> to see every step. Or type your own numbers first.",
    look: (S, o, W) => bars(S.map((v, i) => ({ v, id: i })), () => "")(W),
    run(S, op, a, o) {
      if (op === "go") { const r = sortFrames(o.algo, a.numbers), was = a.numbers; r.stats.was = was; return r; }
      const v = op === "mix" ? someNums(6) : S.slice().sort((x, y) => (op === "rev" ? y - x : x - y));
      return { S: v, set: { numbers: v.join(" ") }, frames: [{ say: op === "mix" ? "New numbers. Press <b>Start</b> to sort them." : op === "rev" ? "Now the biggest number is first. Press <b>Start</b> and watch the counters." : "This list is sorted already. Press <b>Start</b>. Does the computer notice?", scene: bars(v.map((x, i) => ({ v: x, id: i })), () => "") }] };
    },
  };
  PLAY.bubble = { ...PLAY.sort, plan: { go: ["Compare two neighbours.", "The left one is bigger: swap them. Then go one place to the right.", "At the end of the round, the biggest number is in its place. Start the next round, one place shorter."] } };
  PLAY.selection = { ...PLAY.sort, plan: { go: ["Say that the first unsorted number is the smallest.", "Walk through the rest. A smaller number becomes the new smallest.", "Swap the smallest into the first unsorted place.", "Do this again until one number is left."] } };
  PLAY.insertion = { ...PLAY.sort, plan: { go: ["Take the first number of the unsorted part.", "The number on its left is bigger: move that one to the right.", "The number on its left is not bigger (or there is none): put your number here."] } };

  /* merge sort: every item keeps its id, so you see it travel down and up */
  function mergeFrames(vals) {
    const n = vals.length, F = [], P = vals.map((v, i) => ({ id: i, v, d: 0, i })); let c = 0, deep = 0;
    const cuts = { 0: [] };
    (function plan(lo, hi, d) { deep = Math.max(deep, d); cuts[d] = cuts[d] || []; if (hi - lo < 2) return; const m = (lo + hi) >> 1; cuts[d + 1] = cuts[d + 1] || []; cuts[d + 1].push(m); plan(lo, m, d + 1); plan(m, hi, d + 1); })(0, n, 0);
    for (let d = 1; d <= deep; d++) cuts[d] = [...new Set([...(cuts[d - 1] || []), ...cuts[d]])];
    const push = (say, on, cl) => {
      const Q = P.map((p) => ({ ...p, cls: cl(p) }));
      F.push({ say, on, count: `comparisons ${c}`, scene: (W) => { const g = 10, cw = Math.min(56, (W - 28 - g * (n - 1)) / n), x0 = (W - cw * n - g * (n - 1)) / 2 + cw / 2; return { h: 44 + deep * 58 + 20, n: Q.map((p) => ({ id: "m" + p.id, k: "box", w: cw, h: 36, t: p.v, cls: p.cls, y: 30 + p.d * 58, x: x0 + p.i * cw + cuts[p.d].filter((k) => k <= p.i).length * g + (n - 1 - cuts[p.d].length) * g / 2 })) }; } });
    };
    const inn = (lo, hi) => (p) => p.i >= lo && p.i < hi;
    push(`Sort ${n} numbers. The idea: small problems are easy.`, 0, () => "");
    (function sort(lo, hi, d) {
      if (hi - lo < 2) { push(`Only one number: ${B(P.find((p) => p.i === lo).v)}. One number is always sorted. This is the <b>base case</b>.`, 1, (p) => (p.i === lo ? "done" : "")); return; }
      const m = (lo + hi) >> 1; P.filter(inn(lo, hi)).forEach((p) => { p.d = d + 1; });
      push(`Cut this part in the middle: ${m - lo} on the left, ${hi - m} on the right.`, 0, (p) => (inn(lo, hi)(p) ? "look" : ""));
      sort(lo, m, d + 1); sort(m, hi, d + 1);
      const at = (i) => P.find((p) => p.i === i && p.d === d + 1 && p.to === undefined), L = [], R = [];
      for (let i = lo; i < m; i++) L.push(at(i)); for (let i = m; i < hi; i++) R.push(at(i));
      const has = (p) => L.includes(p) || R.includes(p); let k = lo;
      push("Both halves are sorted. Now <b>merge</b> them: only look at the first number of each half.", 2, (p) => (p === L[0] || p === R[0] ? "look" : ""));
      const out = [];
      while (L.length || R.length) {
        let x, t;
        if (L.length && R.length) { c++; const l = L[0].v, r = R[0].v; x = l <= r ? L.shift() : R.shift(); t = `Compare ${B(l)} and ${B(r)}. ${B(x.v)} ${l === r ? "goes first (equal numbers: take the left one)" : "is smaller, so it goes first"}.`; } else { x = (L.length ? L : R).shift(); t = `One half is empty. ${B(x.v)} just moves up, without comparing.`; }
        out.push(x); x.to = k; x.d = d; x.i = k++;
        push(t, 3, (p) => (p === x ? "new" : out.includes(p) ? "done" : p === L[0] || p === R[0] ? "look" : has(p) ? "" : ""));
      }
      out.forEach((p) => { delete p.to; });
    })(0, n, 0);
    push(`Sorted with ${times(c, "comparison")}.`, -1, () => "done");
    return { frames: F, stats: { c }, S: vals };
  }
  PLAY.merge = {
    init: () => [50, 20, 90, 30, 70, 10, 80, 40],
    ops: (o, S) => [{ id: "go", label: "Merge sort", args: [{ n: "numbers", kind: "list", def: S.join(" "), min: 2 }] }, { id: "mix", label: "New numbers", one: "Make" }],
    legend: [["look", "looking at"], ["new", "moves up now"], ["done", "sorted"]],
    plan: { go: ["More than one number: cut the list in the middle, and sort each half in the same way.", "One number: it is sorted already. Stop cutting.", "Two sorted halves: compare their first numbers.", "Move the smaller one up. Do this until both halves are empty."] },
    hello: "Press <b>Start</b>. First the list falls apart, then it comes back together in order.",
    look: (S, o, W) => { const r = row(W, S.length, 56); return { h: 80, n: S.map((v, i) => ({ id: "m" + i, k: "box", x: r.x(i), y: 40, w: r.w, h: 36, t: v })) }; },
    run(S, op, a) { if (op === "go") return mergeFrames(a.numbers); const v = someNums(8); return { S: v, set: { numbers: v.join(" ") }, frames: [{ say: "New numbers. Press <b>Start</b> to sort them.", scene: (W) => PLAY.merge.look(v, {}, W) }] }; },
  };
  const COUNT = {
    bubble: (a) => { a = a.slice(); let c = 0; for (let e = a.length - 1; e > 0; e--) for (let j = 0; j < e; j++) { c++; if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]]; } return c; },
    selection: (a) => a.length * (a.length - 1) / 2,
    insertion: (a) => { a = a.slice(); let c = 0; for (let k = 1; k < a.length; k++) { const v = a[k]; let j = k; while (j > 0) { c++; if (a[j - 1] <= v) break; a[j] = a[j - 1]; j--; } a[j] = v; } return c; },
    merge: (a) => { let c = 0; const f = (x) => { if (x.length < 2) return x; const m = x.length >> 1, l = f(x.slice(0, m)), r = f(x.slice(m)), o = []; let i = 0, j = 0; while (i < l.length && j < r.length) { c++; o.push(l[i] <= r[j] ? l[i++] : r[j++]); } return o.concat(l.slice(i), r.slice(j)); }; f(a); return c; },
  };
  const raceScene = (S) => (W) => {
    const names = ["bubble", "selection", "insertion", "merge"], left = 86, mx = Math.max(...names.map((k) => S[k])), full = W - left - 78;
    const n = []; names.forEach((k, i) => { const w = Math.max(3, S[k] / mx * full), y = 34 + i * 46; n.push({ ...lab("rn" + k, 12, y, k), cls: "lab left" }, { id: "rb" + k, k: "box", x: left + w / 2, y, w, h: 26, t: "", cls: k === "merge" ? "done" : "bar" }, lab("rv" + k, left + w + 34, y, S[k].toLocaleString("en-US"))); });
    return { h: 206, n };
  };
  PLAY.race = {
    init: () => PLAY.race.make(8, "mixed"),
    make: (n, how) => { let a = Array.from({ length: n }, (_, i) => i); a = how === "sorted" ? a : how === "big to small" ? a.reverse() : a.map((x) => (x * 37 + 11) % 101 * 7 % 97); const o = { n, how }; for (const k in COUNT) o[k] = COUNT[k](a); return o; },
    ops: () => [{ id: "go", label: "Count the comparisons", one: "Count", args: [{ n: "how many numbers", kind: "pick", of: ["8", "16", "32", "64", "128", "1024"] }, { n: "the list is", kind: "pick", of: ["mixed", "sorted", "big to small"] }] }],
    hello: "The bars show how many <b>comparisons</b> each method needs. 8 mixed numbers: all four are close. Now make the list longer.",
    look: (S, o, W) => raceScene(S)(W),
    run(S, op, a) { const r = PLAY.race.make(+a["how many numbers"], a["the list is"]); const b = ["bubble", "selection", "insertion", "merge"].reduce((x, y) => (r[y] < r[x] ? y : x)); return { S: r, stats: { best: b, ...r }, frames: [{ say: `${B(r.n.toLocaleString("en-US"))} numbers, ${esc(r.how)}. The fewest comparisons: ${B(b)} with ${B(r[b].toLocaleString("en-US"))}.`, scene: raceScene(r) }] }; },
  };

  /* ---------- recursion: the calls that wait ---------- */
  PLAY.calls = {
    init: () => 4,
    ops: () => [{ id: "go", label: "Call total(n)", args: [{ n: "n", kind: "int", def: 4 }] }],
    legend: [["look", "running now"], ["", "waiting"], ["done", "gives its answer back"]],
    plan: { go: ["n is not 0: call the same function with a smaller number, and <b>wait</b>.", "n is 0: give back 0. Nothing more to call. This is the <b>base case</b>.", "The answer comes back. Add your own n and give the sum to the one who called you."] },
    hello: "<code>total(n)</code> adds n + (n - 1) + … + 1. Press <b>Start</b> and watch the calls pile up.",
    look: () => ({ h: 90, n: [lab("e", 140, 45, "no call yet")] }),
    run(S, op, a) {
      const n = a.n; if (n < 0 || n > 7) return { frames: [{ bad: true, say: n < 0 ? "With a negative n this function never reaches 0. It calls itself again and again until Python stops it with <b>RecursionError</b>. Choose 0 to 7." : "Choose a number from 0 to 7, so the picture fits.", scene: PLAY.calls.look }], stats: { neg: n < 0 } };
      const F = [], stk = []; let dep = 0;
      const push = (say, on) => { const s = stk.map((x) => ({ ...x })); F.push({ say, on, count: `calls waiting ${s.filter((x) => x.c === "").length}`, scene: (W) => { const w = Math.min(360, W - 24); return { h: 24 + (n + 1) * 42 + 8, n: s.map((x, i) => ({ id: "c" + x.n, k: "box", x: W / 2, y: 24 + (n + 1) * 42 - 26 - i * 42, w, h: 36, t: x.t, cls: x.c })) }; } }); };
      for (let k = n; k >= 0; k--) { if (stk.length) stk[stk.length - 1].c = ""; stk.push({ n: k, t: `total(${k})`, c: "look" }); push(k === n ? `Somebody calls ${B(`total(${k})`)}.` : `${B(`total(${k + 1})`)} needs ${B(`total(${k})`)} first. It waits, and a new call goes on top.`, k ? 0 : 1); if (k) stk[stk.length - 1].t = `total(${k}) = ${k} + ?`; }
      let v = 0; stk[stk.length - 1].t = "total(0) = 0"; stk[stk.length - 1].c = "done"; push("n is 0. This is the <b>base case</b>: no new call, the answer is 0.", 1);
      for (let k = 1; k <= n; k++) { stk.pop(); const o = v; v += k; const top = stk[stk.length - 1]; top.t = `total(${k}) = ${k} + ${o} = ${v}`; top.c = "done"; push(`${B(`total(${k - 1})`)} gave back ${B(o)}. Now ${B(`total(${k})`)} can finish: ${k} + ${o} = ${B(v)}.`, 2); }
      return { frames: F, stats: { v, n }, S: n };
    },
  };

  /* ---------- arrays ---------- */
  const cells = (items, cls, o = {}) => (W) => {
    const n = Math.max(items.length, o.n || 0), r = row(W, n, 64), y = 58, nn = [];
    for (let i = 0; i < n; i++) nn.push(lab("i" + i, r.x(i), y - 34, i), { id: "p" + i, k: "box", x: r.x(i), y, w: r.w, h: 44, t: "", cls: "free" });
    items.forEach((x, i) => { if (x) nn.push({ id: "a" + x.id, k: "box", x: r.x(i), y, w: r.w - 4, h: 40, t: x.v, cls: cls(i, x) }); });
    if (o.fl) nn.push({ id: "a" + o.fl.id, k: "box", x: r.x(Math.min(o.fl.i, n - 1)), y: y + 62, w: r.w - 4, h: 40, t: o.fl.v, cls: "new" });
    (o.tags || []).filter((t) => t.i >= 0 && t.i < n).forEach((t) => { const same = o.tags.filter((q) => q.i === t.i); nn.push(lab("tg" + t.t, r.x(t.i), y + 36 + same.indexOf(t) * 16, t.t, "tag")); });
    return { h: o.fl || o.tall ? 154 : 120, n: nn };
  };
  let nid = 100;
  const wrapv = (a) => a.map((v) => ({ v, id: nid++ }));
  PLAY.array = {
    init: () => wrapv([12, 35, 7, 48, 20]),
    ops: () => [{ id: "ins", label: "Insert", args: [{ n: "value", kind: "int", def: 99 }, { n: "index", kind: "int", def: 1 }] }, { id: "del", label: "Remove", args: [{ n: "index", kind: "int", def: 1 }] }, { id: "app", label: "Append", args: [{ n: "value", kind: "int", def: 99 }] }],
    legend: [["new", "new item"], ["swap", "moving one place"], ["", "stays"]],
    plan: { ins: ["Start at the <b>last</b> item. Move it one place to the right.", "Do the same with the next item on the left, until the place is free.", "Put the new item into the free place."], del: ["Take the item out. Now there is a hole.", "Every item behind the hole moves one place to the left, the first one first."], app: ["Put the item into the first free place at the end. Nobody has to move."] },
    hello: (o, S) => `${times(S.length, "item")} in a row of 8 places. Choose what to do, then count who has to move.`,
    look: (S, o, W) => cells(S, () => "", { n: 8, tall: 1 })(W),
    run(S, op, a) {
      let A = S.slice(), mv = 0; const F = [], len = A.length, push = (say, on, cls, o = {}) => F.push({ say, on, count: `moves ${mv}`, scene: cells(A.slice(), cls || (() => ""), { n: 8, tall: 1, ...o }) });
      const no = (t) => ({ frames: [{ say: t, bad: true, scene: cells(A.slice(), () => "", { n: 8, tall: 1 }) }] });
      if (op !== "del" && len >= 8) return no("All 8 places are full. A real list would move into a bigger array now. Remove something first.");
      if (op === "app") { a.index = len; }
      const i = a.index; if (i < 0 || i > (op === "del" ? len - 1 : len)) return no(`Choose an index from 0 to ${op === "del" ? len - 1 : len}.`);
      if (op === "del") {
        const x = A[i]; push(`Take out ${B(x.v)} at index ${i}.`, 0, (k) => (k === i ? "swap" : "")); A[i] = null; push("Now there is a hole. An array must not have holes.", 0);
        for (let k = i + 1; k < len; k++) { A[k - 1] = A[k]; A[k] = null; mv++; push(`${B(A[k - 1].v)} moves from index ${k} to ${k - 1}.`, 1, (q) => (q === k - 1 ? "swap" : "")); }
        A = A.filter(Boolean); push(`Done: ${times(mv, "move")}.${mv ? "" : " The last item can go without any move."}`, -1);
      } else {
        const x = { v: a.value, id: nid++ }; push(`${B(x.v)} wants to go to index ${i}.${i < len ? " Somebody sits there." : " This place is free."}`, 0, null, { fl: { ...x, i } });
        for (let k = len - 1; k >= i; k--) { A[k + 1] = A[k]; A[k] = null; mv++; push(`${B(A[k + 1].v)} moves from index ${k} to ${k + 1}.`, k === len - 1 ? 0 : 1, (q) => (q === k + 1 ? "swap" : ""), { fl: { ...x, i } }); }
        A[i] = x; push(`${B(x.v)} takes its place. ${times(mv, "move")}.`, op === "app" ? 0 : 2, (q) => (q === i ? "new" : ""));
      }
      return { frames: F, S: A, stats: { mv, len } };
    },
  };
  PLAY.search = {
    init: (o) => wrapv(o.nums || (o.only === "lin" ? [31, 8, 54, 17, 62, 5, 40, 23] : [5, 8, 17, 23, 31, 40, 54, 62])),
    ops: (o) => [{ id: "lin", label: "Linear search", args: [{ n: "look for", kind: "int", def: o.t || 40 }] }, { id: "bin", label: "Binary search", args: [{ n: "look for", kind: "int", def: o.t || 40 }] }].filter((x) => !o.only || x.id === o.only),
    legend: [["look", "looking here"], ["done", "found"], ["dim", "cannot be here"]],
    plan: { lin: ["Look at the first item.", "It is not the one: go to the next item.", "Found it: stop. Or nothing is left: it is not in the list."], bin: ["Look at the middle of what is left.", "The middle is too small: throw away the left half. Too big: throw away the right half.", "Found it: stop. Or nothing is left: it is not in the list."] },
    hello: "Type a number and press <b>Start</b>. Count the looks.",
    look: (S, o, W) => cells(S, () => "", { tall: 1 })(W),
    run(S, op, a) {
      const t = a["look for"], F = []; let n = 0, f = -1; const push = (say, on, cls, tags) => F.push({ say, on, count: `looks ${n}`, scene: cells(S, cls, { tags, tall: 1 }) });
      if (op === "lin") { for (let i = 0; i < S.length; i++) { n++; const ok = S[i].v === t; push(ok ? `Index ${i} holds ${B(t)}. Found after ${times(n, "look")}.` : `Index ${i} holds ${B(S[i].v)}. Not ${esc(t)}: go on.`, ok ? 2 : i ? 1 : 0, (k) => (k === i ? (ok ? "done" : "look") : k < i ? "dim" : "")); if (ok) { f = i; break; } } if (f < 0) push(`${B(t)} is not in the list. We had to look at all ${S.length} items to know that.`, 2, () => "dim"); } else {
        let lo = 0, hi = S.length - 1;
        while (lo <= hi) { const m = (lo + hi) >> 1, v = S[m].v, L = lo, H = hi; n++; const tg = [{ t: "low", i: lo }, { t: "mid", i: m }, { t: "high", i: hi }];
          push(`${H - L + 1} left. The middle is index ${m}: ${B(v)}.`, 0, (k) => (k === m ? "look" : k < L || k > H ? "dim" : ""), tg);
          if (v === t) { f = m; push(`${B(t)} is here. Found after ${times(n, "look")}.`, 2, (k) => (k === m ? "done" : "dim"), tg); break; }
          if (v < t) lo = m + 1; else hi = m - 1; const l2 = lo, h2 = hi;
          push(v < t ? `${B(v)} is too small. Everything on its left is even smaller: throw it away, and the middle too.` : `${B(v)} is too big. Everything on its right is even bigger: throw it away, and the middle too.`, 1, (k) => (k < l2 || k > h2 ? "dim" : ""), [{ t: "low", i: lo }, { t: "high", i: hi }]); }
        if (f < 0) push(`Nothing is left. ${B(t)} is not in the list. Only ${times(n, "look")}.`, 2, () => "dim");
      }
      return { frames: F, stats: { n, f } };
    },
  };

  /* ---------- hash table ---------- */
  const hashScene = (S, chain, o = {}) => (W) => {
    const N = S.length, nn = [], ee = [];
    if (!chain) { const r = row(W, N, 72), y = 92; S.forEach((x, i) => { nn.push(lab("i" + i, r.x(i), y - 34, i), { id: "p" + i, k: "box", x: r.x(i), y, w: r.w, h: 44, t: "", cls: (o.look === i && x === null ? "look " : "") + "free" }); if (x !== null) nn.push({ id: "k" + x, k: "box", x: r.x(i), y, w: r.w - 4, h: 40, t: x, cls: o.ok === i ? "done" : o.look === i ? "look" : "" }); }); if (o.fl !== undefined) nn.push({ id: "k" + o.fl, k: "box", x: r.x(o.at || 0), y: 28, w: r.w - 4, h: 34, t: o.fl, cls: "new" }); return { h: 132, n: nn }; }
    S.forEach((l, i) => { const y = 26 + i * 44; nn.push({ id: "p" + i, k: "box", x: 34, y, w: 44, h: 36, t: i, cls: o.look === i ? "look" : "free" }); l.forEach((x, j) => nn.push({ id: "k" + x, k: "box", x: 108 + j * 62, y, w: 48, h: 34, t: x, cls: o.hit === x ? "done" : o.see === x ? "look" : "" })); l.forEach((x, j) => ee.push({ a: j ? "k" + l[j - 1] : "p" + i, b: "k" + x, k: "next" })); });
    if (o.fl !== undefined) nn.push({ id: "k" + o.fl, k: "box", x: W - 40, y: 26 + (o.at || 0) * 44, w: 48, h: 34, t: o.fl, cls: "new" });
    return { h: 26 + N * 44, n: nn, e: ee };
  };
  PLAY.hash = {
    init: (o) => (o.chain ? [[30], [], [12], [], []] : [null, 15, null, null, null, null, 6]),
    ops: () => [{ id: "put", label: "Put in", args: [{ n: "key", kind: "int", def: 22 }] }, { id: "find", label: "Find", args: [{ n: "key", kind: "int", def: 22 }] }],
    legend: [["new", "the key"], ["look", "looking here"], ["done", "found / put here"]],
    hello: (o) => (o.chain ? "5 buckets, and every bucket is a list. Put in 22, then 7." : "7 buckets. Put in 22 (it wants bucket 1), then 13 (it wants bucket 6)."),
    look: (S, o, W) => hashScene(S, o.chain)(W),
    run(S, op, a, o) {
      const N = S.length, k = a.key, F = []; if (k < 0) return { frames: [{ bad: true, say: "Use a key from 0 to 999.", scene: hashScene(S, o.chain) }] };
      const h = k % N, T = S.map((x) => (Array.isArray(x) ? x.slice() : x)); let looks = 0, res = null;
      const push = (say, x) => { const s = T.map((q) => (Array.isArray(q) ? q.slice() : q)); F.push({ say, count: `looks ${looks}`, scene: hashScene(s, o.chain, x) }); };
      const inT = T.flat().includes(k); const fl = inT ? {} : { fl: k };
      push(`Which bucket? ${k} % ${N} = ${B(h)}. Go straight to bucket ${h}.`, { ...fl, at: h, look: h });
      if (o.chain) {
        for (const x of T[h]) { looks++; push(x === k ? `${B(k)} is in this list.` : `Bucket ${h} has ${B(x)}. Not the same key.`, { ...fl, at: h, look: h, see: x }); if (x === k) { res = true; break; } }
        if (op === "find") push(res ? `Found after ${times(looks, "look")}. The other buckets did not matter.` : `End of the list in bucket ${h}. ${B(k)} is not in the table.`, res ? { hit: k } : { look: h });
        else if (res) push(`${B(k)} is in the table already. Nothing to do.`, { hit: k });
        else if (T[h].length > 3) return { frames: [{ bad: true, say: `Bucket ${h} already has 4 keys. It could hold more, but the picture is full. Try a key for another bucket.`, scene: hashScene(T, 1) }] };
        else { const col = T[h].length > 0; T[h].push(k); push(col ? `<b>Collision</b>, but no problem: ${B(k)} joins the list in bucket ${h}.` : `Bucket ${h} was empty. ${B(k)} is the first in its list.`, { hit: k }); }
      } else {
        let i = h; for (let c = 0; c < N; c++) { looks++;
          if (T[i] === k) { res = i; push(op === "find" ? `Bucket ${i} holds ${B(k)}. Found after ${times(looks, "look")}.` : `${B(k)} is in the table already.`, { ok: i }); break; }
          if (T[i] === null) { res = -1; if (op === "find") push(`Bucket ${i} is <b>empty</b>. ${B(k)} would be here at the latest, so it is not in the table. Stop.`, { look: i }); else { T[i] = k; push(i === h ? `Bucket ${i} is free. ${B(k)} goes in.` : `Bucket ${i} is free. ${B(k)} goes in, ${times((i - h + N) % N, "step")} away from its own bucket.`, { ok: i }); } break; }
          const nx = (i + 1) % N; push(`Bucket ${i} holds ${B(T[i])}${c ? "" : ": a <b>collision</b>"}. Walk to ${nx ? "the next bucket" : "bucket 0, because this was the last one"}.`, { ...fl, at: i, look: i }); i = nx; }
        if (res === null) push(op === "find" ? `We looked in all ${N} buckets. ${B(k)} is not here.` : "All buckets are taken. The table is <b>full</b>.", {});
      }
      return { frames: F, S: T, stats: { looks, h, k, full: !o.chain && T.every((x) => x !== null), chain: o.chain ? Math.max(...T.map((l) => l.length)) : 0 } };
    },
  };

  /* ---------- linked lists ---------- */
  // S = [{ id, v }]. o: { dbl, circ }. x: { cls: {id: class}, tags: [[text, id]], fl: {id, v, i, next, prev}, cut: [ids whose arrow is cut], skip: { id: nextId }, ecls: { id: class } }
  const listScene = (S, o = {}, x = {}) => (W) => {
    const w = o.dbl ? 88 : 72, step = w + 30, per = Math.max(2, Math.floor((W - 34) / step)), n = [], e = [], P = {};
    const total = S.length + (o.circ ? 0 : 1), rows = Math.max(1, Math.ceil(total / per)), x0 = Math.max(24, (W - per * step + 30) / 2) + w / 2;
    const pos = (i) => ({ x: x0 + (i % per) * step, y: 62 + Math.floor(i / per) * 118, r: Math.floor(i / per) });
    S.forEach((s, i) => { P[s.id] = pos(i); n.push({ id: s.id, k: "node", ...P[s.id], w, h: 40, t: s.v, dbl: o.dbl, cls: (x.cls || {})[s.id] || "" }); });
    if (!o.circ) { P.none = pos(S.length); n.push({ id: "none", k: "text", ...P.none, w: 44, h: 20, t: "None", cls: "lab" }); }
    if (x.fl) { const i = x.fl.i, p = pos(Math.min(i, total)), q = i % per ? { x: p.x - step / 2, y: p.y + 60 } : { x: p.x, y: p.y + 60 }; P[x.fl.id] = q; n.push({ id: x.fl.id, k: "node", ...q, w, h: 40, t: x.fl.v, dbl: o.dbl, cls: "new" }); }
    const link = (a, b, cls, i) => { if (!P[a] || !P[b]) return; const same = P[a].r === P[b].r, wrap = P[a].r !== undefined && P[b].r !== undefined && P[b].r > P[a].r; e.push({ a, b, k: wrap ? "wrap" : "next", both: o.dbl && wrap && b !== "none" && !(x.noprev || []).includes(b), off: o.dbl && same ? -7 : 0, cls: cls || "" }); };
    S.forEach((s, i) => {
      const nx = (x.next || {})[s.id] || (i < S.length - 1 ? S[i + 1].id : o.circ ? null : "none"), ec = (x.ecls || {})[s.id];
      if (nx) link(s.id, nx, ec);
      if (o.dbl && i > 0 && P[s.id].r === P[S[i - 1].id].r && !(x.noprev || []).includes(s.id)) e.push({ a: s.id, b: S[i - 1].id, k: "prev", off: 7, cls: (x.pcls || {})[s.id] || "" });
    });
    if (o.circ && S.length) { const a = S[S.length - 1].id, b = S[0].id; e.push({ a, b, k: "loop", cls: (x.ecls || {})[a] || "" }); }
    if (x.fl && x.fl.next) { const b = x.fl.next; e.push({ a: x.fl.id, b, k: "next", cls: "new" }); }
    const T = [["head", S.length ? S[0].id : "none"], ...(o.dbl || o.tail ? [["tail", S.length ? S[S.length - 1].id : "none"]] : []), ...(x.tags || [])].filter((t) => P[t[1]] && !(x.nohead && t[0] === "head"));
    n.push(...tagsAt(T.map((t) => ({ id: t[0], x: P[t[1]].x, y: P[t[1]].y - 32 }))));
    if (x.headTo && P[x.headTo]) n.push(...tagsAt([{ id: "head", x: P[x.headTo].x - w / 2 - 18, y: P[x.headTo].y }]));
    return { h: 62 + (rows - 1) * 118 + (x.fl || x.tall ? 96 : o.circ ? 62 : 44), n, e };
  };
  const mk = (v) => ({ id: "n" + nid++, v });
  PLAY.list = {
    init: (o) => (o.vals || ["Ann", "Bob", "Cat"]).map(mk),
    ops: (o) => {
      const nm = { n: "name", kind: "name", def: "Dan" }, all = [{ id: "walk", label: "Walk" }, { id: "front", label: "Insert at front", args: [nm] }, { id: "end", label: "Insert at end", args: [nm] }, { id: "before", label: "Insert before", args: [nm, { n: "this one", kind: "name", def: "Bob" }] }, { id: "find", label: "Find", args: [nm] }, { id: "del", label: "Delete", args: [nm] }, { id: "back", label: "Walk back" }];
      const l = (o.ops || ["walk", "front", "end", "before", "del"]).map((k) => ({ ...all.find((x) => x.id === k) }));
      if (o.name) l.forEach((x) => (x.args || []).forEach((a, i) => { if (a.n === "name") x.args = x.args.map((q) => (q.n === "name" ? { ...q, def: o.name } : q)); })); return l;
    },
    legend: [["look", "we are here"], ["new", "new node / new arrow"], ["swap", "goes away"]],
    plan: {
      walk: ["Start at the head.", "Look at the node you are on.", "Follow its arrow to the next node.", "The arrow points to None: the list is over."],
      back: ["Start at the tail.", "Look at the node, then follow its <b>prev</b> arrow.", "No node before this one: you are at the head."],
      front: ["Make a new node.", "The new node points to the old head.", "The head is now the new node. Nobody else moves."],
      end: ["Make a new node. It points to None.", "Walk to the last node.", "The last node now points to the new node."],
      before: ["Make a new node.", "Walk until the <b>next</b> node is the one you want.", "First: the new node points to that next node.", "Then: the node you stand on points to the new node."],
      find: ["Start at the head.", "Not this one: follow the arrow.", "Found it: stop. Or you reach None: it is not in the list."],
      del: ["Walk until the <b>next</b> node is the one to delete.", "Let the node before it point over it, to the node after it.", "No arrow points to the old node any more. Python throws it away."],
    },
    planCirc: { front: ["Make a new node.", "The new node points to the old head.", "The head is now the new node. Then the last node must point to it too. To find the last node, walk along the list: O(N)."] },
    hello: (o) => (o.circ ? "The last node points back to the first one. Walk around it." : o.dbl ? "Every node knows the node after it and the node before it." : "Every box is a node: a value and an arrow to the next node."),
    look: (S, o, W) => listScene(S, o, { tall: 1 })(W),
    run(S, op, a, o) {
      let L = S.slice(); const F = []; let st = 0; const push = (say, on, x = {}) => { const s = L.slice(); F.push({ say, on, count: `steps ${st}`, scene: listScene(s, o, { tall: 1, ...x }) }); };
      const c = (i, k = "look") => ({ [L[i].id]: k }), no = (t) => ({ frames: [{ bad: true, say: t, scene: listScene(L, o, { tall: 1 }) }], stats: {} });
      if (["front", "end", "before"].includes(op) && L.length >= 7) return no("7 nodes are enough for this picture. Delete one first.");
      if (["walk", "back"].includes(op) && !L.length) return no("The list is empty: head is None. There is nothing to walk through.");
      if (op === "walk") {
        for (let i = 0; i < L.length; i++) { st++; push(i ? `Follow the arrow. Now current is ${B(L[i].v)}.` : `current starts at the head: ${B(L[0].v)}.`, i ? 1 : 0, { cls: c(i), tags: [["current", L[i].id]], ecls: i ? { [L[i - 1].id]: "look" } : {} }); }
        if (o.circ) { st++; push(`The next node is ${B(L[0].v)} again: we are back at the head. There is no None in this list, so <b>you</b> must check this. If you forget it, the loop never ends.`, 3, { cls: c(0), tags: [["current", L[0].id]], ecls: { [L[L.length - 1].id]: "look" } }); } else push("Follow the last arrow: current is <b>None</b>. The walk is over.", 3, { tags: [["current", "none"]], ecls: { [L[L.length - 1].id]: "look" } });
        return { frames: F, stats: { st } };
      }
      if (op === "back") { for (let i = L.length - 1; i >= 0; i--) { st++; push(i === L.length - 1 ? `Start at the tail: ${B(L[i].v)}.` : `Follow the prev arrow: ${B(L[i].v)}.`, i === L.length - 1 ? 0 : 1, { cls: c(i), tags: [["current", L[i].id]], pcls: i < L.length - 1 ? { [L[i + 1].id]: "look" } : {} }); } push("There is no node before the head. Done, without starting again from the front.", 2, { cls: c(0) }); return { frames: F, stats: { st } }; }
      if (op === "find" || op === "del") {
        const v = a.name; if (!L.length) return no("The list is empty.");
        const i = L.findIndex((x) => x.v.toLowerCase() === v.toLowerCase());
        if (op === "find" || i < 0) { for (let k = 0; k < (i < 0 ? L.length : i + 1); k++) { st++; push(k === i ? `Here is ${B(L[k].v)}. Found after ${times(st, "step")}.` : `${B(L[k].v)} is not ${B(v)}. Follow the arrow.`, k === i ? 2 : k ? 1 : 0, { cls: c(k, k === i ? "done" : "look"), tags: [["current", L[k].id]] }); } if (i < 0) push(`current is None. ${B(v)} is not in the list${op === "del" ? ", so there is nothing to delete" : ""}.`, 2, { tags: [["current", "none"]] }); return { frames: F, stats: { st, i } }; }
        const x = L[i], after = L[i + 1] ? L[i + 1].id : "none";
        if (i === 0) { push(`${B(x.v)} is the head. There is no node before it.`, 0, { cls: c(0, "swap") }); push("So the <b>head</b> moves to the next node.", 1, { cls: c(0, "swap"), nohead: 1, tags: [["head", after]] }); } else {
          for (let k = 0; k < i; k++) { st++; push(k === i - 1 ? `The next node is ${B(x.v)}. <b>Stop here</b>, one node before it.` : `The next node is ${B(L[k + 1].v)}, not ${B(x.v)}. Go on.`, 0, { cls: { ...c(k), ...(k === i - 1 ? c(i, "swap") : {}) }, tags: [["current", L[k].id]] }); }
          push(`${B(L[i - 1].v)} now points over ${B(x.v)} to ${after === "none" ? "None" : B(L[i + 1].v)}.`, 1, { cls: { ...c(i - 1), ...c(i, "swap") }, next: { [L[i - 1].id]: after }, ecls: { [L[i - 1].id]: "new" }, noprev: after !== "none" ? [L[i + 1].id] : [], tags: [["current", L[i - 1].id]] });
        }
        L.splice(i, 1); push(`${B(x.v)} is gone. ${times(st, "step")} of walking, and only one arrow changed${o.dbl ? " (and one prev arrow)" : ""}.`, 2); return { frames: F, S: L, stats: { st, i, was: S.length } };
      }
      const nn = mk(a.name); let i = op === "front" ? 0 : L.length;
      if (op === "before") { i = L.findIndex((x) => x.v.toLowerCase() === a["this one"].toLowerCase()); if (i < 0) return no(`${B(a["this one"])} is not in the list.`); }
      const pt = i < L.length ? L[i].id : "none", fl = { ...nn, i };
      push(`Make a new node with the name ${B(nn.v)}. No arrow points to it yet.`, 0, { fl });
      if (i === 0) {
        push(L.length ? `The new node points to the old head, ${B(L[0].v)}.` : "The list is empty, so the new node points to None.", op === "before" ? 2 : 1, { fl: { ...fl, next: pt } });
        L.unshift(nn); push(`The <b>head</b> is now ${B(nn.v)}. ${o.circ ? "In a circle, the last node must point to the new head too. If you only know the head, you have to walk to the last node first: O(N)." : `0 steps of walking. It does not matter how long the list is.${o.dbl && L[1] ? ` The prev arrow of ${B(L[1].v)} points to ${B(nn.v)}.` : ""}`}`, op === "before" ? 3 : 2, { cls: c(0, "new") });
      } else {
        for (let k = 0; k < i; k++) { st++; push(k === i - 1 ? (op === "end" ? `${B(L[k].v)} points to None. This is the last node.` : `The next node is ${B(L[i].v)}. <b>Stop here</b>, one node before it.`) : `At ${B(L[k].v)}. Go on.`, 1, { fl, cls: c(k), tags: [["current", L[k].id]] }); }
        push(op === "end" ? "The new node points to None." : `First the new node points to ${B(L[i].v)}. Nothing is lost.`, op === "end" ? 0 : 2, { fl: { ...fl, next: pt }, cls: c(i - 1), tags: [["current", L[i - 1].id]] });
        push(`Now ${B(L[i - 1].v)} points to the new node${op === "end" ? "" : ". If you did this first, you would lose the rest of the list"}.`, op === "end" ? 2 : 3, { fl: { ...fl, next: pt }, cls: c(i - 1), next: { [L[i - 1].id]: nn.id }, ecls: { [L[i - 1].id]: "new" }, noprev: pt !== "none" ? [pt] : [], tags: [["current", L[i - 1].id]] });
        L.splice(i, 0, nn); if (o.dbl) push(`Now the <b>prev</b> arrows: ${B(nn.v)} points back to ${B(L[i - 1].v)}${L[i + 1] ? `, and ${B(L[i + 1].v)} points back to ${B(nn.v)}. 4 arrows changed` : ""}.`, op === "end" ? 2 : 3, { cls: c(i, "new"), pcls: { [nn.id]: "new", ...(L[i + 1] ? { [L[i + 1].id]: "new" } : {}) } });
        push(`Done: ${times(st, "step")} of walking, but nobody had to move.`, op === "end" ? 2 : 3, { cls: c(i, "new") });
      }
      return { frames: F, S: L, stats: { st, i, was: S.length } };
    },
  };

  /* ---------- stack and queue ---------- */
  const stackScene = (S, x = {}) => (W) => {
    const cx = Math.min(W / 2, 190), n = [{ id: "cup", k: "box", x: cx, y: 170, w: 112, h: 232, cls: "cup" }], r = W > 520 ? { x0: cx + 110, w: 50 } : null;
    S.forEach((s, i) => n.push({ id: s.id, k: "box", x: cx, y: 268 - i * 34, w: 100, h: 30, t: s.v, cls: (x.cls || {})[s.id] || "" }));
    if (x.fl) n.push({ id: x.fl.id, k: "box", x: x.fl.out ? Math.min(cx + 122, W - 54) : cx, y: 32, w: 100, h: 30, t: x.fl.v, cls: x.fl.out ? "swap" : "new" });
    if (S.length) n.push(lab("top", cx - 78, 268 - (S.length - 1) * 34, "top →", "tag"));
    if (r) { n.push({ ...lab("pl", r.x0, 206, "The same stack in a Python list:"), cls: "lab left" }); S.forEach((s, i) => n.push({ id: "l" + s.id, k: "box", x: r.x0 + 24 + i * 46, y: 240, w: 44, h: 34, t: s.v, cls: "sm " + (i === S.length - 1 ? "look" : "") }, lab("li" + i, r.x0 + 24 + i * 46, 268, i))); if (!S.length) n.push({ ...lab("em", r.x0, 240, "[ ]"), cls: "lab left" }); }
    return { h: 300, n };
  };
  PLAY.stack = {
    init: (o) => (o.vals || [4, 7]).map((v) => ({ id: "s" + nid++, v })),
    ops: () => [{ id: "push", label: "push", args: [{ n: "value", kind: "int", def: 9 }] }, { id: "pop", label: "pop" }, { id: "top", label: "top", one: "Show" }, { id: "size", label: "len", one: "Show" }],
    legend: [["new", "goes in"], ["swap", "comes out"], ["look", "the top"]],
    hello: "Push a few numbers, then pop them. In which order do they come out?",
    look: (S, o, W) => stackScene(S)(W),
    run(S, op, a) {
      const L = S.slice(), F = [], push = (say, x, bad) => { const s = L.slice(); F.push({ say, bad, count: `items ${s.length}`, scene: stackScene(s, x) }); };
      if (op === "size") { push(`There ${L.length === 1 ? "is" : "are"} ${B(times(L.length, "item"))}.${L.length ? "" : " The stack is empty."}`); return { frames: F }; }
      if (op === "push") { if (L.length >= 6) { push("6 items are enough for this picture. Pop one first.", {}, true); return { frames: F }; } const x = { id: "s" + nid++, v: a.value }; push(`${B(x.v)} comes from above. There is only one way in.`, { fl: x }); L.push(x); push(`${B(x.v)} is the new top. Nobody else moved: O(1).`, { cls: { [x.id]: "new" } }); return { frames: F, S: L, stats: {} }; }
      if (!L.length) { push(`The stack is empty: there is nothing to ${op === "pop" ? "take out" : "look at"}. Real code must check this first.`, {}, true); return { frames: F, stats: { empty: 1 } }; }
      const x = L[L.length - 1];
      if (op === "top") { push(`The top is ${B(x.v)}. It stays where it is.`, { cls: { [x.id]: "look" } }); return { frames: F, stats: { top: x.v } }; }
      push(`Only the top can go: ${B(x.v)}.`, { cls: { [x.id]: "look" } }); L.pop(); push(`${B(x.v)} is out. ${L.length ? `The new top is ${B(L[L.length - 1].v)}.` : "Now the stack is empty."}`, { fl: { ...x, out: 1 } });
      return { frames: F, S: L, stats: { out: x.v } };
    },
  };
  const lineScene = (S, x = {}) => (W) => {
    const N = 7, r = row(W - 20, N, 66, 4), y = 84, n = [];
    for (let i = 0; i < N; i++) n.push(lab("i" + i, 10 + r.x(i), y + 34, i), { id: "p" + i, k: "box", x: 10 + r.x(i), y, w: r.w, h: 44, t: "", cls: "free" });
    S.forEach((s, i) => { if (s) n.push({ id: s.id, k: "box", x: 10 + r.x(i), y, w: r.w - 4, h: 40, t: s.v, cls: (x.cls || {})[s.id] || "" }); });
    if (x.fl) n.push({ id: x.fl.id, k: "box", x: 10 + r.x(x.fl.i), y: 24, w: r.w - 4, h: 34, t: x.fl.v, cls: x.fl.out ? "swap" : "new" });
    const m = S.length; if (S.some(Boolean)) { const f = S.findIndex(Boolean); n.push(lab("tf", 10 + r.x(f), y + 54, "front", "tag"), lab("tb", 10 + r.x(m - 1), y + (f === m - 1 ? 70 : 54), "back", "tag")); }
    return { h: 170, n };
  };
  const ringScene = (S, x = {}) => (W) => {
    const N = S.a.length, R = 88, cx = W / 2, cy = 142, n = [], at = (i, r = R) => ({ x: cx + r * Math.sin(2 * Math.PI * i / N), y: cy - r * Math.cos(2 * Math.PI * i / N) });
    S.a.forEach((s, i) => { n.push({ id: "p" + i, k: "circ", r: 27, ...at(i), t: "", cls: "free" }, lab("i" + i, at(i, 50).x, at(i, 50).y, i)); if (s) n.push({ id: s.id, k: "circ", r: 24, ...at(i), t: s.v, cls: (x.cls || {})[s.id] || "" }); });
    if (x.fl) n.push({ id: x.fl.id, k: "circ", r: 24, x: x.fl.out ? cx - Math.min(150, W / 2 - 28) : cx + Math.min(150, W / 2 - 28), y: 34, t: x.fl.v, cls: x.fl.out ? "swap" : "new" });
    const tag = (i) => { const p = at(i, 124), d = p.x - cx; return { x: p.x + (Math.abs(d) < 5 ? 0 : 18 * Math.sign(d)), y: p.y }; };
    const f = tag(S.f), b = tag(S.r), same = S.f === S.r;
    n.push(lab("tf", f.x, f.y - (same ? 8 : 0), "front", "tag"), lab("tr", b.x, b.y + (same ? 8 : 0), "rear", "tag"), lab("sz", cx, cy, `size ${S.a.filter(Boolean).length}`));
    return { h: 284, n };
  };
  PLAY.queue = {
    init: (o) => { const v = ["Ann", "Bob", "Cat"].map((x) => ({ id: "q" + nid++, v: x })); return o.ring ? { a: [...v, null, null, null], f: 0, r: 3 } : v; },
    ops: () => [{ id: "enq", label: "enqueue", args: [{ n: "name", kind: "name", def: "Dan" }] }, { id: "deq", label: "dequeue" }, { id: "first", label: "first", one: "Show" }],
    legend: [["new", "joins"], ["swap", "leaves / moves up"], ["look", "the first one"]],
    hello: (o) => (o.ring ? "6 places in a ring. <b>front</b> shows who is first, <b>rear</b> shows the next free place." : "A line in front of a shop. Enqueue at the back, dequeue at the front."),
    look: (S, o, W) => (o.ring ? ringScene(S) : lineScene(S))(W),
    run(S, op, a, o) {
      const F = [], ring = o.ring, L = ring ? { a: S.a.slice(), f: S.f, r: S.r } : S.slice(); let mv = 0;
      const push = (say, x, bad) => { const s = ring ? { ...L, a: L.a.slice() } : L.slice(); F.push({ say, bad, count: ring ? `moves ${mv}` : `moves ${mv}`, scene: (ring ? ringScene : lineScene)(s, x) }); };
      const size = ring ? L.a.filter(Boolean).length : L.length, first = ring ? L.a[L.f] : L[0], N = ring ? L.a.length : 7;
      if (op === "enq") {
        if (size >= N) { push(`All ${N} places are taken: the queue is full.${ring ? " front and rear are at the same place, but this time the ring is full, not empty. That is why we also count the size." : ""}`, {}, true); return { frames: F, stats: { full: 1 } }; }
        const x = { id: "q" + nid++, v: a.name }; push(ring ? `${B(x.v)} goes to the place where rear points: ${L.r}.` : `${B(x.v)} goes to the end of the line.`, { fl: { ...x, i: Math.min(size, 6) } });
        if (ring) { L.a[L.r] = x; const old = L.r; L.r = (L.r + 1) % N; push(`rear moves one place: (${old} + 1) % ${N} = ${B(L.r)}.${L.r === 0 ? " After the last place comes place 0 again." : ""}`, { cls: { [x.id]: "new" } }); return { frames: F, S: L, stats: { wrap: L.r === 0 } }; }
        L.push(x); push(`${B(x.v)} is last. Nobody else moved: O(1).`, { cls: { [x.id]: "new" } }); return { frames: F, S: L, stats: {} };
      }
      if (!size) { push("The queue is empty. Nobody is waiting.", {}, true); return { frames: F, stats: { empty: 1 } }; }
      if (op === "first") { push(`${B(first.v)} is first. Nobody leaves.`, { cls: { [first.id]: "look" } }); return { frames: F, stats: { first: first.v } }; }
      push(`${B(first.v)} came first, so ${B(first.v)} goes first.`, { cls: { [first.id]: "look" } });
      if (ring) { const old = L.f; L.a[L.f] = null; L.f = (L.f + 1) % N; push(`Only <b>front</b> moves: (${old} + 1) % ${N} = ${B(L.f)}. All the others stay in their places: O(1).`, { fl: { ...first, out: 1 } }); return { frames: F, S: L, stats: { out: first.v } }; }
      L[0] = null; push("Place 0 is empty now.", { fl: { ...first, i: 0, out: 1 } });
      for (let i = 1; i < size; i++) { L[i - 1] = L[i]; L[i] = null; mv++; const k = L[i - 1]; const q = L.slice(0, size); push(`${B(k.v)} moves from place ${i} to ${i - 1}.`, { cls: { [k.id]: "swap" } }); }
      L.length = size - 1; push(`${times(mv, "move")} for one dequeue. With a million people it is a million moves: <b>O(N)</b>.`, {});
      return { frames: F, S: L, stats: { out: first.v, mv } };
    },
  };

  /* ---------- trees ---------- */
  // a node: { id, v, l, r }
  const T = (v, l, r) => ({ id: "t" + v, v, l: l || null, r: r || null });
  const each = (t, f, d = 0) => { if (t) { each(t.l, f, d + 1); f(t, d); each(t.r, f, d + 1); } };
  const copy = (t) => (t ? { ...t, l: copy(t.l), r: copy(t.r) } : null);
  const height = (t) => (t ? 1 + Math.max(height(t.l), height(t.r)) : -1);
  const treeScene = (t, x = {}) => (W) => {
    const l = []; each(t, (q, d) => l.push([q, d])); const n = [], e = [], m = Math.max(1, l.length), sx = Math.min(62, (W - 44) / m), x0 = (W - sx * (m - 1)) / 2, R = m > 11 && W < 420 ? 15 : 19; let dm = 0;
    l.forEach(([q, d], i) => { dm = Math.max(dm, d); n.push({ id: q.id, k: "circ", r: R, x: x0 + i * sx, y: 34 + d * 62, t: q.v, cls: (String(q.v).length > 2 || R < 17 ? "sm " : "") + ((x.cls || {})[q.id] || "") }); [q.l, q.r].forEach((c) => { if (c) e.push({ a: q.id, b: c.id, cls: (x.ecls || {})[c.id] || "" }); }); });
    if (x.tags) x.tags.forEach(([tx, id]) => { const p = n.find((q) => q.id === id); if (p) n.push(lab("tt" + tx, p.x, p.y - 29, tx, "tag")); });
    let h = 34 + Math.max(x.dm || 0, dm) * 62 + 40;
    if (x.fl) n.push({ id: x.fl.id, k: "circ", r: R, x: W - 30, y: 34, t: x.fl.v, cls: "new" });
    (x.rows || []).forEach(([name, items, cls], k) => { const y = h + 14 + k * 50, max = x.max || m, w = Math.min(40, (W - 92) / max); n.push({ ...lab("rw" + k, 10, y, name), cls: "lab left" }); items.forEach((v, i) => n.push({ id: "r" + k + "-" + v, k: "box", x: 92 + w / 2 + i * w, y, w: w - 3, h: 32, t: v, cls: "sm " + (cls || "") })); });
    if (!t) n.push(lab("em", W / 2, 40, "The tree is empty."));
    return { h: h + (x.rows || []).length * 50, n, e };
  };
  const SAMPLE = () => T("A", T("B", T("D"), T("E", T("H"), T("I"))), T("C", T("F"), T("G")));
  const randTree = () => { const n = 6 + Math.floor(Math.random() * 3), names = "ABCDEFGHI".slice(0, n).split(""), root = T(names[0]); names.slice(1).forEach((v) => { let t = root; for (;;) { const s = Math.random() < .5 ? "l" : "r"; if (!t[s]) { if (height(root) > 3) { t[s] = T(v); break; } t[s] = T(v); break; } t = t[s]; } }); return height(root) > 4 ? randTree() : root; };
  const ORD = { pre: "Pre-order", in: "In-order", post: "Post-order", level: "Level by level" };
  PLAY.tree = {
    init: () => SAMPLE(),
    ops: (o) => [...(o.ops || ["pre", "in", "post"]).map((k, i) => ({ id: k, label: ORD[k] })), { id: "new", label: "New tree", one: "Make" }],
    legend: [["look", "we are here"], ["", "not finished"], ["done", "written down"]],
    plan: { pre: ["Write down <b>this node</b> first.", "Then do the whole left side.", "Then do the whole right side."], in: ["First do the whole left side.", "Then write down <b>this node</b>.", "Then do the whole right side."], post: ["First do the whole left side.", "Then do the whole right side.", "Write down <b>this node</b> last."], level: ["Put the root into a queue.", "Take the first node out of the queue and write it down.", "Its children join the queue at the back, left one first."] },
    hello: "Every node is visited once. Only the order is different.",
    look: (S, o, W) => treeScene(S, { rows: [["written", []]], dm: 3 })(W),
    run(S, op) {
      if (op === "new") { const t = randTree(); return { S: t, frames: [{ say: "A new tree. Say the order yourself first, then choose an order to check.", scene: (W) => PLAY.tree.look(t, {}, W) }], stats: {} }; }
      const F = [], out = [], cls = {}, dm = Math.max(3, height(S)); let m = 0; each(S, () => m++); let q = [];
      const push = (say, on, now) => { const c = { ...cls }; if (now) c[now.id] = "look"; const o = out.slice(), qq = q.map((x) => x.v); F.push({ say, on, count: `${o.length} of ${m}`, scene: treeScene(S, { cls: c, dm, max: m, rows: op === "level" ? [["queue", qq, "look"], ["written", o, "done"]] : [["written", o, "done"]] }) }); };
      const write = (t, on, say) => { out.push(t.v); push(say, on, t); cls[t.id] = "done"; };
      if (op === "level") { q = [S]; push(`Start with the root ${B(S.v)} in the queue.`, 0); while (q.length) { const t = q.shift(); write(t, 1, `Take ${B(t.v)} from the front of the queue. Write it down.`); const ch = [t.l, t.r].filter(Boolean); if (ch.length) { q.push(...ch); push(`${ch.map((c) => B(c.v)).join(" and ")} ${ch.length > 1 ? "join" : "joins"} the queue.`, 2, t); } } } else {
        const go = (t) => {
          if (op === "pre") write(t, 0, `Arrive at ${B(t.v)}: write it down at once.`); else push(`Arrive at ${B(t.v)}. ${op === "in" ? (t.l ? "First its left side." : "It has no left side.") : t.l || t.r ? "Its children come first." : "It has no children."}`, 0, t);
          if (t.l) go(t.l); if (op === "in") write(t, 1, `${t.l ? `The left side of ${B(t.v)} is done.` : `${B(t.v)} has no left side.`} Write down ${B(t.v)}.`);
          if (t.r) { if (op !== "in" && t.l) push(`Back at ${B(t.v)}. Now its right side.`, op === "pre" ? 2 : 1, t); go(t.r); } if (op === "post") write(t, 2, `Both sides of ${B(t.v)} are done. Write down ${B(t.v)}.`);
        }; go(S);
      }
      push(`${ORD[op]}: ${B(out.join(" "))}`, -1); return { frames: F, stats: { out: out.join(""), op } };
    },
  };
  /* the words: root, leaf, depth, height ... */
  PLAY.treewords = {
    init: () => SAMPLE(),
    ops: () => ["root", "leaves", "children", "parent", "siblings", "ancestors", "descendants", "depth", "height"].map((k, i) => ({ id: k, label: k, one: "Show", args: ["children", "parent", "siblings", "ancestors", "descendants", "depth"].includes(k) ? [{ n: "node", kind: "pick", of: ["E", "A", "B", "C", "D", "F", "G", "H", "I"] }] : [] })),
    legend: [["new", "your node"], ["look", "the answer"]],
    hello: "Choose a word and a node. The picture shows what the word means.",
    look: (S, o, W) => treeScene(S)(W),
    run(S, op, a) {
      const all = {}, par = {}, dep = {}; (function w(t, p, d) { if (!t) return; all[t.v] = t; par[t.v] = p; dep[t.v] = d; w(t.l, t, d + 1); w(t.r, t, d + 1); })(S, null, 0);
      const v = a.node, me = all[v], cls = {}, ecls = {}, hit = (l) => l.forEach((t) => { cls[t.id] = "look"; }), nm = (l) => (l.length ? l.map((t) => B(t.v)).join(", ") : "none"), kids = (t) => [t.l, t.r].filter(Boolean); let say, l, tags = [];
      if (me) cls[me.id] = "new";
      if (op === "root") { hit([S]); say = "The <b>root</b> is the only node without a parent. Every way down starts here."; } else if (op === "leaves") { l = Object.values(all).filter((t) => !kids(t).length); hit(l); say = `A <b>leaf</b> has no children: ${nm(l)}.`; } else if (op === "children") { l = kids(me); hit(l); l.forEach((t) => { ecls[t.id] = "look"; }); say = `The <b>children</b> of ${B(v)}: ${nm(l)}. In a binary tree a node has 2 children at most.`; } else if (op === "parent") { l = par[v] ? [par[v]] : []; hit(l); if (l.length) ecls[me.id] = "look"; say = l.length ? `The <b>parent</b> of ${B(v)} is ${nm(l)}. Every node has one parent, only the root has none.` : `${B(v)} is the root. It has no parent.`; } else if (op === "siblings") { l = par[v] ? kids(par[v]).filter((t) => t !== me) : []; hit(l); say = `<b>Siblings</b> have the same parent. Siblings of ${B(v)}: ${nm(l)}.`; } else if (op === "ancestors") { l = []; for (let t = me; par[t.v]; t = par[t.v]) { l.push(par[t.v]); ecls[t.id] = "look"; } hit(l); say = `The <b>ancestors</b> of ${B(v)} are all nodes on the way up to the root: ${nm(l)}.`; } else if (op === "descendants") { l = []; (function w(t) { kids(t).forEach((c) => { l.push(c); ecls[c.id] = "look"; w(c); }); })(me); hit(l); say = `The <b>descendants</b> of ${B(v)} are all nodes below it: ${nm(l)}. ${B(v)} with its descendants is a <b>subtree</b>.`; } else if (op === "depth") { for (let t = me; par[t.v]; t = par[t.v]) ecls[t.id] = "look"; say = `<b>Depth</b> counts the lines from the root down to the node. The depth of ${B(v)} is ${B(dep[v])}.`; } else { const d = Object.values(all).reduce((p, q) => (dep[q.v] > dep[p.v] ? q : p)); for (let t = d; par[t.v]; t = par[t.v]) ecls[t.id] = "look"; hit([d]); say = `The <b>height</b> of the tree is the longest way from the root down to a leaf. Count the lines: ${B(height(S))}. (It has 4 levels: always one more than the height.)`; }
      return { frames: [{ say, scene: treeScene(S, { cls, ecls }) }], stats: { op, v } };
    },
  };
  /* binary search tree */
  const ins = (t, v) => { if (!t) return T(v); if (v < t.v) t.l = ins(t.l, v); else t.r = ins(t.r, v); return t; };
  PLAY.bst = {
    init: (o) => (o.vals || [50, 30, 70, 20, 40, 60, 80]).reduce((t, v) => ins(t, v), null),
    ops: (o) => {
      const v = { n: "number", kind: "int", def: o.def || 60 }, all = { find: { label: "Search", args: [v] }, add: { label: "Insert", args: [v] }, del: { label: "Delete", args: [v] }, min: { label: "Smallest" }, max: { label: "Biggest" }, clear: { label: "Empty tree", one: "Make" }, line: { label: "Insert 10 20 30 40 50" } };
      return o.ops.map((k, i) => ({ id: k, ...all[k] }));
    },
    legend: [["look", "comparing"], ["done", "found / result"], ["new", "new"], ["swap", "goes away"], ["dim", "never looked at"]],
    plan: { find: ["Start at the root.", "Your number is smaller: go left. Bigger: go right.", "Equal: found. No node there: it is not in the tree."], add: ["Search for the number, as if it were there.", "Smaller: go left. Bigger: go right.", "You reach an empty place. The new node goes there, always as a leaf."], del: ["Find the node.", "<b>No child:</b> just take it away.", "<b>One child:</b> the child takes its place.", "<b>Two children:</b> find the smallest number in its right side (the <b>successor</b>). Copy it here, then delete it there."], min: ["Go left again and again.", "No left child: this is the smallest."], max: ["Go right again and again.", "No right child: this is the biggest."] },
    hello: "Everything on the left of a node is smaller. Everything on the right is bigger.",
    look: (S, o, W) => treeScene(S, { dm: 3 })(W),
    run(S, op, a, o) {
      let R = copy(S), c = 0; const F = [], v = a.number, dm = Math.max(3, height(S) + (op === "add" ? 1 : 0));
      const push = (say, on, x = {}) => { const r = copy(R); F.push({ say, on, count: `looks ${c}`, scene: treeScene(r, { dm, ...x }) }); }, size = () => { let m = 0; each(R, () => m++); return m; };
      if (op === "clear") { return { S: null, frames: [{ say: "Empty. Insert some numbers. The first one becomes the root.", scene: treeScene(null, { dm: 3 }) }], stats: {} }; }
      if (op === "line") { R = null; [10, 20, 30, 40, 50].forEach((x) => { R = ins(R, x); const r = copy(R); F.push({ say: `Insert ${B(x)}. It is bigger than everything, so it goes to the far right.`, scene: treeScene(r, { dm: 4, cls: { ["t" + x]: "new" } }) }); }); F.push({ say: "Sorted numbers make a <b>line</b>, not a tree. The height is 4 for only 5 numbers. A search here is a linear search: <b>O(N)</b>.", scene: treeScene(copy(R), { dm: 4 }) }); return { S: R, frames: F, stats: { line: 1 } }; }
      if (!R && op !== "add") { push("The tree is empty.", undefined, {}); F[0].bad = true; return { frames: F, stats: {} }; }
      const gone = {}; const dimAll = (t) => each(t, (q) => { gone[q.id] = "dim"; });
      if (op === "min" || op === "max") { const s = op === "min" ? "l" : "r"; let t = R; for (;;) { c++; if (!t[s]) break; push(`${B(t.v)} has a ${s === "l" ? "left" : "right"} child, so there is something ${s === "l" ? "smaller" : "bigger"}.`, 0, { cls: { [t.id]: "look" } }); t = t[s]; } push(`${B(t.v)} has no ${s === "l" ? "left" : "right"} child. It is the ${s === "l" ? "smallest" : "biggest"}.`, 1, { cls: { [t.id]: "done" } }); return { frames: F, stats: { r: t.v } }; }
      if (op === "add") { if (size() >= 13) { push("13 numbers are enough for this picture. Delete one, or start with an empty tree.", 0); F[0].bad = true; return { frames: F, stats: {} }; } if (height(R) >= 5) { push("This tree is as deep as the picture can show. Start with an empty tree.", 0); F[0].bad = true; return { frames: F, stats: {} }; } }
      let t = R, p = null, f = null;
      while (t) {
        c++; if (t.v === v) { f = t; break; }
        const left = v < t.v; const nx = left ? t.l : t.r;
        push(`${B(v)} is ${left ? "smaller" : "bigger"} than ${B(t.v)}: go <b>${left ? "left" : "right"}</b>.${nx ? "" : " But there is no node."}`, op === "del" ? 0 : 1, { cls: { ...gone, [t.id]: "look" }, ...(op === "add" ? { fl: { id: "t" + v, v } } : {}) });
        if (op === "find") { dimAll(left ? t.r : t.l); } p = t; t = nx;
      }
      if (op === "find") { push(f ? `${B(v)} is here. Found after ${times(c, "look")}. The tree has ${size()} nodes.` : `Empty place: ${B(v)} is not in the tree. Only ${times(c, "look")}.`, 2, { cls: { ...gone, ...(f ? { [f.id]: "done" } : {}) } }); return { frames: F, stats: { c, f: !!f } }; }
      if (op === "add") { if (f) { push(`${B(v)} is in the tree already. This tree keeps every number once.`, 2, { cls: { [f.id]: "done" } }); return { frames: F, stats: {} }; } R = ins(R, v); push(p ? `Here is the empty place: ${B(v)} becomes the ${v < p.v ? "left" : "right"} child of ${B(p.v)}.` : `The tree was empty. ${B(v)} is the root.`, 2, { cls: { ["t" + v]: "new" } }); return { S: R, frames: F, stats: { h: height(R), size: size() } }; }
      if (!f) { push(`${B(v)} is not in the tree. Nothing to delete.`, 0); return { frames: F, stats: {} }; }
      const put = (old, neu) => { (function w(x) { if (!x) return; if (x.l === old) x.l = neu; else w(x.l); if (x.r === old) x.r = neu; else w(x.r); })(R); if (R === old) R = neu; }; let kase;
      if (f.l && f.r) {
        kase = 2; push(`${B(v)} has <b>two</b> children. We need another number for this place, one that keeps the order.`, 3, { cls: { [f.id]: "swap" } });
        let s = f.r; while (s.l) { c++; push(`Go to its right side, then left, left, left. ${B(s.v)} has a left child.`, 3, { cls: { [f.id]: "swap", [s.id]: "look" } }); s = s.l; }
        push(`${B(s.v)} is the smallest number that is bigger than ${B(v)}: the <b>successor</b>.`, 3, { cls: { [f.id]: "swap", [s.id]: "done" }, tags: [["successor", s.id]] });
        put(s, s.r); f.v = s.v; f.id = s.id; push(`${B(s.v)} takes the place of ${B(v)}. Check: left is still smaller, right is still bigger.`, 3, { cls: { [s.id]: "done" } });
      } else { const ch = f.l || f.r; kase = ch ? 1 : 0; push(ch ? `${B(v)} has <b>one</b> child: ${B(ch.v)}.` : `${B(v)} is a leaf: <b>no</b> child.`, ch ? 2 : 1, { cls: { [f.id]: "swap", ...(ch ? { [ch.id]: "look" } : {}) } }); put(f, ch); push(ch ? `${B(ch.v)} and everything below it move up into the place of ${B(v)}.` : `Take ${B(v)} away. Nothing else changes.`, ch ? 2 : 1, { cls: ch ? { [ch.id]: "done" } : {} }); }
      return { S: R, frames: F, stats: { kase } };
    },
  };

  /* ---------- graphs ---------- */
  const GP = { A: [.08, .5], B: [.32, .14], C: [.32, .86], D: [.58, .14], E: [.58, .86], F: [.88, .5], G: [.44, .5] };
  const G1 = () => ({ v: "ABCDEFG".split(""), e: [["A", "B", 4], ["A", "C", 1], ["B", "D", 5], ["C", "E", 8], ["B", "C", 2], ["D", "F", 3], ["E", "F", 1], ["C", "G", 6], ["G", "D", 1]] });
  const near = (G, u, dir) => { const r = []; G.e.forEach(([a, b, w]) => { if (a === u) r.push([b, w]); else if (!dir && b === u) r.push([a, w]); }); return r.sort((x, y) => (x[0] < y[0] ? -1 : 1)); };
  const graphScene = (G, x = {}) => (W) => {
    const gw = Math.min(W, 560), ox = (W - gw) / 2, H = 220, n = G.v.map((v) => ({ id: "g" + v, k: "circ", r: 20, x: ox + 14 + GP[v][0] * (gw - 28), y: 30 + GP[v][1] * (H - 40), t: v, cls: (x.cls || {})[v] || "", sub: (x.sub || {})[v] }));
    const e = G.e.map(([a, b, w]) => ({ a: "g" + a, b: "g" + b, dir: x.dir, t: x.w ? w : undefined, cls: (x.ecls || {})[a + b] || (x.ecls || {})[b + a] || "" }));
    let h = H + 34;
    (x.rows || []).forEach(([nm, it, c], k) => { const y = h + 14 + k * 48, w = Math.min(44, (W - 100) / 9); n.push({ ...lab("rw" + k, 10, y, nm), cls: "lab left" }); it.forEach((v, i) => n.push({ id: "r" + k + "-" + i + v, k: "box", x: 100 + w / 2 + i * w, y, w: w - 3, h: 32, t: v, cls: "sm " + (c || "") })); });
    return { h: h + (x.rows || []).length * 48, n, e };
  };
  PLAY.graph = {
    init: () => G1(),
    ops: (o) => { const s = { n: "start", kind: "pick", of: "ABCDEFG".split("") }, l = { bfs: "Breadth-first", dfs: "Depth-first", dij: "Dijkstra" }; return o.ops.map((k, i) => ({ id: k, label: l[k], args: [s] })); },
    legend: [["look", "we are here"], ["new", "waiting"], ["done", "finished"]],
    plan: { bfs: ["Put the start into a <b>queue</b> and mark it as seen.", "Take the first one out of the queue and visit it.", "Every neighbour that is not seen yet: mark it, and put it at the back of the queue."], dfs: ["Put the start onto a <b>stack</b>.", "Take the top one from the stack. Already visited? Throw it away. If not, visit it.", "Put its neighbours that are not visited yet onto the stack, the last letter first."], dij: ["The start has distance 0. All others: we do not know yet (∞).", "Of all nodes that are not finished, take the one with the <b>smallest</b> distance. It is finished now.", "Look at its neighbours. Is the way through this node shorter? Write down the new distance."] },
    hello: (o) => (o.ops.includes("dij") ? "The number on a line is how long the way is. What is the shortest way from A to F?" : "Choose where to start. Neighbours are taken in the order of the alphabet."),
    look: (S, o, W) => graphScene(S, { w: o.ops.includes("dij") })(W),
    run(G, op, a) {
      const s = a.start, F = [], done = [], cls = {}, ecls = {}; let wait = [];
      if (op === "dij") {
        const D = {}, prev = {}, fin = new Set(); G.v.forEach((v) => { D[v] = Infinity; }); D[s] = 0; const f = (x) => (x === Infinity ? "∞" : x);
        const push = (say, on, now, ex = {}) => { const c = {}; G.v.forEach((v) => { c[v] = v === now ? "look" : fin.has(v) ? "done" : D[v] < Infinity ? "new" : ""; }); const sub = {}; G.v.forEach((v) => { sub[v] = f(D[v]); }); F.push({ say, on, count: `finished ${fin.size} of ${G.v.length}`, scene: graphScene(G, { w: 1, cls: c, sub, ecls: { ...ecls, ...ex } }) }); };
        push(`Start at ${B(s)}. Its distance is 0. The number under each circle is the shortest way we know.`, 0, s);
        while (fin.size < G.v.length) { const u = G.v.filter((v) => !fin.has(v)).reduce((p, q) => (D[q] < D[p] ? q : p)); fin.add(u); if (prev[u]) ecls[prev[u] + u] = "done"; push(`The smallest distance is ${B(u)} with ${B(D[u])}. No shorter way can come later, so ${B(u)} is finished.`, 1, u);
          near(G, u).filter(([v]) => !fin.has(v)).forEach(([v, w]) => { const nw = D[u] + w, old = D[v], ok = nw < old; if (ok) { D[v] = nw; prev[v] = u; } push(`To ${B(v)} through ${B(u)}: ${D[u]} + ${w} = ${B(nw)}. ${ok ? (old === Infinity ? "The first way we found." : `Shorter than ${old}: write it down.`) : `Not shorter than ${old}: keep the old one.`}`, 2, u, { [u + v]: "look" }); }); }
        push(`All finished. The green lines are the shortest ways from ${B(s)}.`, -1); return { frames: F, stats: { D, s } };
      }
      const seen = new Set(), bfs = op === "bfs", nm = bfs ? "queue" : "stack";
      const push = (say, on, now, ex = {}) => { const c = {}; wait.forEach((v) => { c[v] = "new"; }); done.forEach((v) => { c[v] = "done"; }); if (now) c[now] = "look"; F.push({ say, on, count: `visited ${done.length} of ${G.v.length}`, scene: graphScene(G, { cls: c, ecls: { ...ex }, rows: [[nm, wait.slice(), "new"], ["visited", done.slice(), "done"]] }) }); };
      wait = [s]; seen.add(s); push(`Put ${B(s)} ${bfs ? "into the queue" : "onto the stack"}.`, 0);
      while (wait.length) {
        const u = bfs ? wait.shift() : wait.pop(); if (!bfs && done.includes(u)) { push(`${B(u)} is on top, but we visited it already. Throw it away.`, 1); continue; }
        done.push(u); push(`Take ${B(u)} from the ${bfs ? "front of the queue" : "top of the stack"} and visit it.`, 1, u);
        const nb = near(G, u).map((x) => x[0]).filter((v) => (bfs ? !seen.has(v) : !done.includes(v))); const ex = {}; nb.forEach((v) => { ex[u + v] = "look"; });
        if (nb.length) { (bfs ? nb : nb.slice().reverse()).forEach((v) => { seen.add(v); wait.push(v); }); push(`Neighbours of ${B(u)} that are ${bfs ? "new" : "not visited"}: ${nb.map(B).join(", ")}. ${bfs ? "They wait at the back." : `${B(nb[0])} is on top, so it is next.`}`, 2, u, ex); } else push(`${B(u)} has no neighbour ${bfs ? "that is new" : "left to visit"}.${wait.length && !bfs ? " Go back to what waits on the stack." : ""}`, 2, u);
      }
      push(`${bfs ? "Breadth-first" : "Depth-first"} from ${B(s)}: ${B(done.join(" "))}`, -1); return { frames: F, stats: { out: done.join(""), s } };
    },
  };
  PLAY.graphrep = {
    init: () => ({ v: "ABCDE".split(""), e: [["A", "B"], ["A", "C"], ["B", "D"]], dir: false }),
    ops: () => { const v = "ABCDE".split(""); return [{ id: "add", label: "Add or remove the line", one: "Change", args: [{ n: "from", kind: "pick", of: v }, { n: "to", kind: "pick", of: ["E", "D", "C", "B", "A"] }] }, { id: "dir", label: "Arrows on / off", one: "Change" }]; },
    legend: [["look", "just changed"], ["done", "1 = there is a line"]],
    hello: "The same graph three times: a picture, a table and a list. Change a line and watch all three.",
    look: (S, o, W) => PLAY.graphrep.pic(S, [])(W),
    pic: (S, hot) => (W) => {
      const wide = W > 600, gw = wide ? W * .4 : Math.min(W, 380), n = [], e = [], p = { A: [.12, .3], B: [.5, .1], C: [.3, .85], D: [.88, .35], E: [.72, .88] }, V = S.v;
      const h = (a, b) => hot.some(([x, y]) => x === a && y === b), has = (a, b) => S.e.some(([x, y]) => (x === a && y === b) || (!S.dir && x === b && y === a));
      V.forEach((v) => n.push({ id: "g" + v, k: "circ", r: 19, x: 14 + p[v][0] * (gw - 28), y: 34 + p[v][1] * 160, t: v })); S.e.forEach(([a, b]) => e.push({ a: "g" + a, b: "g" + b, dir: S.dir, cls: h(a, b) || h(b, a) ? "look" : "" }));
      const c = 30, mx = wide ? W * .44 + 34 : 40, my = wide ? 56 : 266; n.push({ ...lab("mt", mx - 14, my - 38, "Matrix: row → column"), cls: "lab left" });
      V.forEach((a, i) => { n.push(lab("mr" + a, mx, my + i * c + 4, a), lab("mc" + a, mx + 28 + i * c, my - 18, a)); V.forEach((b, j) => n.push({ id: "m" + a + b, k: "box", x: mx + 28 + j * c, y: my + i * c + 4, w: c - 3, h: c - 3, t: has(a, b) ? 1 : 0, cls: "sm " + (h(a, b) ? "look" : has(a, b) ? "done" : "") })); });
      const lx = wide ? W * .74 : 14, ly = wide ? 56 : 452; n.push({ ...lab("lt", lx, ly - 38, "List: the neighbours"), cls: "lab left" });
      V.forEach((a, i) => { n.push({ id: "la" + a, k: "box", x: lx + 14, y: ly + i * c + 4, w: 26, h: 26, t: a, cls: "sm" }); V.filter((b) => has(a, b)).forEach((b, j) => n.push({ id: "l" + a + b, k: "box", x: lx + 52 + j * 28, y: ly + i * c + 4, w: 26, h: 26, t: b, cls: "sm " + (h(a, b) ? "look" : "done") })); });
      return { h: wide ? 230 : 610, n, e };
    },
    run(S, op, a) {
      const N = { ...S, e: S.e.slice() }; let say, hot = [];
      if (op === "dir") { N.dir = !S.dir; say = N.dir ? "Now it is a <b>directed</b> graph: A → B does not mean B → A. Look at the table: half of the 1s are gone." : "Now it is an <b>undirected</b> graph: every line works both ways. The table is the same above and below its diagonal."; } else {
        const f = a.from, t = a.to; if (f === t) return { frames: [{ bad: true, say: "A line from a node to itself is called a <b>loop</b>. Choose two different ones here.", scene: PLAY.graphrep.pic(S, []) }], stats: {} };
        const same = ([x, y]) => (x === f && y === t) || (!S.dir && x === t && y === f), had = N.e.some(same); N.e = had ? N.e.filter((x) => !same(x)) : [...N.e, [f, t]]; hot = S.dir ? [[f, t]] : [[f, t], [t, f]];
        say = `${had ? "Removed the line" : "New line"} ${B(f + (S.dir ? " → " : " – ") + t)}. ${S.dir ? `One place in the table changes: row ${f}, column ${t}.` : `Two places in the table change: row ${f} column ${t}, and row ${t} column ${f}.`}`;
      }
      return { S: N, frames: [{ say, scene: PLAY.graphrep.pic(N, hot) }], stats: { op, n: N.e.length, dir: N.dir } };
    },
  };
})();
