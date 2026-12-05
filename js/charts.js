/* ===========================================================
   Finanzas chart engine — dependency-free animated SVG charts.
   Charts.render(figureEl, config) picks a renderer by config.type
   =========================================================== */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const C = {
    accent: "#c9a96a", up: "#74c69d", down: "#e07a7a", blue: "#86a8d8",
    violet: "#b49ad8", text: "#e8e5de", muted: "#858279", line: "#24242a"
  };
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function h(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  const fmtNum = (v, d) => {
    if (v == null || isNaN(v)) return "–";
    const a = Math.abs(v);
    if (d != null) return v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    if (Number.isInteger(v)) return v.toLocaleString("en-US");
    if (a >= 1000) return Math.round(v).toLocaleString("en-US");
    if (a >= 100) return v.toFixed(0);
    if (a >= 10) return v.toFixed(1);
    return v.toFixed(2);
  };
  const fmtDate = (x, mode) => {
    if (mode === "none") return "";
    if (mode === "num") return fmtNum(x);
    const y = Math.floor(x + 1e-6);
    if (mode === "year") return String(y);
    const m = Math.min(11, Math.floor((x - y) * 12 + 1e-6));
    return MONTHS[m] + " " + y;
  };
  function niceStep(span, target) {
    const raw = span / target;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const r = raw / p;
    return (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * p;
  }
  function linTicks(min, max, n) {
    const s = niceStep(max - min, n || 5);
    const out = [];
    for (let v = Math.ceil(min / s) * s; v <= max + s * 1e-6; v += s) out.push(+v.toFixed(10));
    return out;
  }
  function logTicks(min, max) {
    const out = [];
    for (let e = Math.floor(Math.log10(min)); e <= Math.ceil(Math.log10(max)); e++)
      for (const m of [1, 2, 5]) { const v = m * Math.pow(10, e); if (v >= min * 0.999 && v <= max * 1.001) out.push(v); }
    return out;
  }
  function xTicks(min, max, mode) {
    if (mode === "num" || mode === "none") return linTicks(min, max, 6);
    const span = max - min;
    if (span >= 3) {
      const s = Math.max(1, niceStep(span, 7));
      const out = [];
      for (let v = Math.ceil(min / s) * s; v <= max + 1e-6; v += s) out.push(v);
      return out;
    }
    const months = span * 12;
    const step = months <= 8 ? 1 : months <= 16 ? 2 : months <= 26 ? 3 : 6;
    const out = [];
    let v = Math.ceil(min * 12 / step - 1e-6) * step / 12;
    for (; v <= max + 1e-6; v += step / 12) out.push(v);
    return out;
  }
  function onVisible(node, fn) {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(); } });
    }, { threshold: 0.25 });
    io.observe(node);
  }
  function header(fig, cfg) {
    fig.innerHTML = "";
    const head = h("div", "ch-head");
    const left = h("div");
    if (cfg.title) left.appendChild(h("div", "ch-title", cfg.title));
    if (cfg.subtitle) left.appendChild(h("div", "ch-sub", cfg.subtitle));
    head.appendChild(left);
    fig.appendChild(head);
    return head;
  }
  function caption(fig, cfg) {
    if (cfg.caption || cfg.source) {
      const cap = h("figcaption", null,
        (cfg.caption ? "<b>How to read it.</b> " + cfg.caption : "") +
        (cfg.source ? "<br><span>Source / note: " + cfg.source + "</span>" : ""));
      fig.appendChild(cap);
    }
  }

  /* ---------------- LINE CHART ---------------- */
  function line(fig, cfg) {
    const head = header(fig, cfg);
    let useLog = !!cfg.log;
    if (cfg.logToggle) {
      const tg = h("div", "ch-toggle");
      const b1 = h("button", useLog ? "" : "on", "Linear");
      const b2 = h("button", useLog ? "on" : "", "Log");
      b1.onclick = () => { useLog = false; b1.className = "on"; b2.className = ""; draw(true); };
      b2.onclick = () => { useLog = true; b2.className = "on"; b1.className = ""; draw(true); };
      tg.append(b1, b2); head.appendChild(tg);
    }
    const holder = h("div"); holder.style.position = "relative"; fig.appendChild(holder);
    const tip = h("div", "tip"); holder.appendChild(tip);
    caption(fig, cfg);

    const W = 720, H = cfg.height || 330, m = { t: 18, r: 18, b: 34, l: 54 };
    if (cfg.xMode === "none") m.b = 14;
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    let svg;

    function draw(instant) {
      if (svg) svg.remove();
      svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot", role: "img", "aria-label": cfg.title || "chart" });
      holder.insertBefore(svg, tip);
      const all = cfg.series.flatMap((s) => s.data);
      const xmin = cfg.xMin ?? Math.min(...all.map((d) => d[0]));
      const xmax = cfg.xMax ?? Math.max(...all.map((d) => d[0]));
      let ymin = cfg.yMin ?? Math.min(...all.map((d) => d[1]));
      let ymax = cfg.yMax ?? Math.max(...all.map((d) => d[1]));
      if (!useLog && cfg.yMin == null) { const pad = (ymax - ymin) * 0.06; ymin = ymin >= 0 && ymin - pad < 0 ? 0 : ymin - pad; }
      if (cfg.yMax == null) ymax = useLog ? ymax * 1.15 : ymax + (ymax - ymin) * 0.08;
      if (useLog) ymin = Math.max(ymin * 0.85, 1e-6);
      const X = (x) => m.l + ((x - xmin) / (xmax - xmin)) * iw;
      const Y = useLog
        ? (y) => m.t + ih - ((Math.log(y) - Math.log(ymin)) / (Math.log(ymax) - Math.log(ymin))) * ih
        : (y) => m.t + ih - ((y - ymin) / (ymax - ymin)) * ih;

      // bands
      const gb = el("g", { class: "band" }, svg);
      (cfg.bands || []).forEach((b) => {
        el("rect", { x: X(b.from), y: m.t, width: X(b.to) - X(b.from), height: ih }, gb);
        const t = el("text", { x: (X(b.from) + X(b.to)) / 2, y: m.t + 12, "text-anchor": "middle" }, gb);
        t.textContent = b.label;
      });
      // grid + y axis
      const gg = el("g", { class: "grid" }, svg);
      const yt = useLog ? logTicks(ymin, ymax) : linTicks(ymin, ymax, 5);
      yt.forEach((v) => {
        el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v) }, gg);
        const t = el("text", { x: m.l - 8, y: Y(v) + 4, "text-anchor": "end" }, gg);
        t.textContent = (cfg.yPrefix || "") + fmtNum(v) + (cfg.ySuffix || "");
      });
      if (cfg.zeroLine && ymin < 0) el("line", { x1: m.l, x2: W - m.r, y1: Y(0), y2: Y(0), stroke: C.muted }, svg);
      // x axis
      const gx = el("g", { class: "axis" }, svg);
      el("line", { x1: m.l, x2: W - m.r, y1: m.t + ih, y2: m.t + ih }, gx);
      if (cfg.xMode !== "none") {
        xTicks(xmin, xmax, cfg.xMode).forEach((v) => {
          const t = el("text", { x: X(v), y: H - 10, "text-anchor": "middle" }, gx);
          t.textContent = fmtDate(v, cfg.xMode === "num" ? "num" : (xmax - xmin >= 3 ? "year" : "month"));
        });
      }
      if (cfg.yLabel) {
        const t = el("text", { x: m.l, y: 8, "text-anchor": "start" }, svg);
        t.textContent = cfg.yLabel;
      }
      // series
      const paths = [];
      cfg.series.forEach((s, i) => {
        const col = s.color || [C.accent, C.blue, C.up, C.down, C.violet][i];
        const dstr = s.data.map((d, j) => (j ? "L" : "M") + X(d[0]).toFixed(1) + "," + Y(Math.max(d[1], useLog ? ymin : -Infinity)).toFixed(1)).join("");
        if (s.area) {
          const base = Y(useLog ? ymin : Math.max(ymin, 0));
          el("path", { d: dstr + `L${X(s.data[s.data.length - 1][0])},${base}L${X(s.data[0][0])},${base}Z`, class: "area", fill: col }, svg);
        }
        const p = el("path", { d: dstr, class: "series", stroke: col }, svg);
        if (s.dash) p.setAttribute("stroke-dasharray", s.dash);
        paths.push(p);
      });
      // legend
      if (cfg.series.length > 1 || cfg.legend) {
        const lg = el("g", { class: "legend" }, svg);
        let lx = m.l + 10;
        cfg.series.forEach((s, i) => {
          const col = s.color || [C.accent, C.blue, C.up, C.down, C.violet][i];
          el("line", { x1: lx, x2: lx + 16, y1: m.t + 8, y2: m.t + 8, stroke: col, "stroke-width": 2 }, lg);
          const t = el("text", { x: lx + 22, y: m.t + 12 }, lg); t.textContent = s.name;
          lx += 34 + s.name.length * 6.6;
        });
      }
      // annotations
      const ga = el("g", { class: "ann" }, svg);
      (cfg.annotations || []).forEach((a) => {
        const s0 = cfg.series[a.s || 0];
        let yv = a.y;
        if (yv == null) { let best = s0.data[0]; s0.data.forEach((d) => { if (Math.abs(d[0] - a.x) < Math.abs(best[0] - a.x)) best = d; }); yv = best[1]; }
        const px = X(a.x), py = Y(yv);
        const dx = a.dx ?? 0, dy = a.dy ?? -40;
        el("line", { x1: px, y1: py, x2: px + dx, y2: py + dy }, ga);
        el("circle", { cx: px, cy: py, r: 3.2 }, ga);
        const anchor = a.anchor || (px + dx > W - 150 ? "end" : px + dx < m.l + 80 ? "start" : "middle");
        const lines = String(a.label).split("\n");
        lines.forEach((ln, k) => {
          const t = el("text", { x: px + dx, y: py + dy - 6 - (lines.length - 1 - k) * 15, "text-anchor": anchor }, ga);
          t.textContent = ln;
        });
      });
      // hover
      const gh = el("g", { class: "hover", style: "opacity:0" }, svg);
      const vl = el("line", { y1: m.t, y2: m.t + ih }, gh);
      const dots = cfg.series.map((s, i) => el("circle", { r: 3.5, fill: s.color || [C.accent, C.blue, C.up, C.down, C.violet][i] }, gh));
      const hit = el("rect", { x: m.l, y: m.t, width: iw, height: ih, fill: "transparent" }, svg);
      hit.addEventListener("mousemove", (ev) => {
        const r = svg.getBoundingClientRect();
        const sx = ((ev.clientX - r.left) / r.width) * W;
        const xv = xmin + ((sx - m.l) / iw) * (xmax - xmin);
        let rows = [];
        let px = sx;
        cfg.series.forEach((s, i) => {
          let best = s.data[0];
          s.data.forEach((d) => { if (Math.abs(d[0] - xv) < Math.abs(best[0] - xv)) best = d; });
          if (i === 0) px = X(best[0]);
          dots[i].setAttribute("cx", X(best[0])); dots[i].setAttribute("cy", Y(Math.max(best[1], useLog ? ymin : -Infinity)));
          rows.push([s.name, best]);
        });
        vl.setAttribute("x1", px); vl.setAttribute("x2", px);
        gh.style.opacity = 1;
        const xm = cfg.xMode === "none" ? "none" : cfg.xMode === "num" ? "num" : cfg.xMode || "month";
        tip.innerHTML = (xm !== "none" ? `<div class="k">${cfg.xLabelTip ? cfg.xLabelTip + " " : ""}${fmtDate(rows[0][1][0], xm)}</div>` : "") +
          rows.map(([n, d]) => `<div>${cfg.series.length > 1 ? `<span class="k">${n}:</span> ` : ""}${cfg.yPrefix || ""}${fmtNum(d[1], cfg.decimals)}${cfg.ySuffix || ""}</div>`).join("");
        tip.style.opacity = 1;
        const left = (px / W) * r.width;
        tip.style.left = Math.min(left + 12, r.width - tip.offsetWidth - 4) + "px";
        tip.style.top = "6px";
      });
      hit.addEventListener("mouseleave", () => { gh.style.opacity = 0; tip.style.opacity = 0; });

      // animation
      paths.forEach((p) => {
        const L = p.getTotalLength();
        p.style.strokeDasharray = p.getAttribute("stroke-dasharray") ? null : L;
        if (!p.getAttribute("stroke-dasharray")) p.style.strokeDashoffset = instant ? 0 : L;
      });
      const go = () => {
        paths.forEach((p) => {
          if (p.getAttribute("stroke-dasharray")) return;
          p.style.transition = `stroke-dashoffset ${cfg.duration || 2200}ms cubic-bezier(.4,.1,.2,1)`;
          requestAnimationFrame(() => (p.style.strokeDashoffset = 0));
        });
        setTimeout(() => svg.classList.add("drawn"), instant ? 0 : (cfg.duration || 2200) * 0.7);
      };
      if (instant) { svg.classList.add("drawn"); } else onVisible(svg, go);
    }
    draw(false);
  }

  /* ---------------- BAR CHART (horizontal) ---------------- */
  function bars(fig, cfg) {
    header(fig, cfg);
    const wrap = h("div"); fig.appendChild(wrap);
    caption(fig, cfg);
    const max = cfg.max || Math.max(...cfg.items.map((i) => Math.abs(i[1])));
    const rowH = 30, W = 720, labelW = cfg.labelWidth || 190, H = cfg.items.length * rowH + 8;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot" }, wrap);
    const rects = [];
    cfg.items.forEach((it, i) => {
      const y = i * rowH + 4;
      const t = el("text", { x: labelW - 12, y: y + 17, "text-anchor": "end" }, svg);
      t.textContent = it[0]; t.style.fill = "#bdb9b0"; t.style.fontSize = "14px";
      el("rect", { x: labelW, y: y + 5, width: W - labelW - 70, height: 16, fill: "#161619" }, svg);
      const w = ((W - labelW - 70) * Math.abs(it[1])) / max;
      const r = el("rect", { x: labelW, y: y + 5, width: 0, height: 16, fill: it[2] || C.accent, opacity: 0.85 }, svg);
      r.dataset.w = w; rects.push(r);
      const v = el("text", { x: labelW + w + 8, y: y + 18 }, svg);
      v.textContent = (cfg.prefix || "") + fmtNum(it[1], cfg.decimals) + (cfg.suffix || "");
      v.style.fill = "#e8e5de"; v.style.opacity = 0; v.style.transition = "opacity .6s ease " + (0.5 + i * 0.06) + "s";
      r._v = v;
    });
    onVisible(svg, () => rects.forEach((r, i) => {
      setTimeout(() => {
        const w = +r.dataset.w; let t0 = null;
        const step = (ts) => { t0 = t0 || ts; const k = Math.min(1, (ts - t0) / 900); r.setAttribute("width", w * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step); r._v.style.opacity = 1;
      }, i * 60);
    }));
  }

  /* ---------------- COLUMN CHART (vertical) ---------------- */
  function columns(fig, cfg) {
    header(fig, cfg);
    const wrap = h("div"); wrap.style.position = "relative"; fig.appendChild(wrap);
    caption(fig, cfg);
    const W = 720, H = cfg.height || 280, m = { t: 20, r: 10, b: 40, l: 46 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot" }, wrap);
    const max = cfg.max || Math.max(...cfg.items.map((i) => i[1]));
    const yt = linTicks(0, max, 4);
    const ymax = Math.max(max, yt[yt.length - 1]);
    const gg = el("g", { class: "grid" }, svg);
    yt.forEach((v) => {
      const y = m.t + ih - (v / ymax) * ih;
      el("line", { x1: m.l, x2: W - m.r, y1: y, y2: y }, gg);
      const t = el("text", { x: m.l - 8, y: y + 4, "text-anchor": "end" }, gg); t.textContent = fmtNum(v) + (cfg.suffix || "");
    });
    const bw = iw / cfg.items.length;
    const rs = [];
    cfg.items.forEach((it, i) => {
      const hgt = (it[1] / ymax) * ih;
      const x = m.l + i * bw + bw * 0.18;
      const r = el("rect", { x, y: m.t + ih, width: bw * 0.64, height: 0, fill: it[2] || C.accent, opacity: 0.85 }, svg);
      r.dataset.h = hgt; rs.push(r);
      const lab = el("text", { x: x + bw * 0.32, y: H - 22, "text-anchor": "middle" }, svg); lab.textContent = it[0];
      const val = el("text", { x: x + bw * 0.32, y: m.t + ih - hgt - 6, "text-anchor": "middle" }, svg);
      val.textContent = it[3] != null ? it[3] : fmtNum(it[1]) + (cfg.suffix || "");
      val.style.fill = "#e8e5de"; val.style.opacity = 0; val.style.transition = `opacity .5s ${0.4 + i * 0.05}s`; r._v = val;
    });
    if (cfg.xLabel) { const t = el("text", { x: W / 2, y: H - 4, "text-anchor": "middle" }, svg); t.textContent = cfg.xLabel; }
    onVisible(svg, () => rs.forEach((r, i) => {
      setTimeout(() => {
        const hh = +r.dataset.h; let t0 = null;
        const step = (ts) => { t0 = t0 || ts; const k = Math.min(1, (ts - t0) / 700); const e = 1 - Math.pow(1 - k, 3);
          r.setAttribute("height", hh * e); r.setAttribute("y", m.t + ih - hh * e); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step); r._v.style.opacity = 1;
      }, i * 50);
    }));
  }

  /* ---------------- SCATTER (risk vs return) ---------------- */
  function scatter(fig, cfg) {
    header(fig, cfg);
    const wrap = h("div"); fig.appendChild(wrap);
    caption(fig, cfg);
    const W = 720, H = 340, m = { t: 20, r: 30, b: 44, l: 54 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot" }, wrap);
    const xmax = cfg.xMax, ymax = cfg.yMax, ymin = cfg.yMin || 0;
    const X = (v) => m.l + (v / xmax) * iw, Y = (v) => m.t + ih - ((v - ymin) / (ymax - ymin)) * ih;
    const gg = el("g", { class: "grid" }, svg);
    linTicks(ymin, ymax, 5).forEach((v) => { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v) }, gg);
      const t = el("text", { x: m.l - 8, y: Y(v) + 4, "text-anchor": "end" }, gg); t.textContent = v + "%"; });
    linTicks(0, xmax, 6).forEach((v) => { const t = el("text", { x: X(v), y: H - 24, "text-anchor": "middle" }, gg); t.textContent = v + "%"; });
    const xl = el("text", { x: m.l + iw / 2, y: H - 4, "text-anchor": "middle" }, svg); xl.textContent = cfg.xLabel;
    const yl = el("text", { x: m.l, y: 10 }, svg); yl.textContent = cfg.yLabel;
    // trend line
    const tl = el("path", { d: `M${X(0)},${Y(cfg.rf || 6)} L${X(xmax * 0.95)},${Y((cfg.rf || 6) + xmax * 0.95 * (cfg.slope || 0.33))}`, stroke: C.muted, "stroke-dasharray": "3 4", fill: "none" }, svg);
    tl.style.opacity = 0; tl.style.transition = "opacity 1s 1s";
    const pts = cfg.points.map((p, i) => {
      const g = el("g", { style: `opacity:0;transition:opacity .6s ${0.2 + i * 0.15}s` }, svg);
      el("circle", { cx: X(p[1]), cy: Y(p[2]), r: 5, fill: p[3] || C.accent }, g);
      const t = el("text", { x: X(p[1]) + 9, y: Y(p[2]) - 8 }, g); t.textContent = p[0]; t.style.fill = "#e8e5de"; t.style.fontSize = "13px";
      return g;
    });
    onVisible(svg, () => { pts.forEach((g) => (g.style.opacity = 1)); tl.style.opacity = 1; });
  }

  /* ---------------- SUPPLY & DEMAND (interactive) ---------------- */
  function supplyDemand(fig, cfg) {
    header(fig, cfg);
    const wrap = h("div"); fig.appendChild(wrap);
    const ctr = h("div", "controls",
      `<label>Demand shift <output id="dO">0</output><input type="range" min="-30" max="30" value="0" id="dS"></label>
       <label>Supply shift <output id="sO">0</output><input type="range" min="-30" max="30" value="0" id="sS"></label>`);
    fig.appendChild(ctr);
    const ro = h("div", "readout", `<div>Equilibrium price<b id="pE">–</b></div><div>Equilibrium quantity<b id="qE">–</b></div><div>What happened<b id="wE" style="font-size:17px;font-style:italic">Start here</b></div>`);
    fig.appendChild(ro);
    caption(fig, cfg);
    const W = 720, H = 340, m = { t: 20, r: 30, b: 40, l: 50 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot" }, wrap);
    const X = (q) => m.l + (q / 100) * iw, Y = (p) => m.t + ih - (p / 100) * ih;
    el("line", { x1: m.l, y1: m.t, x2: m.l, y2: m.t + ih, stroke: C.line }, svg);
    el("line", { x1: m.l, y1: m.t + ih, x2: W - m.r, y2: m.t + ih, stroke: C.line }, svg);
    const t1 = el("text", { x: m.l - 10, y: m.t + 4, "text-anchor": "end" }, svg); t1.textContent = "Price";
    const t2 = el("text", { x: W - m.r, y: H - 12, "text-anchor": "end" }, svg); t2.textContent = "Quantity";
    const ghostD = el("line", { stroke: C.blue, "stroke-dasharray": "3 4", opacity: 0.35 }, svg);
    const ghostS = el("line", { stroke: C.accent, "stroke-dasharray": "3 4", opacity: 0.35 }, svg);
    const dL = el("line", { stroke: C.blue, "stroke-width": 2 }, svg);
    const sL = el("line", { stroke: C.accent, "stroke-width": 2 }, svg);
    const dT = el("text", {}, svg); dT.textContent = "Demand"; dT.style.fill = C.blue;
    const sT = el("text", {}, svg); sT.textContent = "Supply"; sT.style.fill = C.accent;
    const gx = el("line", { stroke: C.muted, "stroke-dasharray": "2 3" }, svg);
    const gy = el("line", { stroke: C.muted, "stroke-dasharray": "2 3" }, svg);
    const pt = el("circle", { r: 5, fill: "#0b0b0c", stroke: C.text, "stroke-width": 1.5 }, svg);
    // Demand: P = 90 - 0.8Q + d ; Supply: P = 10 + 0.8Q - s  (s>0 means more supply -> curve shifts right/down)
    const setLine = (ln, q1, p1, q2, p2) => { ln.setAttribute("x1", X(q1)); ln.setAttribute("y1", Y(p1)); ln.setAttribute("x2", X(q2)); ln.setAttribute("y2", Y(p2)); };
    setLine(ghostD, 0, 90, 100, 10); setLine(ghostS, 0, 10, 100, 90);
    const dS = ctr.querySelector("#dS"), sS = ctr.querySelector("#sS");
    function upd() {
      const d = +dS.value, s = +sS.value;
      ctr.querySelector("#dO").textContent = (d > 0 ? "+" : "") + d;
      ctr.querySelector("#sO").textContent = (s > 0 ? "+" : "") + s;
      setLine(dL, 0, 90 + d, 100, 10 + d);
      setLine(sL, 0, 10 - s, 100, 90 - s);
      dT.setAttribute("x", X(84)); dT.setAttribute("y", Y(10 + d + 0.16 * 80) + 18);
      sT.setAttribute("x", X(84)); sT.setAttribute("y", Y(90 - s - 0.16 * 80) - 8);
      const q = (80 + d + s) / 1.6, p = 90 + d - 0.8 * q;
      pt.setAttribute("cx", X(q)); pt.setAttribute("cy", Y(p));
      gx.setAttribute("x1", m.l); gx.setAttribute("x2", X(q)); gx.setAttribute("y1", Y(p)); gx.setAttribute("y2", Y(p));
      gy.setAttribute("x1", X(q)); gy.setAttribute("x2", X(q)); gy.setAttribute("y1", Y(p)); gy.setAttribute("y2", m.t + ih);
      ro.querySelector("#pE").textContent = "₹" + p.toFixed(1);
      ro.querySelector("#qE").textContent = q.toFixed(1) + " units";
      let w = "Balanced market";
      if (d > 0 && s === 0) w = "More buyers → price up, quantity up";
      else if (d < 0 && s === 0) w = "Fewer buyers → price down, quantity down";
      else if (s > 0 && d === 0) w = "More supply → price down, quantity up";
      else if (s < 0 && d === 0) w = "Less supply → price up, quantity down";
      else if (d !== 0 || s !== 0) w = "Both shifted — net effect depends on size";
      ro.querySelector("#wE").textContent = w;
    }
    dS.oninput = sS.oninput = upd; upd();
  }

  /* ---------------- COMPOUNDING / SIP ---------------- */
  function compound(fig, cfg) {
    header(fig, cfg);
    const ctr = h("div", "controls",
      `<label>Monthly investment (₹) <output id="a">5,000</output><input type="range" min="500" max="50000" step="500" value="5000" id="A"></label>
       <label>Expected annual return <output id="r">12%</output><input type="range" min="1" max="20" step="0.5" value="12" id="R"></label>
       <label>Years <output id="y">25</output><input type="range" min="1" max="40" value="25" id="Yr"></label>`);
    const wrap = h("div"); wrap.style.position = "relative";
    fig.appendChild(ctr); fig.appendChild(wrap);
    const ro = h("div", "readout", `<div>You invest<b id="inv">–</b></div><div>Growth earned<b id="gain">–</b></div><div>Final value<b id="fv">–</b></div>`);
    fig.appendChild(ro);
    caption(fig, cfg);
    const W = 720, H = 260, m = { t: 14, r: 12, b: 30, l: 64 }, iw = W - m.l - m.r, ih = H - m.t - m.b;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot" }, wrap);
    const gg = el("g", { class: "grid" }, svg);
    const aInv = el("path", { fill: C.blue, opacity: 0.35 }, svg);
    const aTot = el("path", { fill: C.accent, opacity: 0.22 }, svg);
    const lTot = el("path", { fill: "none", stroke: C.accent, "stroke-width": 1.8 }, svg);
    const lInv = el("path", { fill: "none", stroke: C.blue, "stroke-width": 1.4 }, svg);
    const fmtR = (v) => v >= 1e7 ? "₹" + (v / 1e7).toFixed(2) + " Cr" : v >= 1e5 ? "₹" + (v / 1e5).toFixed(2) + " L" : "₹" + Math.round(v).toLocaleString("en-IN");
    const inputs = ctr.querySelectorAll("input");
    function upd() {
      const A = +ctr.querySelector("#A").value, R = +ctr.querySelector("#R").value, Yr = +ctr.querySelector("#Yr").value;
      ctr.querySelector("#a").textContent = A.toLocaleString("en-IN");
      ctr.querySelector("#r").textContent = R + "%";
      ctr.querySelector("#y").textContent = Yr;
      const i = R / 100 / 12; let v = 0; const pts = [[0, 0, 0]];
      for (let k = 1; k <= Yr * 12; k++) { v = (v + A) * (1 + i); if (k % 3 === 0 || k === Yr * 12) pts.push([k / 12, A * k, v]); }
      const max = pts[pts.length - 1][2];
      const X = (t) => m.l + (t / Yr) * iw, Y = (val) => m.t + ih - (val / max) * ih;
      gg.innerHTML = "";
      linTicks(0, max, 4).forEach((t) => { el("line", { x1: m.l, x2: W - m.r, y1: Y(t), y2: Y(t) }, gg);
        const tx = el("text", { x: m.l - 8, y: Y(t) + 4, "text-anchor": "end" }, gg); tx.textContent = fmtR(t).replace(".00", ""); });
      linTicks(0, Yr, Math.min(Yr, 8)).forEach((t) => { const tx = el("text", { x: X(t), y: H - 8, "text-anchor": "middle" }, gg); tx.textContent = "Yr " + t; });
      const path = (k) => pts.map((p, j) => (j ? "L" : "M") + X(p[0]).toFixed(1) + "," + Y(p[k]).toFixed(1)).join("");
      const base = `L${X(Yr)},${Y(0)}L${X(0)},${Y(0)}Z`;
      aInv.setAttribute("d", path(1) + base); aTot.setAttribute("d", path(2) + base);
      lTot.setAttribute("d", path(2)); lInv.setAttribute("d", path(1));
      const inv = A * Yr * 12;
      ro.querySelector("#inv").textContent = fmtR(inv);
      ro.querySelector("#gain").textContent = fmtR(v - inv);
      ro.querySelector("#fv").textContent = fmtR(v);
    }
    inputs.forEach((i) => (i.oninput = upd)); upd();
  }

  /* ---------------- INTRINSIC VALUE (simple) ---------------- */
  function valuation(fig, cfg) {
    header(fig, cfg);
    const ctr = h("div", "controls",
      `<label>Current EPS (₹) <output id="e">50</output><input type="range" min="5" max="200" value="50" id="E"></label>
       <label>EPS growth / yr, next 5 yrs <output id="g">15%</output><input type="range" min="0" max="35" value="15" id="G"></label>
       <label>Exit P/E in year 5 <output id="pe">20</output><input type="range" min="5" max="60" value="20" id="PE"></label>
       <label>Your required return <output id="r">12%</output><input type="range" min="6" max="25" value="12" id="R"></label>
       <label>Market price today (₹) <output id="p">1,200</output><input type="range" min="100" max="5000" step="50" value="1200" id="P"></label>`);
    fig.appendChild(ctr);
    const ro = h("div", "readout", `<div>EPS in year 5<b id="e5">–</b></div><div>Expected price yr 5<b id="p5">–</b></div><div>Value today<b id="iv">–</b></div><div>Verdict<b id="vd" style="font-size:18px;font-style:italic">–</b></div>`);
    fig.appendChild(ro);
    caption(fig, cfg);
    const q = (s) => ctr.querySelector(s);
    function upd() {
      const E = +q("#E").value, G = +q("#G").value / 100, PE = +q("#PE").value, R = +q("#R").value / 100, P = +q("#P").value;
      q("#e").textContent = E; q("#g").textContent = Math.round(G * 100) + "%"; q("#pe").textContent = PE; q("#r").textContent = Math.round(R * 100) + "%"; q("#p").textContent = P.toLocaleString("en-IN");
      const e5 = E * Math.pow(1 + G, 5), p5 = e5 * PE, iv = p5 / Math.pow(1 + R, 5);
      const mos = (iv - P) / iv;
      ro.querySelector("#e5").textContent = "₹" + e5.toFixed(1);
      ro.querySelector("#p5").textContent = "₹" + Math.round(p5).toLocaleString("en-IN");
      ro.querySelector("#iv").textContent = "₹" + Math.round(iv).toLocaleString("en-IN");
      const vd = ro.querySelector("#vd");
      if (mos > 0.25) { vd.textContent = "Cheap: " + Math.round(mos * 100) + "% margin of safety"; vd.style.color = C.up; }
      else if (mos > 0) { vd.textContent = "Slightly below value — thin safety margin"; vd.style.color = C.accent; }
      else { vd.textContent = "Price is " + Math.round(-mos * 100) + "% above estimated value"; vd.style.color = C.down; }
    }
    ctr.querySelectorAll("input").forEach((i) => (i.oninput = upd)); upd();
  }

  /* ---------------- ORDER BOOK ---------------- */
  function orderBook(fig, cfg) {
    header(fig, cfg);
    const box = h("div"); fig.appendChild(box);
    const btns = h("div", "btn-row", `<button class="btn" data-a="buy">Market BUY 300 shares</button><button class="btn" data-a="sell">Market SELL 300 shares</button><button class="btn" data-a="limit">Place limit BUY 200 @ ₹100.70</button><button class="btn" data-a="reset">Reset</button>`);
    fig.appendChild(btns);
    const log = h("div", "ob-log", "Last traded price: <b class='num' style='color:#e8e5de'>₹100.60</b>. Try a market order and watch which orders it eats.");
    fig.appendChild(log);
    caption(fig, cfg);
    let asks, bids, ltp;
    const reset = () => { asks = [[101.5, 300], [101.2, 200], [101.0, 150], [100.8, 100]]; bids = [[100.5, 120], [100.3, 250], [100.0, 400], [99.8, 300]]; ltp = 100.6; };
    function render(flash) {
      const row = (side, [p, q]) => `<tr class="${side}${flash && flash.includes(side + p) ? " flash" : ""}"><td>₹${p.toFixed(2)}</td><td>${q}</td></tr>`;
      const spread = asks.length && bids.length ? (asks[asks.length - 1][0] - bids[0][0]).toFixed(2) : "–";
      box.innerHTML = `<div class="ob"><div><table><thead><tr><th>Ask (sellers)</th><th>Qty</th></tr></thead><tbody>${asks.map((a) => row("ask", a)).join("")}</tbody></table></div>
        <div><table><thead><tr><th>Bid (buyers)</th><th>Qty</th></tr></thead><tbody>${bids.map((b) => row("bid", b)).join("")}</tbody></table></div></div>
        <div class="small muted" style="margin-top:8px">Spread (best ask − best bid): <span class="num" style="color:#e8e5de">₹${spread}</span></div>`;
    }
    function market(side, qty) {
      const book = side === "buy" ? asks : bids;
      const fills = [], flash = [];
      while (qty > 0 && book.length) {
        const lvl = side === "buy" ? book[book.length - 1] : book[0];
        const take = Math.min(qty, lvl[1]);
        fills.push([lvl[0], take]); flash.push((side === "buy" ? "ask" : "bid") + lvl[0]);
        lvl[1] -= take; qty -= take; ltp = lvl[0];
        if (lvl[1] === 0) side === "buy" ? book.pop() : book.shift();
      }
      const tot = fills.reduce((s, f) => s + f[1], 0);
      const avg = fills.reduce((s, f) => s + f[0] * f[1], 0) / (tot || 1);
      render(flash);
      log.innerHTML = `Filled ${tot} shares across ${fills.length} price level${fills.length > 1 ? "s" : ""}: ${fills.map((f) => f[1] + " @ ₹" + f[0].toFixed(2)).join(", ")}. Average price <b class="num" style="color:#e8e5de">₹${avg.toFixed(2)}</b>. Last traded price is now <b class="num" style="color:${side === "buy" ? C.up : C.down}">₹${ltp.toFixed(2)}</b>.` +
        (qty > 0 ? " Book ran out of liquidity — " + qty + " shares unfilled!" : "") +
        `<br><i>Notice the price moved because you consumed liquidity. That gap between expected and actual price is called <b>slippage</b>.</i>`;
    }
    btns.addEventListener("click", (e) => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === "reset") { reset(); render(); log.innerHTML = "Book reset. Last traded price ₹100.60."; }
      else if (a === "limit") {
        if (bids.find((b) => b[0] === 100.7)) { log.textContent = "You already have a bid at ₹100.70 sitting in the book."; return; }
        bids.unshift([100.7, 200]); render(["bid100.7"]);
        log.innerHTML = "Your limit order did <b>not</b> trade — no seller is willing to go as low as ₹100.70 yet. It now sits at the top of the bid side as the <b>best bid</b>, narrowing the spread. Limit orders <i>provide</i> liquidity; market orders <i>take</i> it.";
      } else market(a, 300);
    });
    reset(); render();
  }

  /* ---------------- CANDLESTICKS ---------------- */
  function candles(fig, cfg) {
    header(fig, cfg);
    const wrap = h("div"); wrap.style.position = "relative"; fig.appendChild(wrap);
    const tip = h("div", "tip"); wrap.appendChild(tip);
    caption(fig, cfg);
    // deterministic pseudo-random walk
    let seed = cfg.seed || 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const n = cfg.n || 70, data = []; let p = 100;
    for (let i = 0; i < n; i++) {
      const drift = i < 25 ? 0.25 : i < 42 ? -0.45 : 0.55;
      const o = p, c = o + (rnd() - 0.5) * 3.2 + drift;
      const hi = Math.max(o, c) + rnd() * 1.6, lo = Math.min(o, c) - rnd() * 1.6;
      const v = 40 + rnd() * 60 + Math.abs(c - o) * 18;
      data.push({ o, h: hi, l: lo, c, v }); p = c;
    }
    const W = 720, H = 360, m = { t: 14, r: 50, b: 20, l: 10 }, ph = 250, vh = 60;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot" }, wrap);
    const ymin = Math.min(...data.map((d) => d.l)) - 1, ymax = Math.max(...data.map((d) => d.h)) + 1;
    const vmax = Math.max(...data.map((d) => d.v));
    const bw = (W - m.l - m.r) / n;
    const X = (i) => m.l + i * bw + bw / 2, Y = (v) => m.t + ph - ((v - ymin) / (ymax - ymin)) * ph;
    const gg = el("g", { class: "grid" }, svg);
    linTicks(ymin, ymax, 5).forEach((v) => { el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v) }, gg);
      const t = el("text", { x: W - m.r + 6, y: Y(v) + 4 }, gg); t.textContent = v.toFixed(0); });
    const vlab = el("text", { x: W - m.r + 6, y: H - m.b }, svg); vlab.textContent = "Vol";
    const gs = [];
    data.forEach((d, i) => {
      const col = d.c >= d.o ? C.up : C.down;
      const g = el("g", { style: "opacity:0;transition:opacity .25s" }, svg);
      el("line", { x1: X(i), x2: X(i), y1: Y(d.h), y2: Y(d.l), stroke: col }, g);
      el("rect", { x: X(i) - bw * 0.32, width: bw * 0.64, y: Y(Math.max(d.o, d.c)), height: Math.max(1, Math.abs(Y(d.o) - Y(d.c))), fill: d.c >= d.o ? "#0b0b0c" : col, stroke: col }, g);
      const vhh = (d.v / vmax) * vh;
      el("rect", { x: X(i) - bw * 0.32, width: bw * 0.64, y: H - m.b - vhh, height: vhh, fill: col, opacity: 0.35 }, g);
      gs.push(g);
    });
    // moving average (10)
    const ma = data.map((d, i) => i < 9 ? null : data.slice(i - 9, i + 1).reduce((s, x) => s + x.c, 0) / 10);
    const maPath = el("path", { d: ma.map((v, i) => v == null ? "" : (i === 9 ? "M" : "L") + X(i) + "," + Y(v)).join(""), fill: "none", stroke: C.blue, "stroke-width": 1.4, opacity: 0 }, svg);
    maPath.style.transition = "opacity 1s";
    const lg = el("text", { x: m.l + 4, y: m.t + 10 }, svg); lg.textContent = "— 10-day moving average"; lg.style.fill = C.blue;
    const hit = el("rect", { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: "transparent" }, svg);
    hit.addEventListener("mousemove", (ev) => {
      const r = svg.getBoundingClientRect(); const sx = ((ev.clientX - r.left) / r.width) * W;
      const i = Math.max(0, Math.min(n - 1, Math.floor((sx - m.l) / bw))); const d = data[i];
      tip.innerHTML = `<div class="k">Day ${i + 1}</div>O ${d.o.toFixed(2)} &nbsp;H ${d.h.toFixed(2)}<br>L ${d.l.toFixed(2)} &nbsp;C <span style="color:${d.c >= d.o ? C.up : C.down}">${d.c.toFixed(2)}</span>`;
      tip.style.opacity = 1; tip.style.left = Math.min((X(i) / W) * r.width + 12, r.width - 150) + "px"; tip.style.top = "8px";
    });
    hit.addEventListener("mouseleave", () => (tip.style.opacity = 0));
    onVisible(svg, () => { gs.forEach((g, i) => setTimeout(() => (g.style.opacity = 1), i * 22)); setTimeout(() => (maPath.style.opacity = 1), n * 22); });
  }

  /* ---------------- DILUTION / CAP TABLE ---------------- */
  function dilution(fig, cfg) {
    header(fig, cfg);
    const ctr = h("div", "controls",
      `<label>Seed: raise / pre-money ($M) <output id="s">1 / 4</output><input type="range" min="0.5" max="3" step="0.25" value="1" id="sr"><input type="range" min="2" max="15" step="0.5" value="4" id="sp"></label>
       <label>Series A: raise / pre-money ($M) <output id="a">5 / 20</output><input type="range" min="2" max="20" step="1" value="5" id="ar"><input type="range" min="8" max="80" step="2" value="20" id="ap"></label>
       <label>Series B: raise / pre-money ($M) <output id="b">20 / 80</output><input type="range" min="5" max="60" step="5" value="20" id="br"><input type="range" min="30" max="300" step="10" value="80" id="bp"></label>`);
    fig.appendChild(ctr);
    const wrap = h("div"); fig.appendChild(wrap);
    const ro = h("div", "readout", `<div>Founders after Series B<b id="fo">–</b></div><div>Founders' stake worth (post-B)<b id="fw">–</b></div><div>Seed investor's return on paper<b id="sx">–</b></div>`);
    fig.appendChild(ro);
    caption(fig, cfg);
    const cols = { Founders: C.accent, "Option pool": C.violet, Seed: C.blue, "Series A": C.up, "Series B": C.down };
    const q = (s) => ctr.querySelector(s);
    function upd() {
      const sr = +q("#sr").value, sp = +q("#sp").value, ar = +q("#ar").value, ap = +q("#ap").value, br = +q("#br").value, bp = +q("#bp").value;
      q("#s").textContent = sr + " / " + sp; q("#a").textContent = ar + " / " + ap; q("#b").textContent = br + " / " + bp;
      const stages = [];
      let own = { Founders: 90, "Option pool": 10 };
      stages.push(["Founding", { ...own }]);
      const round = (name, raise, pre) => { const post = pre + raise; const k = pre / post; for (const key in own) own[key] *= k; own[name] = (raise / post) * 100; stages.push([name, { ...own }, post]); };
      round("Seed", sr, sp); round("Series A", ar, ap); round("Series B", br, bp);
      const W = 720, H = 220, bwid = 120, gap = (W - 4 * bwid) / 5;
      wrap.innerHTML = "";
      const svg = el("svg", { viewBox: `0 0 ${W} ${H + 40}`, class: "plot" }, wrap);
      stages.forEach(([nm, o], i) => {
        let y = 0; const x = gap + i * (bwid + gap);
        Object.keys(cols).forEach((k) => {
          if (!o[k]) return; const hh = (o[k] / 100) * H;
          el("rect", { x, y: y + 4, width: bwid, height: Math.max(0, hh - 1), fill: cols[k], opacity: 0.8 }, svg);
          if (hh > 16) { const t = el("text", { x: x + bwid / 2, y: y + 4 + hh / 2 + 4, "text-anchor": "middle" }, svg); t.textContent = o[k].toFixed(1) + "%"; t.style.fill = "#0b0b0c"; t.style.fontSize = "12px"; }
          y += hh;
        });
        const t = el("text", { x: x + bwid / 2, y: H + 24, "text-anchor": "middle" }, svg); t.textContent = nm; t.style.fill = "#bdb9b0";
      });
      const lg = el("g", {}, svg); let lx = 4;
      Object.keys(cols).forEach((k) => { el("rect", { x: lx, y: H + 30, width: 9, height: 9, fill: cols[k] }, lg); const t = el("text", { x: lx + 14, y: H + 39 }, lg); t.textContent = k; lx += 24 + k.length * 7; });
      const fB = stages[3][1].Founders, postB = stages[3][2];
      ro.querySelector("#fo").textContent = fB.toFixed(1) + "%";
      ro.querySelector("#fw").textContent = "$" + ((fB / 100) * postB).toFixed(1) + "M";
      const seedNow = (stages[3][1].Seed / 100) * postB;
      ro.querySelector("#sx").textContent = (seedNow / sr).toFixed(1) + "×";
    }
    ctr.querySelectorAll("input").forEach((i) => (i.oninput = upd)); upd();
  }

  /* ---------------- WORLD MAP (d3 via CDN, graceful fallback) ---------------- */
  function worldMap(fig, cfg) {
    header(fig, cfg);
    const wrap = h("div", "map-wrap"); fig.appendChild(wrap);
    const panel = h("div", "map-panel", `<p class="muted" style="margin:0">Click a highlighted country to see its market, its main index, and how it moves India.</p>`);
    fig.appendChild(panel);
    caption(fig, cfg);
    const info = cfg.countries; // {id: {...}}
    function show(id) {
      const c = info[id]; if (!c) return;
      wrap.querySelectorAll("path.sel").forEach((p) => p.classList.remove("sel"));
      const p = wrap.querySelector(`path[data-id="${id}"]`); if (p) p.classList.add("sel");
      panel.innerHTML = `<h4>${c.name}</h4><div class="kv"><span>Exchange: <b>${c.ex}</b></span><span>Benchmark: <b>${c.idx}</b></span><span>Central bank: <b>${c.cb}</b></span><span>Currency: <b>${c.cur}</b></span></div><p>${c.why}</p><p><span style="color:${C.up}">India link —</span> ${c.india}</p>`;
    }
    const load = (src) => new Promise((res, rej) => { if (src.test()) return res(); const s = document.createElement("script"); s.src = src.url; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    Promise.all([
      load({ url: "https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js", test: () => window.d3 }),
    ]).then(() => load({ url: "https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js", test: () => window.topojson }))
      .then(() => fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then((r) => r.json()))
      .then((world) => {
        const W = 960, H = 470;
        const svg = d3.select(wrap).append("svg").attr("viewBox", `0 0 ${W} ${H}`).attr("class", "plot");
        const proj = d3.geoNaturalEarth1().fitExtent([[4, 4], [W - 4, H - 4]], { type: "Sphere" });
        const path = d3.geoPath(proj);
        svg.append("path").attr("class", "graticule").attr("d", path(d3.geoGraticule10()));
        const feats = topojson.feature(world, world.objects.countries).features.filter((f) => f.id !== "010");
        svg.selectAll("path.land").data(feats).enter().append("path")
          .attr("class", (d) => "land" + (info[+d.id] ? " key" : "") + (+d.id === 356 ? " india" : ""))
          .attr("data-id", (d) => +d.id).attr("d", path)
          .style("opacity", 0).transition().delay((d, i) => i * 4).duration(500).style("opacity", 1);
        svg.selectAll("path.land.key").on("click", (e, d) => show(+d.id)).append("title").text((d) => info[+d.id].name);
        (cfg.hubs || []).forEach((hb, i) => {
          const [x, y] = proj([hb[2], hb[1]]);
          svg.append("circle").attr("class", "hub-ring").attr("cx", x).attr("cy", y).attr("r", 3).style("animation-delay", i * 0.3 + "s");
          svg.append("circle").attr("class", "hub").attr("cx", x).attr("cy", y).attr("r", 2.6).append("title").text(hb[0]);
        });
        show(356);
      })
      .catch(() => {
        wrap.innerHTML = `<div class="grid-3">${Object.keys(info).map((id) => `<button class="card" data-id="${id}" style="text-align:left;cursor:pointer;color:inherit;font:inherit"><span class="tag">${info[id].idx}</span><h4>${info[id].name}</h4></button>`).join("")}</div>`;
        wrap.querySelectorAll("button").forEach((b) => (b.onclick = () => show(+b.dataset.id)));
        show(356);
      });
  }

  /* ---------------- MONEY MULTIPLIER (textbook model) ---------------- */
  function multiplier(fig, cfg) {
    header(fig, cfg);
    const ctr = h("div", "controls",
      `<label>First deposit (₹) <output id="d">1,00,000</output><input type="range" min="10000" max="500000" step="10000" value="100000" id="D"></label>
       <label>Reserve ratio (cash banks keep back) <output id="r">10%</output><input type="range" min="3" max="50" step="1" value="10" id="Rr"></label>`);
    fig.appendChild(ctr);
    const wrap = h("div"); fig.appendChild(wrap);
    const ro = h("div", "readout", `<div>Multiplier (1 ÷ ratio)<b id="mm">–</b></div><div>Total deposits created<b id="td">–</b></div><div>Total new loans<b id="tl">–</b></div>`);
    fig.appendChild(ro);
    caption(fig, cfg);
    const W = 720, H = 250, m = { t: 16, r: 10, b: 34, l: 64 }, iw = W - m.l - m.r, ih = H - m.t - m.b, N = 12;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot" }, wrap);
    const fmtR = (v) => v >= 1e7 ? "₹" + (v / 1e7).toFixed(2) + " Cr" : v >= 1e5 ? "₹" + (v / 1e5).toFixed(2) + " L" : "₹" + Math.round(v).toLocaleString("en-IN");
    const q = (s) => ctr.querySelector(s);
    function upd() {
      const D = +q("#D").value, r = +q("#Rr").value / 100;
      q("#d").textContent = D.toLocaleString("en-IN"); q("#r").textContent = Math.round(r * 100) + "%";
      svg.innerHTML = "";
      const bw = iw / N, rounds = [];
      for (let i = 0; i < N; i++) rounds.push(D * Math.pow(1 - r, i));
      const gg = el("g", { class: "grid" }, svg);
      linTicks(0, D, 4).forEach((v) => { const y = m.t + ih - (v / D) * ih; el("line", { x1: m.l, x2: W - m.r, y1: y, y2: y }, gg);
        const t = el("text", { x: m.l - 8, y: y + 4, "text-anchor": "end" }, gg); t.textContent = fmtR(v); });
      rounds.forEach((v, i) => {
        const hh = (v / D) * ih, x = m.l + i * bw + bw * 0.15;
        const kept = v * r, kh = (kept / D) * ih;
        const g = el("g", { style: `opacity:0;transition:opacity .35s ${i * 0.07}s` }, svg);
        el("rect", { x, y: m.t + ih - hh, width: bw * 0.7, height: Math.max(0, hh - kh), fill: C.accent, opacity: 0.85 }, g);
        el("rect", { x, y: m.t + ih - kh, width: bw * 0.7, height: kh, fill: C.blue, opacity: 0.9 }, g);
        const t = el("text", { x: x + bw * 0.35, y: H - 16, "text-anchor": "middle" }, g); t.textContent = "Bank " + (i + 1);
        requestAnimationFrame(() => requestAnimationFrame(() => (g.style.opacity = 1)));
      });
      const lg = el("g", {}, svg);
      el("rect", { x: W - 260, y: m.t, width: 9, height: 9, fill: C.accent }, lg); const a = el("text", { x: W - 246, y: m.t + 9 }, lg); a.textContent = "Lent onward";
      el("rect", { x: W - 160, y: m.t, width: 9, height: 9, fill: C.blue }, lg); const b = el("text", { x: W - 146, y: m.t + 9 }, lg); b.textContent = "Kept as reserves";
      ro.querySelector("#mm").textContent = (1 / r).toFixed(1) + "×";
      ro.querySelector("#td").textContent = fmtR(D / r);
      ro.querySelector("#tl").textContent = fmtR(D / r - D);
    }
    ctr.querySelectorAll("input").forEach((i) => (i.oninput = upd));
    onVisible(svg, upd); upd();
  }

  /* ---------------- MONEY FLOW DIAGRAM (step-through story) ---------------- */
  function moneyFlow(fig, cfg) {
    header(fig, cfg);
    const wrap = h("div"); fig.appendChild(wrap);
    const panel = h("div", "map-panel"); fig.appendChild(panel);
    const nav = h("div", "btn-row", `<button class="btn" data-a="prev">← Previous</button><button class="btn primary" data-a="next">Next step →</button><button class="btn" data-a="all">Show everything</button>`);
    fig.appendChild(nav);
    caption(fig, cfg);
    const W = 760, H = 470;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "plot flow" }, wrap);
    const defs = el("defs", {}, svg);
    [["arr", C.muted], ["arrOn", C.accent]].forEach(([id, col]) => {
      const mk = el("marker", { id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, defs);
      el("path", { d: "M0,0 L10,5 L0,10 z", fill: col }, mk);
    });
    const N = cfg.nodes, nodeEls = {}, edgeEls = {};
    cfg.edges.forEach((e) => {
      const a = N[e.from], b = N[e.to];
      const mx = (a.x + b.x) / 2 + (e.bend || 0), my = (a.y + b.y) / 2 + (e.bendY || 0);
      const g = el("g", { class: "edge" }, svg);
      // clip each end to its box edge (with a small gap) so arrowheads are visible
      const clip = (n, tx, ty) => {
        const dx = tx - n.x, dy = ty - n.y, hw = n.w / 2 + 5, hh = 31;
        const k = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
        return [n.x + dx * k, n.y + dy * k];
      };
      const [x1, y1] = clip(a, mx, my), [x2, y2] = clip(b, mx, my);
      const p = el("path", { d: `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx},${my} ${x2.toFixed(1)},${y2.toFixed(1)}`, fill: "none", stroke: C.line, "stroke-width": 1.6, "marker-end": "url(#arr)", "stroke-dasharray": "5 6", class: "flowline" }, g);
      if (e.both) p.setAttribute("marker-start", "url(#arr)");
      const L = String(e.label).split("\n");
      L.forEach((ln, k) => { const t = el("text", { x: (a.x + b.x) / 2 + (e.bend || 0) * 0.5 + (e.lx || 0), y: (a.y + b.y) / 2 + (e.bendY || 0) * 0.5 + (e.ly || 0) + k * 14, "text-anchor": "middle", class: "elabel" }, g); t.textContent = ln; });
      edgeEls[e.id] = { g, p };
    });
    Object.entries(N).forEach(([id, n]) => {
      const g = el("g", { class: "node" }, svg);
      el("rect", { x: n.x - n.w / 2, y: n.y - 26, width: n.w, height: 52, rx: 4, fill: "#161619", stroke: n.color || C.line }, g);
      const t = el("text", { x: n.x, y: n.y - 3, "text-anchor": "middle", class: "ntitle" }, g); t.textContent = n.label;
      const s = el("text", { x: n.x, y: n.y + 15, "text-anchor": "middle", class: "nsub" }, g); s.textContent = n.sub;
      nodeEls[id] = g;
    });
    let step = 0;
    function show(i) {
      step = Math.max(-1, Math.min(cfg.steps.length - 1, i));
      const all = step === -1;
      const st = all ? null : cfg.steps[step];
      Object.entries(edgeEls).forEach(([id, { g, p }]) => {
        const on = all || st.edges.includes(id);
        g.style.opacity = on ? 1 : 0.18;
        p.setAttribute("stroke", on ? C.accent : C.line);
        p.setAttribute("marker-end", on ? "url(#arrOn)" : "url(#arr)");
        if (p.getAttribute("marker-start")) p.setAttribute("marker-start", on ? "url(#arrOn)" : "url(#arr)");
        p.classList.toggle("moving", on);
      });
      Object.entries(nodeEls).forEach(([id, g]) => (g.style.opacity = all || st.nodes.includes(id) ? 1 : 0.3));
      panel.innerHTML = all
        ? `<h4>The whole machine</h4><p>Every arrow at once. Rules flow down from Parliament and the government; the price of money is set by the MPC; reserves are created by the RBI; most spendable money is created by banks when they lend; cash is printed only to meet demand; and money is destroyed when loans are repaid and taxes are paid.</p>`
        : `<div class="kv"><span>Step <b>${step + 1} of ${cfg.steps.length}</b></span></div><h4>${st.title}</h4><p>${st.text}</p>`;
      nav.querySelector('[data-a="prev"]').disabled = step <= 0 && !all;
    }
    nav.addEventListener("click", (e) => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === "all") show(-1);
      else if (a === "next") show(step === -1 ? 0 : step + 1 >= cfg.steps.length ? 0 : step + 1);
      else show(step === -1 ? 0 : step - 1);
    });
    show(0);
  }

  const R = { line, bars, columns, scatter, supplyDemand, compound, valuation, orderBook, candles, dilution, worldMap, multiplier, moneyFlow };
  window.Charts = {
    render(fig, cfg) {
      const fn = R[cfg.type || "line"];
      if (!fn) { fig.textContent = "Unknown chart: " + cfg.type; return; }
      try { fn(fig, cfg); } catch (e) { console.error(e); fig.textContent = "Chart failed to render."; }
    },
    gen: {
      // helpers to generate data series
      decay(start, rate, years) { const o = []; for (let t = 0; t <= years; t++) o.push([t, start / Math.pow(1 + rate, t)]); return o; },
      grow(start, rate, years) { const o = []; for (let t = 0; t <= years; t++) o.push([t, start * Math.pow(1 + rate, t)]); return o; },
      cycle() { const o = []; for (let t = 0; t <= 12; t += 0.1) o.push([+t.toFixed(1), 50 + t * 2.2 + 9 * Math.sin(t * 1.05)]); return o; },
      trend() { const o = []; for (let t = 0; t <= 12; t += 0.5) o.push([t, 50 + t * 2.2]); return o; }
    }
  };
})();
