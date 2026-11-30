/* ==========================================================================
   猩光闪闪 / 刘骏（Paul Liu）个人品牌总站
   WebGL 18,000-Particle Scrollytelling Engine + Dynamic Data & Interactions
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  /* ------------------------------------------------------------------------
     1. Toast Helper & Clipboard Copy
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`已复制${label}：${text}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`已复制${label}：${text}`);
    }
  }

  /* ------------------------------------------------------------------------
     2. Render Dynamic Business Data from data.js
     ------------------------------------------------------------------------ */
  // 2.1 Render Games
  const gamesGrid = document.getElementById("gamesGrid");
  let activePlatformFilter = "all";

  function renderGames(filter = "all") {
    if (!gamesGrid) return;
    const list =
      filter === "all"
        ? DATA.games
        : DATA.games.filter((g) => g.platforms.includes(filter));

    gamesGrid.innerHTML = list
      .map((g) => {
        const platBtns = [];
        if (g.platforms.includes("steam") && g.links.steam) {
          platBtns.push(
            `<a class="plat-btn plat-steam" href="${g.links.steam}" target="_blank" rel="noopener">Steam 商店 ↗</a>`
          );
        }
        if (g.platforms.includes("taptap") && g.links.taptap) {
          platBtns.push(
            `<a class="plat-btn plat-taptap" href="${g.links.taptap}" target="_blank" rel="noopener">TapTap ↗</a>`
          );
        }
        if (g.platforms.includes("wechat")) {
          platBtns.push(
            `<button type="button" class="plat-btn plat-wechat" data-wechat-game="${g.id}">微信小游戏</button>`
          );
        }
        if (g.trailerUrl) {
          platBtns.push(
            `<button type="button" class="plat-btn plat-trailer" data-trailer-game="${g.id}">▶ 看预告片</button>`
          );
        }

        return `
          <article class="game-card spotlight-card">
            <div class="game-cover" style="background: ${g.accent};">
              ${g.poster ? `<img class="cover-img" src="${g.poster}" alt="" loading="lazy" onerror="this.remove()" />` : ""}
              <div class="game-cover-top">
                <span class="cover-tag">${g.coverTag}</span>
                <span class="cover-tag">${g.year}</span>
              </div>
              <div class="game-cover-bottom">
                <span class="game-status">${g.status}</span>
              </div>
            </div>
            <div class="game-body">
              <div>
                <div class="game-sub mono">${g.subtitle}</div>
                <h3>${g.title}</h3>
                <div class="game-genre">${g.genre}</div>
              </div>
              <p class="game-pitch">${g.pitch}</p>
              <div class="game-highlights">
                ${g.highlights.map((h) => `<span class="mini-tag">${h}</span>`).join("")}
              </div>
              <div class="platform-actions">
                ${platBtns.join("")}
              </div>
              ${g.qrImage ? `<div class="game-qr-row"><img src="${g.qrImage}" alt="${g.qrLabel || "二维码"}" loading="lazy" /><span>${g.qrLabel || ""}</span></div>` : ""}
            </div>
          </article>
        `;
      })
      .join("");

    bindSpotlightCards(gamesGrid);

    // Bind WeChat MiniGame modal buttons
    gamesGrid.querySelectorAll("[data-wechat-game]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const game = DATA.games.find((x) => x.id === btn.dataset.wechatGame);
        if (game) openWechatModal(game);
      });
    });

    // Bind trailer buttons (opens the cinema modal with the embedded trailer)
    gamesGrid.querySelectorAll("[data-trailer-game]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const game = DATA.games.find((x) => x.id === btn.dataset.trailerGame);
        if (game && game.trailerUrl) {
          openVideoModal({
            category: "游戏预告 · GAME TRAILER",
            role: game.genre || "",
            title: game.title,
            year: game.year || "",
            duration: game.trailerLabel || "预告片",
            summary: game.pitch,
            videoType: game.trailerType || "iframe",
            videoUrl: game.trailerUrl,
            poster: game.poster || "",
          });
        }
      });
    });
  }

  renderGames();

  document.querySelectorAll("#gameFilters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activePlatformFilter = pill.dataset.filter;
      document
        .querySelectorAll("#gameFilters .filter-pill")
        .forEach((p) => p.classList.toggle("active", p === pill));
      renderGames(activePlatformFilter);
    });
  });

  // 2.2 Render Films & Animation
  const filmsGrid = document.getElementById("filmsGrid");
  if (filmsGrid) {
    filmsGrid.innerHTML = DATA.films
      .map(
        (f) => `
        <article class="film-card spotlight-card ${f.featured ? "featured" : ""}">
          <div class="film-thumb" style="background: ${f.accent};" data-play-film="${f.id}">
            ${f.poster ? `<img class="cover-img" src="${f.poster}" alt="" loading="lazy" onerror="this.remove()" />` : ""}
            <div class="film-thumb-top">
              <span class="cover-tag">${f.category}</span>
              <span class="cover-tag">${f.year} · ${f.duration}</span>
            </div>
            <button type="button" class="play-circle" aria-label="播放 ${f.title}">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
            </button>
            <div class="film-thumb-bottom">
              <span class="cover-tag">点击站内播放预告 / 片段</span>
            </div>
          </div>
          <div class="film-info">
            <span class="film-role mono">${f.role}</span>
            <h3>${f.title}</h3>
            <p>${f.summary}</p>
            <div class="game-highlights">
              ${f.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
            </div>
            <div class="film-actions">
              <button type="button" class="btn-primary btn-sm" data-play-film="${f.id}">▶ 立即播放</button>
              <button type="button" class="btn-ghost btn-sm" data-inquiry="影视 / 动画 / AIGC 项目合作">咨询此类合作</button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    filmsGrid.querySelectorAll("[data-play-film]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const film = DATA.films.find((x) => x.id === el.dataset.playFilm);
        if (film) openVideoModal(film);
      });
    });
  }

  // 2.3 Render Consulting Services
  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid) {
    servicesGrid.innerHTML = DATA.services
      .map(
        (s) => `
        <article class="service-card spotlight-card">
          <div class="service-head">
            <span class="service-code mono">${s.code}</span>
            <span class="service-badge">${s.badge}</span>
          </div>
          <h3>${s.title}</h3>
          <p class="service-desc">${s.desc}</p>
          <div class="service-meta-box">
            <span>适用对象：</span>${s.suitableFor}
          </div>
          <ul class="deliver-list">
            ${s.deliverables.map((d) => `<li>${d}</li>`).join("")}
          </ul>
          <div class="service-footer">
            <span class="service-cycle mono">周期：${s.cycle}</span>
            <button type="button" class="btn-primary btn-sm" data-inquiry="${s.inquiryType}">发起询盘</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 2.4 Render 20-Year Milestones
  const timelineList = document.getElementById("timelineList");
  if (timelineList) {
    timelineList.innerHTML = DATA.milestones
      .map(
        (m) => `
        <div class="timeline-item">
          <span class="timeline-period mono">${m.period}</span>
          <h4>${m.title}</h4>
          <p>${m.desc}</p>
        </div>
      `
      )
      .join("");
  }

  // 2.5 Populate Contact Info & Portfolio Links
  const { phone, email, wechatId } = DATA.profile.contact;
  const cleanPhone = (phone || "").replace(/[^0-9+]/g, "");
  const phoneTextEl = document.getElementById("contactPhoneText");
  if (phoneTextEl) phoneTextEl.textContent = phone;
  const callLinkEl = document.getElementById("callPhoneLink");
  if (callLinkEl) callLinkEl.href = `tel:${cleanPhone}`;
  document.getElementById("contactEmailText").textContent = email;
  document.getElementById("mailLink").href = `mailto:${email}`;
  document.getElementById("contactWechatText").textContent = wechatId;

  const portfolioLinksGrid = document.getElementById("portfolioLinksGrid");
  if (portfolioLinksGrid) {
    portfolioLinksGrid.innerHTML = DATA.profile.portfolioLinks
      .map(
        (l) => `
        <a class="ext-link-card" href="${l.url}" target="_blank" rel="noopener">
          <span>${l.label}</span>
          <span class="ext-badge">${l.badge} ↗</span>
        </a>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     3. Inquiry Flow & One-Click Contact Actions
     ------------------------------------------------------------------------ */
  const inqTypeSelect = document.getElementById("inqType");
  const mainInquiryForm = document.getElementById("mainInquiryForm");
  const inquiryResult = document.getElementById("inquiryResult");
  const briefPreview = document.getElementById("briefPreview");
  const mailtoBriefBtn = document.getElementById("mailtoBriefBtn");

  function jumpToInquiry(presetType) {
    if (presetType && inqTypeSelect) {
      const opt = Array.from(inqTypeSelect.options).find((o) => o.value === presetType);
      if (opt) inqTypeSelect.value = presetType;
    }
    document.getElementById("chapter-6")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("inqName")?.focus(), 600);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-inquiry]");
    if (btn) {
      jumpToInquiry(btn.dataset.inquiry);
    }
  });

  document.getElementById("navInquiryBtn")?.addEventListener("click", () => jumpToInquiry());
  document.getElementById("heroInquiryBtn")?.addEventListener("click", () => jumpToInquiry());
  document.getElementById("dockInquiryBtn")?.addEventListener("click", () => jumpToInquiry());

  document.getElementById("copyPhoneBtn")?.addEventListener("click", () => copyText(phone, "商务电话"));
  document.getElementById("dockPhoneBtn")?.addEventListener("click", () => copyText(phone, "商务电话"));
  document.getElementById("copyEmailBtn")?.addEventListener("click", () => copyText(email, "商务邮箱"));
  document.getElementById("dockEmailBtn")?.addEventListener("click", () => copyText(email, "商务邮箱"));
  document.getElementById("copyWechatBtn")?.addEventListener("click", () => copyText(wechatId, "微信号"));

  let latestBrief = "";
  mainInquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inqName").value.trim();
    const contact = document.getElementById("inqContact").value.trim();
    const type = inqTypeSelect.value;
    const brief = document.getElementById("inqBrief").value.trim() || "期待进一步沟通细节";

    latestBrief = [
      `【商务合作询盘 · 猩光闪闪】`,
      `来访方：${name}`,
      `联系方式：${contact}`,
      `合作方向：${type}`,
      `项目简述：${brief}`,
    ].join("\n");

    briefPreview.textContent = latestBrief;
    const subject = encodeURIComponent(`[商务询盘] ${type} - ${name}`);
    const body = encodeURIComponent(latestBrief);
    mailtoBriefBtn.href = `mailto:${email}?subject=${subject}&body=${body}`;

    mainInquiryForm.hidden = true;
    inquiryResult.hidden = false;
    showToast("商务简报已生成，可一键复制或发送邮件");
  });

  document.getElementById("copyBriefBtn")?.addEventListener("click", () => {
    copyText(latestBrief, "商务询盘简报");
  });

  document.getElementById("resetInquiryBtn")?.addEventListener("click", () => {
    mainInquiryForm.reset();
    mainInquiryForm.hidden = false;
    inquiryResult.hidden = true;
  });

  /* ------------------------------------------------------------------------
     4. Cinema Video Player Modal (Supports MP4 / iframe / Live Demo Canvas)
     ------------------------------------------------------------------------ */
  const videoModal = document.getElementById("videoModal");
  const videoStage = document.getElementById("videoStage");
  let demoReelRaf = null;

  function stopDemoReel() {
    if (demoReelRaf) {
      cancelAnimationFrame(demoReelRaf);
      demoReelRaf = null;
    }
    videoStage.innerHTML = "";
  }

  function startProceduralReel(film) {
    const c = document.createElement("canvas");
    c.width = 960;
    c.height = 540;
    videoStage.appendChild(c);
    const ctx = c.getContext("2d");
    const start = performance.now();

    function draw(now) {
      const t = (now - start) / 1000;
      ctx.fillStyle = "#040712";
      ctx.fillRect(0, 0, c.width, c.height);

      // Animated cinematic light rays
      const grad = ctx.createRadialGradient(
        c.width * (0.5 + Math.sin(t * 0.6) * 0.16),
        c.height * (0.5 + Math.cos(t * 0.45) * 0.1),
        20,
        c.width * 0.5,
        c.height * 0.5,
        460
      );
      grad.addColorStop(0, "rgba(0, 240, 255, 0.35)");
      grad.addColorStop(0.45, "rgba(138, 63, 252, 0.22)");
      grad.addColorStop(1, "rgba(4, 7, 18, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, c.width, c.height);

      // Moving starlight streaks
      for (let i = 0; i < 48; i++) {
        const x = ((i * 97 + t * (90 + (i % 5) * 35)) % (c.width + 120)) - 60;
        const y = (i * 53) % c.height;
        const w = 18 + (i % 4) * 14;
        ctx.fillStyle = i % 2 === 0 ? "rgba(0,240,255,0.45)" : "rgba(255,42,133,0.35)";
        ctx.fillRect(x, y, w, 1.5);
      }

      // Cinema letterbox bars
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, c.width, 54);
      ctx.fillRect(0, c.height - 54, c.width, 54);

      // Title & timecode overlay
      ctx.fillStyle = "rgba(0, 240, 255, 0.85)";
      ctx.font = "600 13px 'JetBrains Mono', monospace";
      ctx.fillText(`XINGGUANG SHOWREEL PREVIEW  //  ${film.year}`, 36, 34);

      const sec = Math.floor(t % 60).toString().padStart(2, "0");
      const ms = Math.floor((t * 24) % 24).toString().padStart(2, "0");
      ctx.fillText(`TC 00:00:${sec}:${ms}  ·  24FPS`, c.width - 220, 34);

      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 32px 'Noto Sans SC', sans-serif";
      ctx.fillText(film.title, c.width / 2, c.height / 2 - 12);

      ctx.fillStyle = "#9aa7c2";
      ctx.font = "400 15px 'Noto Sans SC', sans-serif";
      ctx.fillText("演示预览模式 · 在 data.js 填入真实 MP4 / B站嵌入链接即可播放正片预告", c.width / 2, c.height / 2 + 28);
      ctx.textAlign = "left";

      // Progress bar
      const pct = (t % 15) / 15;
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      ctx.fillRect(36, c.height - 28, c.width - 72, 4);
      ctx.fillStyle = "#00f0ff";
      ctx.fillRect(36, c.height - 28, (c.width - 72) * pct, 4);

      demoReelRaf = requestAnimationFrame(draw);
    }

    demoReelRaf = requestAnimationFrame(draw);
  }

  function openVideoModal(film) {
    stopDemoReel();
    document.getElementById("videoModalCat").textContent = `${film.category} · ${film.role}`;
    document.getElementById("videoModalTitle").textContent = film.title;
    document.getElementById("videoModalMeta").textContent = `${film.year} · ${film.duration}`;
    document.getElementById("videoModalDesc").textContent = film.summary;

    if (film.videoType === "mp4" && film.videoUrl) {
      videoStage.innerHTML = `<video src="${film.videoUrl}" ${film.poster ? `poster="${film.poster}"` : ""} controls autoplay playsinline></video>`;
    } else if (film.videoType === "hls" && film.videoUrl) {
      videoStage.innerHTML = `<video id="hlsVideo" ${film.poster ? `poster="${film.poster}"` : ""} controls autoplay playsinline></video>`;
      const vid = document.getElementById("hlsVideo");
      if (window.Hls && Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(film.videoUrl);
        hls.attachMedia(vid);
      } else {
        vid.src = film.videoUrl; // Safari 原生支持 HLS
      }
    } else if (film.videoType === "iframe" && film.videoUrl) {
      videoStage.innerHTML = `<iframe src="${film.videoUrl}" allowfullscreen allow="autoplay; fullscreen"></iframe>`;
    } else {
      startProceduralReel(film);
    }

    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");
  }

  document.getElementById("videoInquiryBtn")?.addEventListener("click", () => {
    closeModal("videoModal");
    jumpToInquiry("影视 / 动画 / AIGC 项目合作");
  });

  /* ------------------------------------------------------------------------
     5. WeChat MiniGame Modal
     ------------------------------------------------------------------------ */
  const wechatModal = document.getElementById("wechatModal");
  let currentWechatGameName = "";

  function openWechatModal(game) {
    currentWechatGameName = game.links.wechatName || game.title;
    document.getElementById("wechatModalTitle").textContent = currentWechatGameName;
    const descEl = document.getElementById("wechatModalDesc");
    if (descEl) descEl.textContent = game.pitch || "";
    const frame = document.querySelector(".qr-frame");
    if (frame) {
      if (game.links.qrImage) {
        frame.innerHTML = `<img src="${game.links.qrImage}" alt="小程序码" class="qr-real" />`;
      } else {
        frame.innerHTML = `<div class="qr-grid" aria-hidden="true"></div><span class="mono">小程序码待补<br /><small>请在微信搜索小游戏名称体验</small></span>`;
      }
    }
    document.getElementById("wechatModalTip").textContent =
      game.links.wechatTip || "在微信中搜索该小游戏名称即可直接体验。";
    wechatModal.classList.add("open");
    wechatModal.setAttribute("aria-hidden", "false");
  }

  document.getElementById("copyWechatGameBtn")?.addEventListener("click", () => {
    copyText(currentWechatGameName, "微信小游戏名称");
  });

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    if (id === "videoModal") {
      stopDemoReel();
      const stage = document.getElementById("videoStage");
      if (stage) stage.innerHTML = ""; // 关闭时清空播放器，停止视频/音频
    }
  }

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll(".modal-backdrop").forEach((bg) => {
    bg.addEventListener("click", (e) => {
      if (e.target === bg) closeModal(bg.id);
    });
  });

  /* ------------------------------------------------------------------------
     6. WebGL 18,000-Particle 6-Chapter Morphing Engine
     ------------------------------------------------------------------------ */
  const THEMES = {
    neon: {
      c1: [0.0, 0.94, 1.0],
      c2: [0.54, 0.25, 0.99],
      c3: [1.0, 0.16, 0.52],
      css1: "#00f0ff",
      css2: "#8a3ffc",
      css3: "#ff2a85",
    },
    aurora: {
      c1: [0.0, 1.0, 0.68],
      c2: [0.08, 0.72, 1.0],
      c3: [0.64, 0.35, 1.0],
      css1: "#00ffad",
      css2: "#14b8ff",
      css3: "#a359ff",
    },
    solar: {
      c1: [1.0, 0.78, 0.18],
      c2: [1.0, 0.34, 0.12],
      c3: [0.96, 0.14, 0.45],
      css1: "#ffc72e",
      css2: "#ff571f",
      css3: "#f52473",
    },
    ice: {
      c1: [0.76, 0.95, 1.0],
      c2: [0.22, 0.62, 1.0],
      c3: [0.35, 0.28, 0.98],
      css1: "#c2f2ff",
      css2: "#389eff",
      css3: "#5947fa",
    },
  };

  const state = {
    scrollRaw: 0,
    scrollSmooth: 0,
    scrollVelocity: 0,
    mouseX: 0,
    mouseY: 0,
    mouseSmoothX: 0,
    mouseSmoothY: 0,
    colorA: [...THEMES.neon.c1],
    colorB: [...THEMES.neon.c2],
    colorC: [...THEMES.neon.c3],
    targetA: [...THEMES.neon.c1],
    targetB: [...THEMES.neon.c2],
    targetC: [...THEMES.neon.c3],
    time: 0,
  };

  document.querySelectorAll("#themePills .theme-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const t = THEMES[pill.dataset.theme];
      if (!t) return;
      state.targetA = [...t.c1];
      state.targetB = [...t.c2];
      state.targetC = [...t.c3];
      document.documentElement.style.setProperty("--accent-1", t.css1);
      document.documentElement.style.setProperty("--accent-2", t.css2);
      document.documentElement.style.setProperty("--accent-3", t.css3);
      document
        .querySelectorAll("#themePills .theme-pill")
        .forEach((p) => p.classList.toggle("active", p === pill));
    });
  });

  const canvas = document.getElementById("stageCanvas");
  const gl = canvas.getContext("webgl", {
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });

  const PARTICLE_COUNT = 18000;

  function buildGeometry(count) {
    const pos0 = new Float32Array(count * 3);
    const pos1 = new Float32Array(count * 3);
    const pos2 = new Float32Array(count * 3);
    const pos3 = new Float32Array(count * 3);
    const pos4 = new Float32Array(count * 3);
    const pos5 = new Float32Array(count * 3);
    const seed = new Float32Array(count * 3);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const gridSide = Math.ceil(Math.sqrt(count));

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const t = i / count;
      const r1 = Math.random();
      const r2 = Math.random();
      const r3 = Math.random();

      seed[i3] = r1;
      seed[i3 + 1] = r2;
      seed[i3 + 2] = 0.45 + Math.pow(r3, 2.2) * 1.45;

      // 0: Starlight Core + Rings (Hero)
      if (i < count * 0.72) {
        const y = 1 - (i / (count * 0.72)) * 2;
        const radY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        const rad = 1.65 + (r1 - 0.5) * 0.14;
        pos0[i3] = Math.cos(theta) * radY * rad;
        pos0[i3 + 1] = y * rad;
        pos0[i3 + 2] = Math.sin(theta) * radY * rad;
      } else {
        const ringIdx = i % 2;
        const angle = r1 * Math.PI * 2;
        const ringR = ringIdx === 0 ? 2.45 + (r2 - 0.5) * 0.25 : 3.05 + (r2 - 0.5) * 0.35;
        const tilt = ringIdx === 0 ? 0.45 : -0.65;
        const rx = Math.cos(angle) * ringR;
        const rz = Math.sin(angle) * ringR;
        pos0[i3] = rx;
        pos0[i3 + 1] = rz * Math.sin(tilt) + (r3 - 0.5) * 0.12;
        pos0[i3 + 2] = rz * Math.cos(tilt);
      }

      // 1: Game Engine Matrix Wave (Xingguang Games)
      const gx = (i % gridSide) / gridSide - 0.5;
      const gz = Math.floor(i / gridSide) / gridSide - 0.5;
      const wx = gx * 7.8;
      const wz = gz * 7.8;
      const dist = Math.sqrt(wx * wx + wz * wz);
      pos1[i3] = wx;
      pos1[i3 + 1] = Math.sin(dist * 1.6) * 0.65 + Math.cos(wx * 0.85) * Math.sin(wz * 0.85) * 0.42 - 0.3;
      pos1[i3 + 2] = wz;

      // 2: Cinema Warp Tunnel (Film & Animation)
      const tAng = r1 * Math.PI * 2;
      const tZ = (t - 0.5) * 14.0;
      const tR = 1.55 + Math.pow(r2, 1.5) * 2.25;
      pos2[i3] = Math.cos(tAng) * tR;
      pos2[i3 + 1] = Math.sin(tAng) * tR;
      pos2[i3 + 2] = tZ;

      // 3: Story Torus Knot (Consulting)
      const u = t * Math.PI * 2 * 3.0;
      const knotR = 1.65 + 0.65 * Math.cos((5.0 * u) / 3.0);
      const phi = r1 * Math.PI * 2;
      const tubeR = Math.sqrt(r2) * 0.24;
      pos3[i3] = knotR * Math.cos(u) + Math.cos(phi) * tubeR;
      pos3[i3 + 1] = 0.95 * Math.sin((5.0 * u) / 3.0) + Math.sin(phi) * tubeR;
      pos3[i3 + 2] = knotR * Math.sin(u) + (r3 - 0.5) * 0.24;

      // 4: 20-Year Spiral Galaxy (Credentials)
      const arms = 4;
      const radius = Math.pow(r1, 0.72) * 4.4;
      const spin = radius * 1.6 + ((i % arms) / arms) * Math.PI * 2;
      const spread = (r2 - 0.5) * (0.28 + radius * 0.16);
      pos4[i3] = Math.cos(spin) * radius + spread;
      pos4[i3 + 1] = (r3 - 0.5) * (0.5 / (0.35 + radius * 0.45));
      pos4[i3 + 2] = Math.sin(spin) * radius + spread;

      // 5: Starlight Halo (Contact Finale)
      const hAng = t * Math.PI * 2 * 7.0 + r1 * 0.4;
      const majorR = 2.45;
      const minorR = 0.42 + r2 * 0.52;
      const vAng = r3 * Math.PI * 2;
      pos5[i3] = (majorR + minorR * Math.cos(vAng)) * Math.cos(hAng);
      pos5[i3 + 1] = (majorR + minorR * Math.cos(vAng)) * Math.sin(hAng);
      pos5[i3 + 2] = minorR * Math.sin(vAng) * 1.35;
    }

    return { pos0, pos1, pos2, pos3, pos4, pos5, seed };
  }

  let webglReady = false;
  let uniforms = {};

  if (gl) {
    const vsSrc = `
      precision highp float;
      attribute vec3 aPos0, aPos1, aPos2, aPos3, aPos4, aPos5, aSeed;
      uniform float uTime, uScroll, uVelocity;
      uniform vec2 uMouse, uResolution;
      uniform vec3 uColorA, uColorB, uColorC;
      varying vec3 vColor;
      varying float vAlpha;

      mat2 rot(float a) {
        float s = sin(a), c = cos(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        float seg = clamp(uScroll, 0.0, 4.9999);
        float f = smoothstep(0.0, 1.0, fract(seg));
        vec3 basePos;
        if (seg < 1.0) basePos = mix(aPos0, aPos1, f);
        else if (seg < 2.0) basePos = mix(aPos1, aPos2, f);
        else if (seg < 3.0) basePos = mix(aPos2, aPos3, f);
        else if (seg < 4.0) basePos = mix(aPos3, aPos4, f);
        else basePos = mix(aPos4, aPos5, f);

        float phase = uTime * 0.8 + aSeed.x * 6.2831;
        vec3 flow = vec3(
          sin(basePos.y * 1.35 + phase) * 0.12,
          cos(basePos.x * 1.25 + phase * 0.85) * 0.12,
          sin(basePos.z * 1.15 + phase * 1.1) * 0.12
        );

        float tunnelFactor = 1.0 - smoothstep(0.0, 0.9, abs(uScroll - 2.0));
        basePos.z += tunnelFactor * mod(uTime * 3.4 + aSeed.y * 14.0, 14.0) * 0.42 - tunnelFactor * 2.8;
        basePos.z += uVelocity * 1.4 * (aSeed.x - 0.5);

        vec3 pos = basePos + flow;
        pos.xz *= rot(uTime * 0.14 + uScroll * 0.5 + uMouse.x * 0.45);
        pos.yz *= rot(sin(uTime * 0.1) * 0.12 + uMouse.y * 0.3);

        float camDist = 6.3 - tunnelFactor * 1.1;
        float z = pos.z - camDist;
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 proj = vec2(pos.x * 1.65 / aspect, pos.y * 1.65) / max(-z, 0.25);
        gl_Position = vec4(proj, clamp((-z - 0.2) / 24.0, 0.0, 1.0) * 2.0 - 1.0, 1.0);

        float depthScale = clamp(7.2 / max(-z, 0.8), 0.35, 3.0);
        gl_PointSize = aSeed.z * depthScale * 3.2 * (uResolution.y / 900.0);

        float m1 = clamp((pos.x + 2.8) / 5.6 + sin(uTime * 0.45 + aSeed.x * 4.0) * 0.15, 0.0, 1.0);
        float m2 = clamp((pos.y + 2.4) / 4.8 + aSeed.y * 0.25, 0.0, 1.0);
        vec3 col = mix(uColorA, uColorB, m1);
        col = mix(col, uColorC, smoothstep(0.35, 0.95, m2) * 0.72);

        vColor = col * (0.76 + 0.28 * sin(uTime * 2.2 + aSeed.x * 16.0));
        vAlpha = smoothstep(14.0, 2.0, -z) * (0.36 + 0.46 * aSeed.y);
      }
    `;

    const fsSrc = `
      precision mediump float;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 cxy = 2.0 * gl_PointCoord - 1.0;
        float r2 = dot(cxy, cxy);
        if (r2 > 1.0) discard;
        float glow = exp(-r2 * 3.5);
        float core = exp(-r2 * 14.0);
        gl_FragColor = vec4(vColor * glow + vec3(1.0) * core * 0.5, glow * vAlpha);
      }
    `;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);

    if (vs && fs) {
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);

      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.useProgram(prog);
        const geo = buildGeometry(PARTICLE_COUNT);
        ["aPos0", "aPos1", "aPos2", "aPos3", "aPos4", "aPos5", "aSeed"].forEach((name, idx) => {
          const data = [geo.pos0, geo.pos1, geo.pos2, geo.pos3, geo.pos4, geo.pos5, geo.seed][idx];
          const loc = gl.getAttribLocation(prog, name);
          if (loc < 0) return;
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
        });

        uniforms = {
          uTime: gl.getUniformLocation(prog, "uTime"),
          uScroll: gl.getUniformLocation(prog, "uScroll"),
          uVelocity: gl.getUniformLocation(prog, "uVelocity"),
          uMouse: gl.getUniformLocation(prog, "uMouse"),
          uResolution: gl.getUniformLocation(prog, "uResolution"),
          uColorA: gl.getUniformLocation(prog, "uColorA"),
          uColorB: gl.getUniformLocation(prog, "uColorB"),
          uColorC: gl.getUniformLocation(prog, "uColorC"),
        };

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.disable(gl.DEPTH_TEST);
        webglReady = true;
      }
    }
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    if (gl && webglReady) gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener("resize", resize);

  /* ------------------------------------------------------------------------
     7. Ambient Web Audio Synth (Optional Toggle)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let masterGain = null;
  let filterNode = null;
  let osc2 = null;
  let audioEnabled = false;
  const audioBtn = document.getElementById("audioToggle");

  audioBtn?.addEventListener("click", () => {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0;

      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = "lowpass";
      filterNode.frequency.value = 320;
      filterNode.Q.value = 2.0;

      const osc1 = audioCtx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.value = 55;

      osc2 = audioCtx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.value = 110.2;

      osc1.connect(filterNode);
      osc2.connect(filterNode);
      filterNode.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      osc1.start();
      osc2.start();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    audioEnabled = !audioEnabled;
    masterGain.gain.linearRampToValueAtTime(audioEnabled ? 0.055 : 0.0, audioCtx.currentTime + 0.45);
    audioBtn.classList.toggle("active", audioEnabled);
  });

  /* ------------------------------------------------------------------------
     8. Scroll Tracking, Reveals, Spotlight & Custom Cursor
     ------------------------------------------------------------------------ */
  const chapters = Array.from(document.querySelectorAll(".chapter"));
  const railItems = Array.from(document.querySelectorAll(".rail-item"));
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const topProgressBar = document.getElementById("topProgressBar");
  const railFill = document.getElementById("railFill");
  const navbar = document.getElementById("navbar");
  const chapterStatus = document.getElementById("chapterStatus");
  const scrollCue = document.getElementById("scrollCue");

  function onScroll() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    state.scrollRaw = ratio * 5.0;

    const pct = (ratio * 100).toFixed(2) + "%";
    topProgressBar.style.width = pct;
    railFill.style.height = pct;
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    if (scrollCue) scrollCue.style.opacity = window.scrollY > 80 ? "0" : "1";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.chapter || 0);
          if (chapterStatus) chapterStatus.textContent = entry.target.dataset.name || "";
          railItems.forEach((btn, i) => btn.classList.toggle("active", i === idx));
          navLinks.forEach((a) => a.classList.toggle("active", Number(a.dataset.chapter) === idx));
        }
      });
    },
    { threshold: 0.35 }
  );
  chapters.forEach((c) => chapterObserver.observe(c));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  railItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelector(btn.dataset.target)?.scrollIntoView({ behavior: "smooth" });
    });
  });

  function bindSpotlightCards(root = document) {
    root.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }
  bindSpotlightCards();

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "translate(0px, 0px)";
    });
  });

  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  let ringX = window.innerWidth / 2;
  let ringY = window.innerHeight / 2;
  let dotX = ringX;
  let dotY = ringY;

  window.addEventListener("pointermove", (e) => {
    state.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    state.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    dotX = e.clientX;
    dotY = e.clientY;
    if (cursorDot) {
      cursorDot.style.opacity = "1";
      cursorDot.style.left = dotX + "px";
      cursorDot.style.top = dotY + "px";
    }
    if (cursorRing) cursorRing.style.opacity = "1";
  });

  document.addEventListener("mouseover", (e) => {
    const interactive = e.target.closest("a, button, input, select, textarea, .film-thumb, .spotlight-card");
    document.body.classList.toggle("cursor-hover", Boolean(interactive));
  });

  /* ------------------------------------------------------------------------
     9. Main Render Loop
     ------------------------------------------------------------------------ */
  let lastFrame = performance.now();
  const lerp = (a, b, t) => a + (b - a) * t;

  function animate(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    const prev = state.scrollSmooth;
    state.scrollSmooth = lerp(state.scrollSmooth, state.scrollRaw, 0.075);
    const vel = (state.scrollSmooth - prev) / Math.max(dt, 0.001);
    state.scrollVelocity = lerp(state.scrollVelocity, Math.max(-4, Math.min(4, vel)), 0.12);

    state.mouseSmoothX = lerp(state.mouseSmoothX, state.mouseX, 0.08);
    state.mouseSmoothY = lerp(state.mouseSmoothY, state.mouseY, 0.08);

    for (let i = 0; i < 3; i++) {
      state.colorA[i] = lerp(state.colorA[i], state.targetA[i], 0.06);
      state.colorB[i] = lerp(state.colorB[i], state.targetB[i], 0.06);
      state.colorC[i] = lerp(state.colorC[i], state.targetC[i], 0.06);
    }

    ringX = lerp(ringX, dotX, 0.18);
    ringY = lerp(ringY, dotY, 0.18);
    if (cursorRing) {
      cursorRing.style.left = ringX + "px";
      cursorRing.style.top = ringY + "px";
    }

    if (audioEnabled && filterNode && osc2 && audioCtx) {
      const freq = 220 + (state.scrollSmooth / 5.0) * 620 + Math.abs(state.scrollVelocity) * 120;
      filterNode.frequency.setTargetAtTime(Math.min(1600, freq), audioCtx.currentTime, 0.08);
      osc2.frequency.setTargetAtTime(110.2 + state.scrollSmooth * 7.5, audioCtx.currentTime, 0.1);
    }

    state.time += dt;

    if (gl && webglReady) {
      gl.clearColor(0.015, 0.024, 0.052, 0.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uniforms.uTime, state.time);
      gl.uniform1f(uniforms.uScroll, state.scrollSmooth);
      gl.uniform1f(uniforms.uVelocity, state.scrollVelocity);
      gl.uniform2f(uniforms.uMouse, state.mouseSmoothX, state.mouseSmoothY);
      gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
      gl.uniform3fv(uniforms.uColorA, state.colorA);
      gl.uniform3fv(uniforms.uColorB, state.colorB);
      gl.uniform3fv(uniforms.uColorC, state.colorC);
      gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT);
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
