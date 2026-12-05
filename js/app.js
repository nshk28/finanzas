/* ===========================================================
   Finanzas — router, pages, quiz engine, progress tracking
   =========================================================== */
(function () {
  const FIN = window.FIN;
  const mods = FIN.modules.sort((a, b) => a.num - b.num);
  const byId = Object.fromEntries(mods.map((m) => [m.id, m]));
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- progress store ---------- */
  const KEY = "finanzas:v1";
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY)) || { done: {}, quiz: {} }; } catch { return { done: {}, quiz: {} }; } },
    set(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} },
    toggleDone(id) { const s = this.get(); s.done[id] = !s.done[id]; this.set(s); return s.done[id]; },
    setQuiz(id, score, total) { const s = this.get(); s.quiz[id] = { score, total }; this.set(s); }
  };
  const doneCount = () => mods.filter((m) => store.get().done[m.id]).length;

  /* ---------- sidebar ---------- */
  function renderSidebar(activeId) {
    const s = store.get();
    let html = "";
    FIN.phases.forEach((ph) => {
      html += `<h4>${ph.label} · ${ph.name}</h4>`;
      mods.filter((m) => m.phase === ph.key).forEach((m) => {
        html += `<a class="side-link${m.id === activeId ? " active" : ""}${s.done[m.id] ? " done" : ""}" href="#/m/${m.id}"><span class="n">${pad(m.num)}</span><span>${m.title}</span><span class="dot"></span></a>`;
      });
    });
    html += `<h4>Reference</h4>
      <a class="side-link" href="#/updates"><span class="n">→</span><span>What's new</span></a>
      <a class="side-link" href="#/plan"><span class="n">→</span><span>Study plan</span></a>
      <a class="side-link" href="#/glossary"><span class="n">→</span><span>Glossary</span></a>
      <a class="side-link" href="#/library"><span class="n">→</span><span>Library</span></a>
      <a class="side-link" href="#/about"><span class="n">→</span><span>About</span></a>`;
    $("#sidebar").innerHTML = html;
  }

  /* ---------- helpers ---------- */
  function mountCharts(root, charts) {
    $$("figure[data-chart]", root).forEach((fig) => {
      const cfg = (charts || {})[fig.dataset.chart] || (FIN.sharedCharts || {})[fig.dataset.chart];
      fig.classList.add("chart");
      if (cfg) Charts.render(fig, typeof cfg === "function" ? cfg() : cfg);
    });
  }
  function mountReveal(root) {
    const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    $$(".timeline .ev, .reveal", root).forEach((n) => io.observe(n));
  }
  function setNav(route) {
    $$(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.r === route));
  }
  function layout(full) {
    $("#shell").classList.toggle("full", !!full);
    $("#sidebar").classList.remove("open");
  }

  const fmtDay = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  function logHTML(e) {
    const links = (e.modules || []).filter((id) => byId[id]).map((id) => `<a href="#/m/${id}">${pad(byId[id].num)} ${byId[id].title}</a>`).join(" · ");
    return `<div class="week reveal"><div class="wk">${fmtDay(e.date)}</div><div><h4>${e.title}</h4><p style="margin:0 0 6px">${e.text}</p>${links ? `<div class="small muted">${links}</div>` : ""}${(e.tags || []).length ? `<div class="filter-row" style="margin:10px 0 0">${e.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>` : ""}</div></div>`;
  }

  /* ---------- UPDATES ---------- */
  function updates() {
    layout(true); setNav("updates");
    $("#main").innerHTML = `<div class="page">
      <div class="eyebrow">Changelog</div>
      <h1>What's new</h1>
      <p class="lede">New modules, tools and improvements, newest first. Finanzas is updated regularly.</p>
      ${FIN.updates.map(logHTML).join("")}
    </div>`;
    mountReveal($("#main"));
  }

  /* ---------- ABOUT ---------- */
  function about() {
    layout(true); setNav("about");
    $("#main").innerHTML = `<div class="page">
      <div class="eyebrow">About</div>
      <h1>About Finanzas</h1>
      <p class="lede">A free, structured introduction to economics, finance and markets for people starting from zero.</p>
      <h2>Why it exists</h2>
      <p>Most finance content is either too shallow (tips and hot takes) or too technical (textbooks and jargon). Finanzas sits in between: a single path that starts with "what is money?" and ends with reading crash charts, valuing companies and thinking like a venture capitalist — with every idea shown visually and tested with a quiz.</p>
      <h2>Who it's for</h2>
      <ul>
        <li>Students and early-career professionals who want to understand the economy and markets properly.</li>
        <li>New investors who want foundations before putting money to work.</li>
        <li>Anyone curious about how money, banks, central banks and crises actually work — with an Indian and global lens.</li>
      </ul>
      <h2>How to use it</h2>
      <ol class="steps">
        <li><strong>Follow the order.</strong> Each phase builds on the last. The <a href="#/plan">8-week plan</a> sets a realistic pace.</li>
        <li><strong>Interact with every chart.</strong> Hover, drag the sliders, toggle linear/log scales.</li>
        <li><strong>Take each quiz</strong> and read the explanations, especially for wrong answers.</li>
        <li><strong>Go deeper</strong> with the curated <a href="#/library">library</a> — MIT OpenCourseWare, Yale, classic books and Indian resources.</li>
      </ol>
      <p>Your progress and quiz scores are stored only in your own browser. No account is needed.</p>
      <h2 id="disclaimer">Disclaimer</h2>
      <div class="callout warn"><h5>Educational content only</h5><p>Finanzas is for education and general information. It is <strong>not</strong> investment, financial, tax or legal advice, and nothing here is a recommendation to buy or sell any security. Investing involves risk, including loss of capital. Historical chart data is approximate and rounded for teaching; verify figures with official sources before relying on them. Consider consulting a SEBI-registered investment adviser before making financial decisions.</p></div>
      <h2>Feedback & corrections</h2>
      <p>Spotted an error or have a resource to suggest? Open an issue on <a href="${FIN.meta.repo}/issues" target="_blank" rel="noopener">GitHub</a>.</p>
    </div>`;
  }

  /* ---------- HOME ---------- */
  function home() {
    layout(true); setNav("home");
    const total = mods.length, done = doneCount();
    const qs = mods.reduce((s, m) => s + (m.quiz || []).length, 0);
    const ch = mods.reduce((s, m) => s + Object.keys(m.charts || {}).length, 0);
    const s = store.get();
    let phases = "";
    FIN.phases.forEach((ph) => {
      const list = mods.filter((m) => m.phase === ph.key).map((m) => {
        const q = s.quiz[m.id];
        const st = s.done[m.id] ? "Completed" + (q ? ` · ${q.score}/${q.total}` : "") : q ? `Quiz ${q.score}/${q.total}` : m.time;
        return `<a class="mod-item${s.done[m.id] ? " done" : ""}" href="#/m/${m.id}"><span class="n">${pad(m.num)}</span><span><span class="t">${m.title}</span><span class="s">${m.summary}</span></span><span class="st">${st}</span></a>`;
      }).join("");
      phases += `<section class="phase reveal"><div><div class="ph-label">${ph.label}</div><div class="ph-name">${ph.name}</div><div class="ph-desc">${ph.desc}</div></div><div class="mod-list">${list}</div></section>`;
    });
    $("#main").innerHTML = `<div class="page wide">
      <section class="hero">
        <div class="eyebrow">Free course · economics, finance & markets</div>
        <h1>Finanzas</h1>
        <p class="lede">Learn how money, markets and the world economy really work — from first principles, in the order that makes sense. Clear lessons, interactive charts, quizzes and the best free resources, built for complete beginners.</p>
        <p class="muted small" style="margin-top:-14px">${total} modules · ${FIN.updates.length} updates · last updated ${fmtDay(FIN.updates[0].date)}</p>
        <div class="btn-row"><a class="btn primary" href="#/m/${(mods.find((m) => !s.done[m.id]) || mods[0]).id}" style="border-bottom:1px solid var(--accent)">${done ? "Continue learning →" : "Start with Module 01 →"}</a><a class="btn" href="#/plan" style="border-bottom:1px solid var(--line)">The 8-week plan</a><a class="btn" href="#/about" style="border-bottom:1px solid var(--line)">How it works</a></div>
        <figure class="hero-chart" data-chart="hero"></figure>
      </section>
      <div class="stat-row">
        <div><b>${total}</b>Modules</div><div><b>${qs}</b>Quiz questions</div><div><b>${ch}</b>Charts & tools</div><div><b>${done}/${total}</b>Your progress</div>
      </div>
      <div class="overall"><span>Overall progress</span><span class="track"><span class="fill" style="width:0"></span></span><span class="num">${Math.round((done / total) * 100)}%</span></div>
      <h2 style="margin-top:50px">What's new</h2>
      ${FIN.updates.slice(0, 2).map(logHTML).join("")}
      <p><a href="#/updates">All updates →</a></p>
      <h2 style="margin-top:50px">The path</h2>
      <p>Each phase builds on the one before it. Read the lesson, play with the charts, take the quiz, then open one of the “go deeper” sources. Your progress is saved in your own browser.</p>
      ${phases}
    </div>`;
    mountCharts($("#main"), { hero: FIN.heroChart });
    mountReveal($("#main"));
    setTimeout(() => { const f = $(".overall .fill"); if (f) f.style.width = (done / total) * 100 + "%"; }, 200);
  }

  /* ---------- MODULE ---------- */
  function moduleView(id) {
    const m = byId[id]; if (!m) return notFound();
    layout(false); setNav("modules"); renderSidebar(id);
    const ph = FIN.phases.find((p) => p.key === m.phase);
    const idx = mods.indexOf(m), prev = mods[idx - 1], next = mods[idx + 1];
    const s = store.get();
    const terms = (m.terms || []).map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join("");
    const sources = (m.sources || []).map(srcHTML).join("");
    $("#main").innerHTML = `<article class="page">
      <div class="eyebrow">${ph.label} — ${ph.name} · Module ${pad(m.num)}</div>
      <h1>${m.title}</h1>
      <p class="lede">${m.lede || m.summary}</p>
      <div class="meta-row"><span>Reading time <b>${m.time}</b></span><span>Level <b>${m.level}</b></span><span>Quiz <b>${(m.quiz || []).length} questions</b></span><span>Charts <b>${Object.keys(m.charts || {}).length}</b></span></div>
      <div class="objectives"><h5>By the end you will be able to</h5><ul>${m.objectives.map((o) => `<li>${o}</li>`).join("")}</ul></div>
      <div class="body">${m.body}</div>
      ${terms ? `<h2>Key terms</h2><dl class="def">${terms}</dl>` : ""}
      ${m.quiz && m.quiz.length ? `<section class="quiz" id="quiz"><div class="eyebrow">Check your understanding</div><h2 style="margin-top:0">Quiz</h2><div class="quiz-score" id="qscore"></div><div id="qbody"></div><div class="btn-row"><button class="btn" id="qreset">Retake quiz</button></div></section>` : ""}
      ${sources ? `<section class="sources"><div class="eyebrow">Go deeper</div><h2 style="margin-top:0">Read & watch next</h2>${sources}</section>` : ""}
      <div class="complete-row"><span class="muted">${s.done[id] ? "You've marked this module complete." : "Finished reading and the quiz?"}</span><button class="btn primary" id="doneBtn">${s.done[id] ? "Mark as not complete" : "Mark module complete ✓"}</button></div>
      <nav class="pager">${prev ? `<a href="#/m/${prev.id}"><small>← Previous</small>${prev.title}</a>` : ""}${next ? `<a class="next" href="#/m/${next.id}"><small>Next →</small>${next.title}</a>` : `<a class="next" href="#/library"><small>Next →</small>The Library</a>`}</nav>
    </article>`;
    mountCharts($("#main"), m.charts);
    mountReveal($("#main"));
    if (m.quiz && m.quiz.length) quiz(m);
    $("#doneBtn").onclick = () => { store.toggleDone(id); moduleView(id); };
    window.scrollTo(0, 0);
  }

  function srcHTML(x) {
    const t = x.url ? `<a href="${x.url}" target="_blank" rel="noopener">${x.title}</a>` : x.title;
    return `<div class="src"><div class="type">${x.type}</div><div><div class="t">${t}</div>${x.by ? `<div class="by">${x.by}</div>` : ""}${x.note ? `<div class="note">${x.note}</div>` : ""}</div></div>`;
  }

  /* ---------- QUIZ ---------- */
  function quiz(m) {
    const body = $("#qbody"), scoreEl = $("#qscore");
    let answered = 0, right = 0;
    const prior = store.get().quiz[m.id];
    scoreEl.innerHTML = prior ? `Last attempt: <span>${prior.score} / ${prior.total}</span>` : `<span class="muted" style="font-size:17px;font-style:italic">${m.quiz.length} questions. Pick an answer to see the explanation.</span>`;
    body.innerHTML = m.quiz.map((q, i) => `<div class="q" data-i="${i}"><div class="q-num">Question ${i + 1} of ${m.quiz.length}</div><div class="q-text">${q.q}</div>${q.o.map((o, j) => `<button class="opt" data-j="${j}">${String.fromCharCode(65 + j)}.&nbsp; ${o}</button>`).join("")}<div class="why">${q.why}</div></div>`).join("");
    $$(".q", body).forEach((qe) => {
      const q = m.quiz[+qe.dataset.i];
      $$(".opt", qe).forEach((b) => b.onclick = () => {
        const j = +b.dataset.j;
        $$(".opt", qe).forEach((x) => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add("right"); });
        if (j !== q.a) b.classList.add("wrong"); else right++;
        $(".why", qe).classList.add("show");
        answered++;
        if (answered === m.quiz.length) {
          store.setQuiz(m.id, right, m.quiz.length);
          const pct = right / m.quiz.length;
          scoreEl.innerHTML = `Score: <span>${right} / ${m.quiz.length}</span> <span class="muted" style="font-size:17px;font-style:italic">— ${pct === 1 ? "perfect. Move on with confidence." : pct >= 0.7 ? "solid. Re-read the parts you missed." : "worth another pass through the lesson before moving on."}</span>`;
          scoreEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
    $("#qreset").onclick = () => quiz(m);
  }

  /* ---------- PLAN ---------- */
  function plan() {
    layout(true); setNav("plan");
    const weeks = FIN.plan.map((w, i) => `<div class="week reveal"><div class="wk">Week ${i + 1}</div><div><h4>${w.title}</h4><p style="margin:0 0 4px">${w.goal}</p><ul>${w.items.map((it) => `<li>${it}</li>`).join("")}</ul></div></div>`).join("");
    $("#main").innerHTML = `<div class="page">
      <div class="eyebrow">Study plan</div>
      <h1>Eight weeks, one hour a day</h1>
      <p class="lede">A realistic schedule for a complete beginner. Go slower if you like — understanding compounds faster than speed does.</p>
      <h2>How to study each module</h2>
      <ol class="steps">
        <li><strong>Read once, fast.</strong> Don't stop on hard words; get the shape of the idea.</li>
        <li><strong>Play with every chart.</strong> Hover the lines, drag the sliders, toggle linear/log. Charts are where intuition is built.</li>
        <li><strong>Take the quiz without looking back.</strong> Wrong answers are the most useful — read every explanation.</li>
        <li><strong>Write three sentences</strong> in your own notebook: what it is, why it matters, how it affects India.</li>
        <li><strong>Open one “Go deeper” source</strong> — an MIT lecture, a book chapter or Zerodha Varsity — for 20–30 minutes.</li>
        <li><strong>Apply it to today's news.</strong> Read one market headline (Mint, Economic Times, Reuters, FT) and explain it using the module.</li>
      </ol>
      <h2>The schedule</h2>
      ${weeks}
      <h2>After week 8</h2>
      <p>Pick a direction. For <em>investing</em>: read <em>The Intelligent Investor</em> and analyse three companies end-to-end from their annual reports. For <em>economics</em>: work through MIT 14.01 and 14.02 fully, problem sets included. For <em>startups / VC</em>: finish <em>Venture Capital Strategy</em> (Vernon) and <em>Venture Deals</em> (Feld & Mendelson), and write investment memos for five startups you admire.</p>
      <div class="callout warn"><h5>A word of caution</h5><p>This site is educational. Nothing here is investment advice. Before investing real money, understand your own goals and risk tolerance, and consider speaking to a SEBI-registered investment adviser.</p></div>
    </div>`;
    mountReveal($("#main"));
  }

  /* ---------- GLOSSARY ---------- */
  function glossary() {
    layout(true); setNav("glossary");
    const all = [];
    mods.forEach((m) => (m.terms || []).forEach(([t, d]) => all.push({ t, d, m })));
    all.sort((a, b) => a.t.localeCompare(b.t));
    $("#main").innerHTML = `<div class="page"><div class="eyebrow">Reference</div><h1>Glossary</h1><p class="lede">${all.length} terms collected from every module. Type to filter.</p><input class="search" id="gq" placeholder="Search terms — e.g. inflation, P/E, repo rate…" autocomplete="off"><div id="gl"></div></div>`;
    const draw = (q) => {
      q = (q || "").toLowerCase(); let last = "", html = "";
      all.filter((x) => !q || x.t.toLowerCase().includes(q) || x.d.toLowerCase().includes(q)).forEach((x) => {
        const L = x.t[0].toUpperCase();
        if (L !== last && !q) { html += `<div class="gl-letter">${L}</div>`; last = L; }
        html += `<div class="gl-item"><div class="term">${x.t}<a class="from" href="#/m/${x.m.id}" style="border:0">Module ${pad(x.m.num)} · ${x.m.title}</a></div><div class="d">${x.d}</div></div>`;
      });
      $("#gl").innerHTML = html || `<p class="muted">No terms match.</p>`;
    };
    $("#gq").oninput = (e) => draw(e.target.value); draw();
  }

  /* ---------- LIBRARY ---------- */
  function library() {
    layout(true); setNav("library");
    const seen = new Set(), all = [];
    mods.forEach((m) => (m.sources || []).forEach((x) => { if (!seen.has(x.title)) { seen.add(x.title); all.push({ ...x, m }); } }));
    (FIN.extraSources || []).forEach((x) => { if (!seen.has(x.title)) { seen.add(x.title); all.push(x); } });
    const types = ["All", ...Array.from(new Set(all.map((x) => x.type)))];
    $("#main").innerHTML = `<div class="page"><div class="eyebrow">Reference</div><h1>The Library</h1>
      <p class="lede">Every course, book and website recommended across Finanzas — MIT OpenCourseWare, Yale, classic books and India-specific resources.</p>
      <div class="filter-row" id="chips">${types.map((t, i) => `<button class="chip${i ? "" : " on"}" data-t="${t}">${t}</button>`).join("")}</div>
      <div id="lib"></div></div>`;
    const draw = (t) => { $("#lib").innerHTML = all.filter((x) => t === "All" || x.type === t).map((x) => srcHTML({ ...x, note: (x.note || "") + (x.m ? ` <span class="muted">— used in <a href="#/m/${x.m.id}">${x.m.title}</a></span>` : "") })).join(""); };
    $("#chips").onclick = (e) => { const t = e.target.dataset.t; if (!t) return; $$(".chip").forEach((c) => c.classList.toggle("on", c.dataset.t === t)); draw(t); };
    draw("All");
  }

  function notFound() {
    layout(true);
    $("#main").innerHTML = `<div class="page"><h1>Not found</h1><p><a href="#/">Return home</a></p></div>`;
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const [a, b] = h.split("/");
    if (!a) home();
    else if (a === "m") moduleView(b);
    else if (a === "plan") plan();
    else if (a === "updates" || a === "log") updates();
    else if (a === "about") about();
    else if (a === "glossary") glossary();
    else if (a === "library") library();
    else if (a === "modules") { location.hash = "#/m/" + mods[0].id; return; }
    else notFound();
    if (a !== "m") { renderSidebar(); window.scrollTo(0, 0); }
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("scroll", () => {
    const d = document.documentElement;
    const p = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight);
    $("#strip").style.width = p * 100 + "%";
  }, { passive: true });
  $("#menuBtn").onclick = () => $("#sidebar").classList.toggle("open");
  route();
})();
