/* ==========================================================================
   ROHIT MARIAN — EDITORIAL PORTFOLIO INTERACTIVITY
   Scrollspy · Interactive Previews · YouTube Facade Embeds · Counters
   ========================================================================== */

(function () {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG || { profile: {}, caseStudies: {}, songs: [] };
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* 1. Mobile menu */
  function initMenu() {
    const btn = $("#menuBtn");
    const nav = $("#navLinks");
    if (!btn || !nav) return;
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    $$("a", nav).forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* 2. Scrollspy Nav */
  function initScrollSpy() {
    const links = $$(".nav-links a");
    const sections = links
      .map((a) => $(a.getAttribute("href")))
      .filter(Boolean);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }

  /* 3. Scroll Reveal */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((e) => io.observe(e));
  }

  /* 4. Animated Counters */
  function initCounters() {
    const els = $$("[data-count]");
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          const duration = 900;
          const start = performance.now();
          function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          io.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    els.forEach((e) => io.observe(e));
  }

  /* 5. Project 01 Pipeline Walkthrough */
  function initPipeline() {
    const stage = $("#pipeStage");
    const tabs = $$(".pipe-tab");
    if (!stage || !tabs.length) return;

    const samples = [
      { title: "Sample A", tag: "Dry / Red Patch", label: "Dermatitis-like (UI mock)", score: 92 },
      { title: "Sample B", tag: "Ring Pattern", label: "Fungal-like (UI mock)", score: 88 },
      { title: "Sample C", tag: "Pigmentation", label: "Pigment spot (UI mock)", score: 84 },
    ];
    let step = 0;
    let sampleIdx = 0;

    function render() {
      const s = samples[sampleIdx];
      tabs.forEach((t, i) => t.classList.toggle("active", i === step));

      if (step === 0) {
        stage.innerHTML = `
          <div>
            <h4>1. Image Upload &amp; Validation</h4>
            <p>Pick a sample input card to walk through the app pipeline:</p>
            <div class="sample-grid">
              ${samples
                .map(
                  (item, idx) =>
                    `<button type="button" class="sample-btn ${idx === sampleIdx ? "selected" : ""}" data-s="${idx}"><strong>${item.title}</strong>${item.tag}</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="stage-foot">
            <span>Input: ${s.title}</span>
            <button type="button" class="pill-btn pill-dark" id="pNext">Next →</button>
          </div>`;
      } else if (step === 1) {
        stage.innerHTML = `
          <div>
            <h4>2. Preprocessing (Python)</h4>
            <p>Normalizes image dimensions, color channels, and clarity before inference.</p>
            <div class="bar-meter"><div class="bar-meta"><span>Resize &amp; Normalize</span><span>OK</span></div><div class="bar-bg"><div class="bar-fg" style="width:100%"></div></div></div>
            <div class="bar-meter"><div class="bar-meta"><span>Channel Scaling</span><span>0.0 – 1.0</span></div><div class="bar-bg"><div class="bar-fg" style="width:92%"></div></div></div>
          </div>
          <div class="stage-foot">
            <span>${s.title} ready for model</span>
            <button type="button" class="pill-btn pill-dark" id="pNext">Classify →</button>
          </div>`;
      } else if (step === 2) {
        stage.innerHTML = `
          <div>
            <h4>3. Classification Output (Conceptual UI)</h4>
            <p>Final-year project evaluation achieved <strong>92% reported accuracy</strong>. Bar below is an illustrative UI placeholder — not a medical diagnosis.</p>
            <div class="bar-meter" style="margin-top:0.65rem;"><div class="bar-meta"><span>${s.label}</span><span>${s.score}% (mock)</span></div><div class="bar-bg"><div class="bar-fg" style="width:${s.score}%"></div></div></div>
          </div>
          <div class="stage-foot">
            <span>Advises dermatologist visit</span>
            <button type="button" class="pill-btn pill-dark" id="pNext">Care Map →</button>
          </div>`;
      } else {
        stage.innerHTML = `
          <div>
            <h4>4. Nearby Dermatology Recommendation</h4>
            <p>Guides users smoothly from screening output to real specialist clinics nearby.</p>
            <div class="bar-meter" style="padding:0.5rem 0.65rem;background:var(--cream);border-radius:6px;border:1px solid var(--rule);font-size:0.8rem;">
              <strong>Sample Dermatology Clinic A</strong> — Chennai · <span class="status-ok">UI Mock</span>
            </div>
            <div class="bar-meter" style="padding:0.5rem 0.65rem;background:var(--cream);border-radius:6px;border:1px solid var(--rule);font-size:0.8rem;">
              <strong>Sample Skin Care Center B</strong> — Chennai · <span class="status-ok">UI Mock</span>
            </div>
          </div>
          <div class="stage-foot">
            <span>Walkthrough complete</span>
            <button type="button" class="pill-btn pill-outline" id="pReset">Restart</button>
          </div>`;
      }

      $$("[data-s]", stage).forEach((b) =>
        b.addEventListener("click", () => {
          sampleIdx = Number(b.dataset.s);
          render();
        })
      );
      $("#pNext", stage)?.addEventListener("click", () => {
        step = Math.min(3, step + 1);
        render();
      });
      $("#pReset", stage)?.addEventListener("click", () => {
        step = 0;
        render();
      });
    }

    tabs.forEach((t) =>
      t.addEventListener("click", () => {
        step = Number(t.dataset.step);
        render();
      })
    );
    render();
  }

  /* 6. Project 02 Before / After Toggle */
  function initBA() {
    const view = $("#baView");
    const btns = $$(".ba-btn");
    if (!view || !btns.length) return;

    function render(mode) {
      btns.forEach((b) => b.classList.toggle("active", b.dataset.ba === mode));
      if (mode === "before") {
        view.className = "ba-view legacy";
        view.innerHTML = `
          <div style="background:#3e4754;color:#fff;padding:0.35rem 0.55rem;font-size:0.75rem;">ADMIN :: Home | Manage | Logout</div>
          <p style="margin:0.55rem 0 0;font-size:0.8rem;">Dated table layout, rigid styling, older PHP maintenance friction.</p>
          <table class="mini-tbl">
            <thead><tr><th>ID</th><th>Module</th><th>Note</th></tr></thead>
            <tbody>
              <tr><td>101</td><td>Main Portal</td><td>Older PHP syntax</td></tr>
              <tr><td>102</td><td>Admin Panel</td><td>Manual reload CRUD</td></tr>
            </tbody>
          </table>`;
      } else {
        view.className = "ba-view";
        view.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;">
            <strong>Modernized PDO Admin Starter</strong>
            <span class="status-ok">Prepared Statements</span>
          </div>
          <table class="mini-tbl">
            <thead><tr><th>Module</th><th>Upgrade</th><th>State</th></tr></thead>
            <tbody>
              <tr><td>PHP Layer</td><td>PDO + Escaped Output</td><td><span class="status-ok">Safe</span></td></tr>
              <tr><td>Admin UI</td><td>Search + Responsive CRUD</td><td><span class="status-ok">Clean</span></td></tr>
              <tr><td>Config</td><td>Separated template</td><td><span class="status-ok">Git-Ready</span></td></tr>
            </tbody>
          </table>`;
      }
    }

    btns.forEach((b) => b.addEventListener("click", () => render(b.dataset.ba)));
    render("after");
  }

  /* 7. Real YouTube Releases (Click-to-load Facade + oEmbed Title Auto-Fetch) */
  function initMusic() {
    const stack = $("#tracksStack");
    if (!stack) return;

    stack.innerHTML = (cfg.songs || [])
      .map(
        (song) => `
      <article class="yt-card" data-vid="${esc(song.videoId)}">
        <div class="yt-frame" role="button" tabindex="0" aria-label="Play ${esc(song.fallbackTitle)}" data-play="${esc(song.videoId)}">
          <img src="https://i.ytimg.com/vi/${esc(song.videoId)}/hqdefault.jpg" alt="${esc(song.fallbackTitle)} thumbnail" loading="lazy" />
          <span class="yt-play" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg>
          </span>
        </div>
        <div class="yt-meta">
          <div>
            <small>Track ${esc(song.index)} · ${esc(song.label)}</small>
            <h3 class="yt-title">${esc(song.fallbackTitle)}</h3>
          </div>
          <a class="pill-btn pill-outline" href="${esc(song.url)}" target="_blank" rel="noopener">YouTube ↗</a>
        </div>
      </article>`
      )
      .join("");

    // Click or Enter to load privacy-enhanced YouTube iframe
    $$("[data-play]", stack).forEach((frame) => {
      const load = () => {
        const vid = frame.dataset.play;
        frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?autoplay=1&rel=0" title="YouTube music player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        frame.removeAttribute("role");
        frame.removeAttribute("tabindex");
      };
      frame.addEventListener("click", load, { once: true });
      frame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          load();
        }
      });
    });

    // Try auto-fetching exact YouTube video title when online (graceful fallback if offline)
    (cfg.songs || []).forEach((song) => {
      fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent("https://www.youtube.com/watch?v=" + song.videoId)}&format=json`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && data.title) {
            const titleEl = stack.querySelector(`[data-vid="${song.videoId}"] .yt-title`);
            if (titleEl) titleEl.textContent = data.title;
          }
        })
        .catch(() => {});
    });
  }

  /* 8. Case Study Modal */
  function initModal() {
    const dialog = $("#caseModal");
    const closeBtn = $("#closeModal");
    if (!dialog) return;

    $$("[data-case]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const d = cfg.caseStudies[btn.dataset.case];
        if (!d) return;
        $("#modalTag").textContent = d.tag;
        $("#modalTitle").textContent = d.title;
        $("#modalBody").innerHTML = `
          <div><h4>Overview</h4><p>${esc(d.summary)}</p></div>
          <div><h4>Problem</h4><p>${esc(d.problem)}</p></div>
          <div><h4>Key Work</h4><ul>${d.approach.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
          <div><h4>Result</h4><p><strong>${esc(d.metric)}</strong></p></div>
          <div class="modal-note">${esc(d.disclaimer)}</div>
          ${d.repoUrl ? `<div><a class="pill-btn pill-dark" href="${esc(d.repoUrl)}" target="_blank" rel="noopener">Open GitHub Repo ↗</a></div>` : ""}
        `;
        dialog.showModal();
      })
    );

    closeBtn?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  /* 9. Contact */
  function initContact() {
    $("#copyEmailBtn")?.addEventListener("click", async () => {
      const email = cfg.profile.email || "rohitmariyan951@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        toast(`Copied: ${email}`);
      } catch {
        toast(email);
      }
    });

    $("#contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#cName").value.trim();
      const role = $("#cRole").value.trim();
      const msg = $("#cMsg").value.trim();
      const subject = role ? `Portfolio Inquiry: ${role} — ${name}` : `Portfolio Inquiry — ${name}`;
      const body = `${msg}\n\n— ${name}${role ? ` (${role})` : ""}`;
      window.location.href = `mailto:${encodeURIComponent(cfg.profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      toast("Opening email app...");
    });
  }

  initMenu();
  initScrollSpy();
  initReveal();
  initCounters();
  initPipeline();
  initBA();
  initMusic();
  initModal();
  initContact();
})();
