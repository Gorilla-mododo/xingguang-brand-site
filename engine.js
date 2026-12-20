/* ==========================================================================
   猩光闪闪 / 刘骏（Paul Liu）个人品牌总站
   Restrained Warm Starlight WebGL Atmosphere + Editorial Data & Interactions
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Consistent Inline SVG Icons (1.6px stroke)
     ------------------------------------------------------------------------ */
  const ICON_ARROW_UP_RIGHT = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;
  const ICON_PLAY = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>`;

  /* ------------------------------------------------------------------------
     1. Toast & Clipboard Utility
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
     2. Render Business Modules from data.js
     ------------------------------------------------------------------------ */
  // 2.1 Games Showcase (Asymmetric Flagship + Split Grid)
  const gamesGrid = document.getElementById("gamesGrid");

  function renderGames(filter = "all") {
    if (!gamesGrid) return;
    const list =
      filter === "all"
        ? DATA.games
        : DATA.games.filter((g) => g.platforms.includes(filter));

    gamesGrid.innerHTML = list
      .map((g, idx) => {
        const isFlagship = idx === 0 && list.length > 1;
        const platBtns = [];
        if (g.platforms.includes("steam") && g.links.steam) {
          platBtns.push(
            `<a class="plat-link" href="${g.links.steam}" target="_blank" rel="noopener">Steam 商店 ${ICON_ARROW_UP_RIGHT}</a>`
          );
        }
        if (g.platforms.includes("steam") && g.links.steamDemo) {
          platBtns.push(
            `<a class="plat-link" href="${g.links.steamDemo}" target="_blank" rel="noopener">Steam Demo ${ICON_ARROW_UP_RIGHT}</a>`
          );
        }
        if (g.platforms.includes("taptap") && g.links.taptap) {
          platBtns.push(
            `<a class="plat-link" href="${g.links.taptap}" target="_blank" rel="noopener">TapTap ${ICON_ARROW_UP_RIGHT}</a>`
          );
        }
        if (g.platforms.includes("wechat")) {
          platBtns.push(
            `<button type="button" class="plat-link" data-wechat-game="${g.id}">微信小游戏 ${ICON_ARROW_UP_RIGHT}</button>`
          );
        }
        if (g.trailerUrl) {
          platBtns.push(
            `<button type="button" class="plat-link" data-trailer-game="${g.id}">预告片 ${ICON_PLAY}</button>`
          );
        }

        return `
          <article class="game-entry ${isFlagship ? "is-flagship" : ""}">
            <div class="game-visual" style="background: ${g.accent};">
              ${g.poster ? `<img class="game-poster" src="${g.poster}" alt="${g.title} 封面" loading="lazy" />` : ""}
              <div class="game-visual-top">
                <span class="visual-label tabular">${g.coverTag}</span>
                <span class="visual-label tabular">${g.year}</span>
              </div>
              <div class="game-visual-bottom">
                <span class="status-label">${g.status}</span>
              </div>
            </div>
            <div class="game-content">
              <div class="game-title-row">
                <h3>${g.title}</h3>
                <span class="game-genre">${g.genre}</span>
              </div>
              <p class="game-pitch">${g.pitch}</p>
              <ul class="game-points">
                ${g.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>
              <div class="platform-links">
                ${platBtns.join("")}
              </div>
              ${g.qrImage ? `<div class="game-qr-row"><img src="${g.qrImage}" alt="${g.qrLabel || "二维码"}" loading="lazy" /><span>${g.qrLabel || ""}</span></div>` : ""}
            </div>
          </article>
        `;
      })
      .join("");

    gamesGrid.querySelectorAll("[data-wechat-game]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const game = DATA.games.find((x) => x.id === btn.dataset.wechatGame);
        if (game) openWechatModal(game);
      });
    });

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

  document.querySelectorAll("#gameFilters .filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("#gameFilters .filter-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderGames(tab.dataset.filter);
    });
  });

  // 2.2 Films & Animation (Featured Screening + Ruled Filmography Ledger)
  const filmsGrid = document.getElementById("filmsGrid");
  if (filmsGrid && DATA.films.length) {
    const featured = DATA.films.find((f) => f.featured) || DATA.films[0];
    const others = DATA.films.filter((f) => f.id !== featured.id);

    filmsGrid.innerHTML = `
      <article class="featured-screening">
        <div class="screening-frame" style="background: ${featured.accent};" data-play-film="${featured.id}" role="button" tabindex="0" aria-label="播放 ${featured.title}">
          ${featured.poster ? `<img class="screening-poster" src="${featured.poster}" alt="${featured.title} 海报" />` : ""}
          <div class="frame-top">
            <span class="visual-label">${featured.category}</span>
            <span class="visual-label tabular">${featured.year} · ${featured.duration}</span>
          </div>
          <span class="play-trigger" aria-hidden="true">${ICON_PLAY}</span>
          <div class="frame-bottom">
            <span class="visual-label">站内放映 · 点击播放预告片</span>
          </div>
        </div>
        <div class="screening-meta">
          <span class="role-line">${featured.role}</span>
          <h3>${featured.title}</h3>
          <p>${featured.summary}</p>
          <ul class="game-points">
            ${featured.tags.map((t) => `<li>${t}</li>`).join("")}
          </ul>
          <div class="film-actions">
            <button type="button" class="btn btn-primary btn-sm" data-play-film="${featured.id}">立即放映</button>
            <button type="button" class="btn btn-secondary btn-sm" data-inquiry="影视 / 动画 / AIGC 项目合作">咨询同类合作</button>
          </div>
        </div>
      </article>

      <div class="filmography-ledger">
        ${others
          .map(
            (f) => `
          <article class="film-row">
            ${f.poster ? `<img class="film-thumb" src="${f.poster}" alt="${f.title} 海报" loading="lazy" />` : `<span class="film-thumb film-thumb-empty" aria-hidden="true"></span>`}
            <span class="film-row-year tabular">${f.year}</span>
            <div class="film-row-title">
              <h4>${f.title}</h4>
              <span>${f.role}</span>
            </div>
            <p class="film-row-summary">${f.summary}</p>
            <div class="film-row-cta">
              <span class="film-duration tabular">${f.duration}</span>
              <button type="button" class="btn btn-secondary btn-sm" data-play-film="${f.id}">
                <span>播放片段</span>
              </button>
              ${f.links && f.links.bilibili ? `<a class="btn btn-secondary btn-sm" href="${f.links.bilibili}" target="_blank" rel="noopener"><span>B 站观看</span></a>` : ""}
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;

    filmsGrid.querySelectorAll("[data-play-film]").forEach((el) => {
      const trigger = (e) => {
        e.stopPropagation();
        const film = DATA.films.find((x) => x.id === el.dataset.playFilm);
        if (film) openVideoModal(film);
      };
      el.addEventListener("click", trigger);
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            trigger(e);
          }
        });
      }
    });
  }

  // 2.25 Animations Collection (Bilibili zone -> watch.html)
  const animationsGrid = document.getElementById("animationsGrid");
  if (animationsGrid && DATA.animations && DATA.animations.length) {
    animationsGrid.innerHTML = DATA.animations
      .map(
        (a) => `
        <a class="anime-card" href="watch.html?id=${a.id}">
          ${a.poster ? `<img class="anime-card-poster" src="${a.poster}" alt="${a.title} 海报" loading="lazy" />` : ""}
          <div class="anime-card-body">
            <h4>${a.title}</h4>
            <span class="anime-card-meta">${a.category} · ${a.year} · 全 ${a.episodes.length} 集</span>
            <p>${a.summary}</p>
            <span class="anime-card-cta">进入放映页 →</span>
          </div>
        </a>`
      )
      .join("");
  }

  // 2.3 Consulting Services Ledger
  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid) {
    servicesGrid.innerHTML = DATA.services
      .map(
        (s) => `
        <article class="service-row">
          <div class="service-row-head">
            <h3>${s.code ? `<span class="service-code tabular">${s.code} · </span>` : ""}${s.title}</h3>
            <span class="service-cycle tabular">周期：${s.cycle}</span>
          </div>
          <p class="service-desc">${s.desc}</p>
          ${s.suitableFor ? `<p class="service-suitable">适合：${s.suitableFor}</p>` : ""}
          <div class="service-details">
            <ul class="deliver-list">
              ${s.deliverables.map((d) => `<li>${d}</li>`).join("")}
            </ul>
            <button type="button" class="btn btn-secondary btn-sm" data-inquiry="${s.inquiryType}">发起询盘</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 2.4 Chronology
  const timelineList = document.getElementById("timelineList");
  if (timelineList) {
    timelineList.innerHTML = DATA.milestones
      .map(
        (m) => `
        <article class="chrono-row">
          <span class="chrono-period tabular">${m.period}</span>
          <div class="chrono-body">
            <h4>${m.title}</h4>
            <p>${m.desc}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 2.5 Contact & Portfolio Links
  const { phone, email, wechatId } = DATA.profile.contact;
  // Paul 2026-11-29 决定：网站不公开手机号（data.js 中 phone 为空）——有号码时才接线电话 UI
  if (phone) {
    const cleanPhone = phone.replace(/[^0-9+]/g, "");
    const phoneTextEl = document.getElementById("contactPhoneText");
    if (phoneTextEl) phoneTextEl.textContent = phone;
    const callLinkEl = document.getElementById("callPhoneLink");
    if (callLinkEl) callLinkEl.href = `tel:${cleanPhone}`;
  }
  document.getElementById("contactEmailText").textContent = email;
  document.getElementById("mailLink").href = `mailto:${email}`;
  document.getElementById("contactWechatText").textContent = wechatId;

  const portfolioLinksGrid = document.getElementById("portfolioLinksGrid");
  if (portfolioLinksGrid) {
    portfolioLinksGrid.innerHTML = DATA.profile.portfolioLinks
      .map(
        (l) => `
        <a class="ext-link" href="${l.url}" target="_blank" rel="noopener">
          <span>${l.label}</span>
          ${ICON_ARROW_UP_RIGHT}
        </a>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     3. Inquiry & One-Click Contact Actions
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
    document.getElementById("contact")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    setTimeout(() => document.getElementById("inqName")?.focus(), 450);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-inquiry]");
    if (btn) jumpToInquiry(btn.dataset.inquiry);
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
    showToast("简报已生成，请完成最后一步发送");
  });

  document.getElementById("copyBriefBtn")?.addEventListener("click", async () => {
    await copyText(latestBrief, "商务询盘简报");
    showToast("简报已复制，去微信粘贴发送给 mododo163 就完成了");
  });

  document.getElementById("copyWechatBriefBtn")?.addEventListener("click", () => {
    copyText(wechatId, "微信号");
  });

  mailtoBriefBtn?.addEventListener("click", () => {
    showToast("已打开邮件客户端，在邮件里点「发送」才算提交成功");
  });

  document.getElementById("resetInquiryBtn")?.addEventListener("click", () => {
    mainInquiryForm.reset();
    mainInquiryForm.hidden = false;
    inquiryResult.hidden = true;
  });

  /* ------------------------------------------------------------------------
     4. Cinema Video Modal & WeChat Modal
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
      ctx.fillStyle = "#080706";
      ctx.fillRect(0, 0, c.width, c.height);

      // Warm cinema projector beam
      const grad = ctx.createRadialGradient(
        c.width * (0.5 + Math.sin(t * 0.45) * 0.14),
        c.height * (0.5 + Math.cos(t * 0.35) * 0.08),
        16,
        c.width * 0.5,
        c.height * 0.5,
        440
      );
      grad.addColorStop(0, "rgba(224, 90, 58, 0.32)");
      grad.addColorStop(0.5, "rgba(216, 163, 93, 0.14)");
      grad.addColorStop(1, "rgba(8, 7, 6, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, c.width, c.height);

      // Anamorphic letterbox
      ctx.fillStyle = "#040403";
      ctx.fillRect(0, 0, c.width, 52);
      ctx.fillRect(0, c.height - 52, c.width, 52);

      // Timecode & title
      ctx.fillStyle = "rgba(216, 163, 93, 0.85)";
      ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.fillText(`XINGGUANG SCREENING ROOM  /  ${film.year}`, 36, 32);

      const sec = Math.floor(t % 60).toString().padStart(2, "0");
      const frame = Math.floor((t * 24) % 24).toString().padStart(2, "0");
      ctx.fillText(`TC 00:00:${sec}:${frame}  ·  24FPS`, c.width - 210, 32);

      ctx.textAlign = "center";
      ctx.fillStyle = "#f4efe6";
      ctx.font = "700 30px 'Noto Serif SC', Georgia, serif";
      ctx.fillText(film.title, c.width / 2, c.height / 2 - 10);

      ctx.fillStyle = "#bdb4a5";
      ctx.font = "400 14px 'Noto Sans SC', sans-serif";
      ctx.fillText("演示预览模式 · 在 data.js 中填入真实 MP4 或 B站嵌入链接即可播放正片", c.width / 2, c.height / 2 + 28);
      ctx.textAlign = "left";

      const pct = (t % 15) / 15;
      ctx.fillStyle = "rgba(244, 236, 224, 0.15)";
      ctx.fillRect(36, c.height - 26, c.width - 72, 3);
      ctx.fillStyle = "#e05a3a";
      ctx.fillRect(36, c.height - 26, (c.width - 72) * pct, 3);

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

  const wechatModal = document.getElementById("wechatModal");
  let currentWechatGameName = "";

  function openWechatModal(game) {
    currentWechatGameName = game.links.wechatName || game.title;
    document.getElementById("wechatModalTitle").textContent = currentWechatGameName;
    const qrBox = document.getElementById("wechatQrBox");
    if (qrBox) {
      if (game.links.qrImage) {
        qrBox.innerHTML = `<img src="${game.links.qrImage}" alt="小程序码" class="qr-real" />`;
      } else {
        qrBox.innerHTML = `<span>小程序码占位位<br /><small>请在微信搜索小游戏名称体验</small></span>`;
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
    if (id === "videoModal") stopDemoReel();
  }

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll(".modal-backdrop").forEach((bg) => {
    bg.addEventListener("click", (e) => {
      if (e.target === bg) closeModal(bg.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal("videoModal");
      closeModal("wechatModal");
    }
  });

  /* ------------------------------------------------------------------------
     5. Navigation Highlight & Scroll Progress
     ------------------------------------------------------------------------ */
  const topProgressBar = document.getElementById("topProgressBar");
  const navbar = document.getElementById("navbar");
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const sections = Array.from(document.querySelectorAll("main > section"));

  const state = {
    scrollRaw: 0,
    scrollSmooth: 0,
    mouseX: 0,
    mouseY: 0,
    mouseSmoothX: 0,
    mouseSmoothY: 0,
    time: 0,
  };

  function onScroll() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    state.scrollRaw = ratio * 5.0;
    if (topProgressBar) topProgressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    navbar?.classList.toggle("scrolled", window.scrollY > 36);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle("active", a.dataset.section === id));
        }
      });
    },
    { threshold: 0.3 }
  );
  sections.forEach((s) => navObserver.observe(s));

  window.addEventListener("pointermove", (e) => {
    state.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    state.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  /* ------------------------------------------------------------------------
     6. Authored Motion Signature: Subtle Warm Starlight WebGL Field
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("stageCanvas");
  const gl = !prefersReducedMotion
    ? canvas.getContext("webgl", { antialias: true, alpha: true, powerPreference: "high-performance" })
    : null;

  const PARTICLE_COUNT = 10000;
  let webglReady = false;
  let uniforms = {};

  function buildStarlightGeometry(count) {
    const pos0 = new Float32Array(count * 3);
    const pos1 = new Float32Array(count * 3);
    const pos2 = new Float32Array(count * 3);
    const seed = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const t = i / count;
      const r1 = Math.random();
      const r2 = Math.random();
      const r3 = Math.random();
      seed[i3] = r1;
      seed[i3 + 1] = r2;
      seed[i3 + 2] = 0.4 + Math.pow(r3, 2.4) * 1.25;

      // 0: Orbital Starlight Sphere (Hero)
      const y = 1 - t * 2;
      const radY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const rad = 2.1 + (r1 - 0.5) * 0.55;
      pos0[i3] = Math.cos(theta) * radY * rad + 1.4;
      pos0[i3 + 1] = y * rad;
      pos0[i3 + 2] = Math.sin(theta) * radY * rad;

      // 1: Drifting Cinema Projector Dust Ribbon (Mid-page)
      const ribbonAngle = t * Math.PI * 4.0;
      const spread = (r1 - 0.5) * 3.8;
      pos1[i3] = (t - 0.5) * 9.5;
      pos1[i3 + 1] = Math.sin(ribbonAngle) * 1.4 + (r2 - 0.5) * 1.8;
      pos1[i3 + 2] = Math.cos(ribbonAngle) * 1.6 + spread * 0.5;

      // 2: Quiet Horizon Halo (Bottom)
      const hAng = t * Math.PI * 2 * 5.0 + r1 * 0.3;
      const majorR = 2.8;
      const minorR = 0.45 + r2 * 0.6;
      const vAng = r3 * Math.PI * 2;
      pos2[i3] = (majorR + minorR * Math.cos(vAng)) * Math.cos(hAng);
      pos2[i3 + 1] = (majorR + minorR * Math.cos(vAng)) * Math.sin(hAng) * 0.65;
      pos2[i3 + 2] = minorR * Math.sin(vAng) * 1.2;
    }

    return { pos0, pos1, pos2, seed };
  }

  if (gl) {
    const vsSrc = `
      precision highp float;
      attribute vec3 aPos0, aPos1, aPos2, aSeed;
      uniform float uTime, uScroll;
      uniform vec2 uMouse, uResolution;
      varying vec3 vColor;
      varying float vAlpha;

      mat2 rot(float a) {
        float s = sin(a), c = cos(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        float p = clamp(uScroll / 5.0, 0.0, 1.0);
        vec3 basePos = p < 0.5
          ? mix(aPos0, aPos1, smoothstep(0.0, 0.5, p))
          : mix(aPos1, aPos2, smoothstep(0.5, 1.0, p));

        float phase = uTime * 0.45 + aSeed.x * 6.2831;
        basePos += vec3(
          sin(basePos.y * 0.9 + phase) * 0.14,
          cos(basePos.x * 0.85 + phase * 0.8) * 0.14,
          sin(basePos.z * 0.8 + phase) * 0.12
        );

        basePos.xz *= rot(uTime * 0.06 + uScroll * 0.28 + uMouse.x * 0.18);
        basePos.yz *= rot(uMouse.y * 0.12);

        float z = basePos.z - 6.8;
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        vec2 proj = vec2(basePos.x * 1.6 / aspect, basePos.y * 1.6) / max(-z, 0.4);
        gl_Position = vec4(proj, clamp((-z - 0.2) / 24.0, 0.0, 1.0) * 2.0 - 1.0, 1.0);

        float depthScale = clamp(6.4 / max(-z, 1.0), 0.3, 2.2);
        gl_PointSize = aSeed.z * depthScale * 2.4 * (uResolution.y / 900.0);

        // Warm starlight palette: ivory, tungsten gold, crimson-amber
        vec3 ivory = vec3(0.96, 0.93, 0.88);
        vec3 gold = vec3(0.85, 0.64, 0.36);
        vec3 ember = vec3(0.88, 0.35, 0.23);
        vec3 col = mix(gold, ivory, aSeed.x);
        col = mix(col, ember, smoothstep(0.55, 0.95, aSeed.y) * 0.8);

        vColor = col;
        vAlpha = smoothstep(14.0, 2.5, -z) * (0.14 + 0.24 * aSeed.y);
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
        float glow = exp(-r2 * 4.2);
        gl_FragColor = vec4(vColor * glow, glow * vAlpha);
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
        const geo = buildStarlightGeometry(PARTICLE_COUNT);
        ["aPos0", "aPos1", "aPos2", "aSeed"].forEach((name, idx) => {
          const data = [geo.pos0, geo.pos1, geo.pos2, geo.seed][idx];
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
          uMouse: gl.getUniformLocation(prog, "uMouse"),
          uResolution: gl.getUniformLocation(prog, "uResolution"),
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

  if (webglReady) {
    let last = performance.now();
    const lerp = (a, b, t) => a + (b - a) * t;

    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      state.time += dt;
      state.scrollSmooth = lerp(state.scrollSmooth, state.scrollRaw, 0.06);
      state.mouseSmoothX = lerp(state.mouseSmoothX, state.mouseX, 0.06);
      state.mouseSmoothY = lerp(state.mouseSmoothY, state.mouseY, 0.06);

      gl.clearColor(0.043, 0.039, 0.035, 0.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uniforms.uTime, state.time);
      gl.uniform1f(uniforms.uScroll, state.scrollSmooth);
      gl.uniform2f(uniforms.uMouse, state.mouseSmoothX, state.mouseSmoothY);
      gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
      gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT);

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }
})();
