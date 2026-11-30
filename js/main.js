(() => {
  const P = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const p = P.profile;

  /* ---------- hero ---------- */
  document.title = `${p.name} — ${p.role}`;
  $("navname").textContent = p.name;
  $("hname").textContent = p.name;
  $("hrole").textContent = p.role;
  $("hintro").textContent = p.intro;
  $("hroblox").href = p.links.roblox;
  $("hfacts").innerHTML = p.facts.map((f) => `<li><strong>${esc(f.value)}</strong>${esc(f.label)}</li>`).join("");
  const src = (s) => `img/${s.includes(".") ? s : s + ".jpg"}?v=${P.version}`;
  const hero = P.models.find((m) => m.id === P.heroModel) || P.models[0];
  $("hero-fig").innerHTML = `<img src="${src(hero.img[0])}" alt="${esc(hero.alt || hero.name)}"><span class="cap"><span><em>Featured</em> · ${esc(hero.name)}</span><span class="tris">${esc(hero.tris)}</span></span>`;

  /* ---------- models ---------- */
  const items = [...P.models, ...(P.clips || []).map((c) => ({ ...c, img: [] }))]; // clips link out to video
  const found = [...new Set(items.map((m) => m.category))];
  const cats = ["all", ...found];
  const label = { all: "All", mesh: "Meshes", vfx: "VFX", animation: "Animation", gui: "GUI", art: "2D Art" };
  const layoutClass = { wide: "w4", tall: "t2", "tall-wide": "w2 t2" };
  let filter = "all";
  const grid = $("grid");

  const flatList = () => items.filter((m) => filter === "all" || m.category === filter)
    .flatMap((m) => m.img.map((s, i) => ({ s, alt: (m.alts && m.alts[i]) || m.alt || m.name, cap: `${m.name}${m.tris ? " · " + m.tris : ""}` })));

  function renderGrid() {
    const list = items.filter((m) => filter === "all" || m.category === filter);
    grid.classList.toggle("flat", filter !== "all");
    grid.innerHTML = list.map((m) => {
      const lay = filter === "all" ? layoutClass[m.layout] || "" : "";
      if (m.url) return `<div class="card clip"><div class="stage"><video muted loop playsinline preload="metadata" aria-label="${esc(m.name)} clip" data-src="clips/${m.id}.mp4?v=${P.version}"></video><span class="kind">${esc(label[m.category] || m.category)}</span></div><div class="meta" data-kind="${esc(label[m.category] || m.category)}"><h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p><a class="watch" href="${esc(m.url)}" target="_blank" rel="noopener">Open on Medal ↗</a></div></div>`;
      const imgs = m.img.map((s, i) => `<img src="${src(s)}" alt="${esc((m.alts && m.alts[i]) || m.alt || m.name)}" loading="lazy">`).join("");
      return `<button class="card ${lay}" data-id="${m.id}"><div class="stage">${imgs}</div><div class="meta"><h3>${esc(m.name)} <span class="tris">${esc(m.tris || "")}</span></h3><p>${esc(m.desc)}</p></div></button>`;
    }).join("");
    requestAnimationFrame(() => grid.querySelectorAll(".card").forEach((c, i) => setTimeout(() => c.classList.add("in"), 60 * i)));
    wireClips();
  }

  /* Clips play (muted, looping) while on screen and pause when scrolled away.
     A missing file falls back to a plain card, so nothing looks broken. */
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let clipIO;
  function wireClips() {
    if (clipIO) clipIO.disconnect();
    clipIO = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
    }), { threshold: 0.5 });
    grid.querySelectorAll(".clip video").forEach((v) => {
      v.addEventListener("error", () => v.closest(".card").classList.add("nofile"), { once: true });
      v.addEventListener("playing", () => v.classList.add("on"));
      v.src = v.dataset.src;
      if (still) { v.controls = true; return; } // reduced motion: no autoplay, let them press play
      clipIO.observe(v);
    });
  }
  const fbox = $("filters");
  fbox.innerHTML = cats.map((c) => `<button class="chip" data-c="${c}" aria-pressed="${c === "all"}">${label[c] || c}</button>`).join("");
  fbox.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    filter = b.dataset.c;
    fbox.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderGrid();
  });
  fbox.hidden = found.length < 2; // no filter bar until there is more than one category
  renderGrid();

  /* ---------- lightbox ---------- */
  const lb = $("lb"), li = $("lbimg"), lc = $("lbcap");
  let list = [], k = 0;
  const show = (j) => {
    k = (j + list.length) % list.length;
    li.src = src(list[k].s); li.alt = list[k].alt; lc.textContent = list[k].cap;
  };
  grid.addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (!c) return;
    list = flatList();
    if (c.tagName === "A") return; // clip cards just open Medal
    const m = items.find((x) => x.id === c.dataset.id);
    show(list.findIndex((f) => f.s === m.img[0]));
    try { lb.showModal(); } catch (_) {}
  });
  $("hero-fig").addEventListener("click", () => {
    filter = "all"; list = flatList();
    show(list.findIndex((f) => f.s === hero.img[0]));
    try { lb.showModal(); } catch (_) {}
  });
  $("prev").onclick = () => show(k - 1);
  $("next").onclick = () => show(k + 1);
  $("close").onclick = () => lb.close();
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") show(k - 1);
    if (e.key === "ArrowRight") show(k + 1);
  });

  /* ---------- games ---------- */
  $("gamelist").innerHTML = P.games.map((g) => `<article class="game"><span class="tag">Unreleased</span><h3>${esc(g.name)}</h3><p class="aud">${esc(g.audience)}</p><ul>${g.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><a class="btn" href="${esc(g.url)}" target="_blank" rel="noopener">Game page</a></article>`).join("");

  /* ---------- ugc ---------- */
  const u = P.ugc;
  const wingsSvg = `<svg viewBox="0 0 300 170" aria-hidden="true"><path d="M150 92 C120 40 70 18 12 26 C40 46 44 70 30 96 C58 86 74 96 80 116 C96 100 118 100 132 112 C134 102 140 96 150 92Z" fill="#7a1d22"/><path d="M150 92 C180 40 230 18 288 26 C260 46 256 70 270 96 C242 86 226 96 220 116 C204 100 182 100 168 112 C166 102 160 96 150 92Z" fill="#7a1d22"/><path d="M150 92 C120 40 70 18 12 26 M150 92 C180 40 230 18 288 26" stroke="#ff6450" stroke-width="3" fill="none"/><path d="M60 30 L80 112 M100 34 L106 104 M240 30 L220 112 M200 34 L194 104" stroke="#2a080b" stroke-width="2.5"/><circle cx="150" cy="96" r="7" fill="#ff6450"/></svg>`;
  $("ugcbox").innerHTML = `<div id="ugcimg">${wingsSvg}</div><h3>${esc(u.name)}</h3><p class="note">${esc(u.blurb)}</p><a class="btn solid" href="${esc(u.url)}" target="_blank" rel="noopener" style="align-self:flex-start">View on Roblox</a>`;
  // Use a real render if one has been added; otherwise the illustration stays.
  const probe = new Image();
  probe.onload = () => { $("ugcimg").innerHTML = `<img src="${esc(u.image)}?v=${P.version}" alt="${esc(u.name)} render">`; };
  probe.src = `${u.image}?v=${P.version}`;

  /* ---------- skills + footer ---------- */
  $("skills").innerHTML = P.skills.map((s) => `<div class="skill"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join("");
  $("tools").innerHTML = `<b>Daily tools:</b> ${P.tools.map(esc).join(" · ")}`;
  $("fcontact").textContent = `${p.email} · ${p.location}`;
  $("fcta").innerHTML = `<a class="btn solid" href="mailto:${esc(p.email)}">Email me</a><a class="btn" href="Brian_Li_Resume.pdf?v=${P.version}" target="_blank" rel="noopener">Resume</a><a class="btn" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="${esc(p.links.github)}" target="_blank" rel="noopener">GitHub</a>`;

  /* ---------- nav highlight ---------- */
  const links = [...document.querySelectorAll("nav .links a")];
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["models", "games", "ugc", "contact"].forEach((id) => io.observe($(id)));

  /* ---------- hero bubbles (decorative) ---------- */
  const cv = $("bubbles");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && cv.getContext) {
    const g = cv.getContext("2d");
    let W, H, bs = [];
    const fit = () => {
      W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
      bs = Array.from({ length: Math.round(W / 40) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 3, v: 0.2 + Math.random() * 0.6, ph: Math.random() * 6 }));
    };
    fit(); addEventListener("resize", fit);
    let vis = true;
    new IntersectionObserver((e) => (vis = e[0].isIntersecting)).observe(cv);
    (function tick(t) {
      if (vis) {
        g.clearRect(0, 0, W, H);
        g.strokeStyle = "rgba(191,243,230,.35)"; g.lineWidth = 1;
        for (const b of bs) {
          b.y -= b.v; if (b.y < -5) { b.y = H + 5; b.x = Math.random() * W; }
          g.beginPath(); g.arc(b.x + Math.sin(t / 900 + b.ph) * 6, b.y, b.r, 0, 6.283); g.stroke();
        }
      }
      requestAnimationFrame(tick);
    })(0);
  }
})();
