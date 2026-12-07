(() => {
  const S = window.SITE;
  const CATS = window.CATEGORIES;
  const $ = (s) => document.querySelector(s);

  const thumb = (id, w = 800) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;
  const player = (id) => `https://drive.google.com/file/d/${id}/preview`;
  const fullImage = (id) => `https://lh3.googleusercontent.com/d/${id}=w2400`;

  // ── Text content ──
  document.title = `${S.name} · ${S.role}`;
  $("#brand").textContent = S.name;
  $("#heroName").textContent = S.name;
  $("#role").textContent = S.role;
  $("#tagline").textContent = S.tagline;
  $("#aboutText").textContent = S.about;
  $("#footerName").textContent = S.name;
  $("#year").textContent = new Date().getFullYear();
  $("#heroBg").style.backgroundImage = `url("${thumb(S.featuredId, 1920)}")`;

  // Stats
  const videos = CATS.flatMap((c) => c.items).filter((i) => i.type === "video").length;
  const graphics = CATS.flatMap((c) => c.items).filter((i) => i.type === "image").length;
  const stats = [
    [videos, "videos edited"],
    [CATS.length, "formats"],
    [graphics, "graphics"],
  ];
  $("#stats").innerHTML = stats.map(([n, l]) => `<li><strong>${n}</strong><span>${l}</span></li>`).join("");

  // Contact
  const links = [];
  const mailIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
  const phoneIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>`;
  if (S.contactEmail) links.push(`<a class="btn primary" href="mailto:${S.contactEmail}">${mailIcon}${S.contactEmail}</a>`);
  if (S.contactPhone) links.push(`<a class="btn ghost" href="tel:${S.contactPhone.replace(/\s+/g, "")}">${phoneIcon}${S.contactPhone}</a>`);
  S.contactLinks.forEach((l) => links.push(`<a class="btn ghost" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`));
  if (!links.length) links.push(`<a class="btn primary" href="#work">See the work</a>`);
  $("#contactLinks").innerHTML = links.join("");

  // ── Work grid ──
  const flat = []; // for prev/next in the player
  const tabs = $("#tabs");
  const sections = $("#sections");

  const allTab = document.createElement("button");
  allTab.className = "tab";
  allTab.textContent = "All";
  allTab.setAttribute("role", "tab");
  allTab.setAttribute("aria-selected", "true");
  allTab.dataset.cat = "all";
  tabs.appendChild(allTab);

  CATS.forEach((cat) => {
    const t = document.createElement("button");
    t.className = "tab";
    t.textContent = cat.title;
    t.setAttribute("role", "tab");
    t.setAttribute("aria-selected", "false");
    t.dataset.cat = cat.id;
    tabs.appendChild(t);

    const sec = document.createElement("section");
    sec.className = "cat";
    sec.id = cat.id;
    sec.innerHTML = `
      <div class="cat-head">
        <h3>${cat.title}</h3><p>${cat.blurb}</p>
        <span class="count">${cat.items.length} ${cat.items.length === 1 ? "piece" : "pieces"}</span>
      </div>
      <div class="grid ${cat.shape}"></div>`;
    const grid = sec.querySelector(".grid");

    cat.items.forEach((item) => {
      const idx = flat.push({ ...item, shape: cat.shape, cat: cat.title }) - 1;
      const b = document.createElement("button");
      b.className = "tile";
      b.setAttribute("aria-label", `${item.type === "video" ? "Play" : "View"} ${item.title}`);
      b.innerHTML = `
        <div class="skeleton"></div>
        <img loading="lazy" alt="" src="${thumb(item.id, cat.shape === "wide" ? 1280 : 640)}">
        ${item.type === "video" ? `<span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>` : ""}
        <span class="label">${item.title}</span>`;
      const img = b.querySelector("img");
      img.addEventListener("load", () => b.querySelector(".skeleton")?.remove());
      b.addEventListener("click", () => openAt(idx));
      grid.appendChild(b);
    });
    sections.appendChild(sec);
  });

  tabs.addEventListener("click", (e) => {
    const t = e.target.closest(".tab");
    if (!t) return;
    tabs.querySelectorAll(".tab").forEach((x) => x.setAttribute("aria-selected", String(x === t)));
    sections.querySelectorAll(".cat").forEach((s) => (s.hidden = t.dataset.cat !== "all" && s.id !== t.dataset.cat));
  });

  // ── Player modal ──
  const modal = $("#modal");
  const stage = $("#stage");
  let current = -1;
  let lastFocus = null;

  function render() {
    const it = flat[current];
    stage.className = "stage";
    if (it.type === "video") {
      stage.classList.add(it.shape === "wide" ? "wide" : "vertical");
      stage.innerHTML = `<iframe src="${player(it.id)}" allow="autoplay; fullscreen" allowfullscreen title="${it.title}"></iframe><div class="shield"></div>`;
    } else {
      stage.classList.add("image");
      stage.innerHTML = `<img src="${fullImage(it.id)}" alt="${it.title}">`;
    }
    $("#modalTitle").textContent = `${it.cat} · ${it.title}`;
  }

  function openAt(i) {
    current = i;
    lastFocus = document.activeElement;
    render();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }

  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    stage.innerHTML = ""; // stops playback
    document.body.style.overflow = "";
    lastFocus?.focus();
  }

  const step = (d) => { current = (current + d + flat.length) % flat.length; render(); };

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]") || e.target.id === "modalBody") close();
  });
  $("#prevBtn").addEventListener("click", () => step(-1));
  $("#nextBtn").addEventListener("click", () => step(1));
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  $("#playReel").addEventListener("click", () => {
    const i = flat.findIndex((x) => x.id === S.featuredId);
    openAt(i >= 0 ? i : 0);
  });
})();
