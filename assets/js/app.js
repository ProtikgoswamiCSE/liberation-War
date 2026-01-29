/* Liberation War Archive — simple front-end only prototype
   Lightweight UI (no modal/lightbox). */

(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const DATA = {
    documents: [
      {
        id: "doc-1971-03-26-declaration",
        title: "Declaration of Independence (compiled reference)",
        type: "Declaration",
        date: "1971-03-26",
        relevance: "high",
        source: "Public domain / compiled educational reference",
        description:
          "A reference entry summarizing key points commonly associated with the declaration and its historical context. Replace with verified archival text and citations.",
        tags: ["independence", "declaration", "march 1971"]
      },
      {
        id: "doc-1971-12-16-surrender",
        title: "Instrument of Surrender (reference)",
        type: "Treaty / Agreement",
        date: "1971-12-16",
        relevance: "high",
        source: "Public domain / reference entry",
        description:
          "Reference description for the instrument marking the formal surrender ending major hostilities. Replace with verified scan/transcription and source repository link.",
        tags: ["surrender", "victory day", "december 1971"]
      },
      {
        id: "doc-1971-04-cable",
        title: "Official correspondence: diplomatic cable (sample)",
        type: "Official Correspondence",
        date: "1971-04-12",
        relevance: "medium",
        source: "Placeholder sample for UI demonstration",
        description:
          "Sample entry representing diplomatic communications. In production, include full provenance, archive location, and access conditions.",
        tags: ["correspondence", "diplomacy"]
      },
      {
        id: "doc-1971-06-relief",
        title: "Relief and humanitarian brief (sample)",
        type: "Report",
        date: "1971-06-03",
        relevance: "context",
        source: "Placeholder sample for UI demonstration",
        description:
          "Sample entry representing humanitarian documentation related to displacement and relief operations during 1971.",
        tags: ["refugees", "relief", "humanitarian"]
      }
    ],
    interviews: [
      {
        id: "int-001",
        name: "Interviewee A (placeholder)",
        role: "Freedom fighter (testimony sample)",
        summary:
          "A structured placeholder testimony entry. Replace with real interview details, consent notes, and recording link.",
        format: "audio",
        date: "2011-03-26",
        topics: ["training", "frontline", "memory"],
        mediaUrl: "https://www.w3schools.com/html/horse.mp3"
      },
      {
        id: "int-002",
        name: "Interviewee B (placeholder)",
        role: "Civilian witness (testimony sample)",
        summary:
          "A placeholder entry demonstrating a video interview layout. Replace with your hosted video or embedded source.",
        format: "video",
        date: "2016-12-16",
        topics: ["displacement", "community", "aftermath"],
        mediaUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
      }
    ],
    photos: [
      {
        id: "ph-001",
        title: "Commemorative flag (illustrative placeholder)",
        category: "Symbols",
        date: "1971-01-01",
        location: "Bangladesh",
        credits: "Generated placeholder (replace with real photo + rights)",
        alt: "Bangladesh flag emblematic image",
        // data URI SVG for a self-contained gallery (no external images required)
        src:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='1200'%3E%3Cdefs%3E%3CradialGradient id='g' cx='35%25' cy='35%25' r='80%25'%3E%3Cstop offset='0%25' stop-color='%2313a36b' stop-opacity='0.35'/%3E%3Cstop offset='60%25' stop-color='%230b3d2e' stop-opacity='0.15'/%3E%3Cstop offset='100%25' stop-color='%23050811'/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='1600' height='1200' fill='url(%23g)'/%3E%3Crect x='180' y='220' width='1240' height='760' rx='40' fill='%230b3d2e'/%3E%3Ccircle cx='820' cy='600' r='220' fill='%23d72638'/%3E%3Ctext x='80' y='1120' fill='rgba(255,255,255,0.55)' font-size='44' font-family='Arial'%3EPlaceholder image — replace with archival photograph%3C/text%3E%3C/svg%3E"
      },
      {
        id: "ph-002",
        title: "Map-style vignette (illustrative placeholder)",
        category: "Locations",
        date: "1971-01-01",
        location: "Dhaka (reference)",
        credits: "Generated placeholder (replace with real photo + rights)",
        alt: "Abstract map-like image",
        src:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='1200'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' x2='1'%3E%3Cstop offset='0%25' stop-color='%23070b14'/%3E%3Cstop offset='100%25' stop-color='%230b1220'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='1200' fill='url(%23b)'/%3E%3Cpath d='M220 260 C420 160, 520 280, 720 220 C960 150, 1100 300, 1320 220 L1400 300 C1180 460, 1040 430, 820 540 C640 630, 460 690, 260 820 Z' fill='rgba(97,208,149,0.16)' stroke='rgba(97,208,149,0.35)' stroke-width='8'/%3E%3Ccircle cx='980' cy='560' r='26' fill='%23d72638'/%3E%3Ccircle cx='540' cy='690' r='18' fill='%23d72638'/%3E%3Ctext x='80' y='1120' fill='rgba(255,255,255,0.55)' font-size='44' font-family='Arial'%3EPlaceholder image — replace with archival photograph%3C/text%3E%3C/svg%3E"
      },
      {
        id: "ph-003",
        title: "Crowd silhouette (illustrative placeholder)",
        category: "Events",
        date: "1971-01-01",
        location: "Bangladesh",
        credits: "Generated placeholder (replace with real photo + rights)",
        alt: "Abstract crowd silhouette",
        src:
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='1200'%3E%3Cdefs%3E%3CradialGradient id='r' cx='50%25' cy='30%25' r='90%25'%3E%3Cstop offset='0%25' stop-color='%23d72638' stop-opacity='0.18'/%3E%3Cstop offset='55%25' stop-color='%230b1220'/%3E%3Cstop offset='100%25' stop-color='%23050811'/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='1600' height='1200' fill='url(%23r)'/%3E%3Cpath d='M0 930 C200 860, 320 920, 520 880 C760 830, 860 920, 1060 870 C1240 820, 1400 900, 1600 860 L1600 1200 L0 1200 Z' fill='rgba(255,255,255,0.08)'/%3E%3Cpath d='M80 980 C240 910, 360 990, 540 940 C760 880, 860 1010, 1040 950 C1240 890, 1380 980, 1560 930 L1600 1200 L0 1200 Z' fill='rgba(255,255,255,0.05)'/%3E%3Ctext x='80' y='1120' fill='rgba(255,255,255,0.55)' font-size='44' font-family='Arial'%3EPlaceholder image — replace with archival photograph%3C/text%3E%3C/svg%3E"
      }
    ]
  };

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
  }

  function withinRange(iso, from, to) {
    const t = new Date(iso).getTime();
    if (Number.isNaN(t)) return true;
    if (from) {
      const f = new Date(from).getTime();
      if (!Number.isNaN(f) && t < f) return false;
    }
    if (to) {
      const e = new Date(to).getTime();
      if (!Number.isNaN(e) && t > e) return false;
    }
    return true;
  }

  // --- Navigation (active link, mobile toggle) ---
  function initNav() {
    const toggle = $(".nav-toggle");
    const nav = $("#site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }

    const links = $$(".nav-link");
    const markActive = () => {
      // Get current page filename
      const currentPage = window.location.pathname.split('/').pop() || 'index.html';
      for (const a of links) {
        const href = a.getAttribute("href");
        // Check if the link matches the current page
        const isActive = href === currentPage || 
                        (currentPage === '' && href === 'index.html') ||
                        (currentPage === 'index.html' && (href === 'index.html' || href === './'));
        a.classList.toggle("is-active", isActive);
      }
    };
    markActive();
  }

  // --- Documents ---
  function initDocuments() {
    const search = $("#docSearch");
    const type = $("#docType");
    const rel = $("#docRelevance");
    const from = $("#docFrom");
    const to = $("#docTo");
    const reset = $("#docReset");
    const grid = $("#documentsGrid");
    if (!search || !type || !rel || !from || !to || !reset || !grid) return;

    const types = Array.from(new Set(DATA.documents.map((d) => d.type))).sort();
    for (const t of types) {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      type.appendChild(opt);
    }

    function render() {
      const q = search.value.trim().toLowerCase();
      const t = type.value;
      const r = rel.value;
      const f = from.value || "";
      const e = to.value || "";

      const filtered = DATA.documents.filter((d) => {
        if (t !== "all" && d.type !== t) return false;
        if (r !== "all" && d.relevance !== r) return false;
        if (!withinRange(d.date, f, e)) return false;
        if (!q) return true;
        const hay = [d.title, d.description, d.source, d.type, d.date, ...(d.tags ?? [])]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="tile"><div class="tile-title">No results</div><p>Try adjusting your filters or search terms.</p></div>`;
        return;
      }

      grid.innerHTML = filtered
        .map((d) => {
          return `
            <article class="tile" aria-label="Document">
              <div class="tile-title">${escapeHtml(d.title)}</div>
              <div class="tile-meta">
                <span class="badge">${escapeHtml(d.type)}</span>
                <span class="badge ${escapeHtml(d.relevance)}">${escapeHtml(d.relevance)}</span>
                <span>${escapeHtml(formatDate(d.date))}</span>
              </div>
              <details>
                <summary>View details</summary>
                <p>${escapeHtml(d.description)}</p>
                <p class="muted small"><strong>Source:</strong> ${escapeHtml(d.source)}</p>
                <p class="muted small"><strong>ID:</strong> <span style="font-family:var(--mono)">${escapeHtml(d.id)}</span></p>
              </details>
            </article>
          `;
        })
        .join("");
    }

    const onChange = () => render();
    search.addEventListener("input", onChange);
    type.addEventListener("change", onChange);
    rel.addEventListener("change", onChange);
    from.addEventListener("change", onChange);
    to.addEventListener("change", onChange);
    reset.addEventListener("click", () => {
      search.value = "";
      type.value = "all";
      rel.value = "all";
      from.value = "";
      to.value = "";
      render();
    });

    render();
  }

  // --- Interviews ---
  function initInterviews() {
    const search = $("#interviewSearch");
    const format = $("#interviewFormat");
    const reset = $("#interviewReset");
    const grid = $("#interviewsGrid");
    if (!search || !format || !reset || !grid) return;

    function render() {
      const q = search.value.trim().toLowerCase();
      const f = format.value;

      const filtered = DATA.interviews.filter((i) => {
        if (f !== "all" && i.format !== f) return false;
        if (!q) return true;
        const hay = [i.name, i.role, i.summary, i.date, ...(i.topics ?? [])].join(" ").toLowerCase();
        return hay.includes(q);
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="tile"><div class="tile-title">No results</div><p>Try adjusting your filters or search terms.</p></div>`;
        return;
      }

      grid.innerHTML = filtered
        .map((i) => {
          const media =
            i.format === "audio"
              ? `<audio controls preload="none" src="${escapeHtml(i.mediaUrl)}"></audio>`
              : `<video controls preload="none" src="${escapeHtml(i.mediaUrl)}" style="width:100%"></video>`;

          const topics = (i.topics ?? []).map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join(" ");
          return `
            <article class="tile" aria-label="Interview">
              <div class="tile-title">${escapeHtml(i.name)}</div>
              <div class="tile-meta">
                <span class="badge">${escapeHtml(i.format.toUpperCase())}</span>
                <span>${escapeHtml(formatDate(i.date))}</span>
                <span class="badge">${escapeHtml(i.role)}</span>
              </div>
              <details>
                <summary>View details</summary>
                <p>${escapeHtml(i.summary)}</p>
                <div class="tile-meta">${topics}</div>
                ${media}
                <p class="muted small"><strong>ID:</strong> <span style="font-family:var(--mono)">${escapeHtml(i.id)}</span></p>
              </details>
            </article>
          `;
        })
        .join("");
    }

    search.addEventListener("input", render);
    format.addEventListener("change", render);
    reset.addEventListener("click", () => {
      search.value = "";
      format.value = "all";
      render();
    });

    render();
  }

  function initPhotos() {
    const category = $("#photoCategory");
    const search = $("#photoSearch");
    const reset = $("#photoReset");
    const grid = $("#photosGrid");
    if (!category || !search || !reset || !grid) return;

    const categories = Array.from(new Set(DATA.photos.map((p) => p.category))).sort();
    for (const c of categories) {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      category.appendChild(opt);
    }

    function render() {
      const cat = category.value;
      const q = search.value.trim().toLowerCase();
      const filtered = DATA.photos.filter((p) => {
        if (cat !== "all" && p.category !== cat) return false;
        if (!q) return true;
        const hay = [p.title, p.category, p.location, p.credits].join(" ").toLowerCase();
        return hay.includes(q);
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="tile"><div class="tile-title">No results</div><p>Try a different category or search term.</p></div>`;
        return;
      }

      grid.innerHTML = filtered
        .map((p) => {
          return `
            <figure class="photo">
              <a href="${escapeHtml(p.src)}" download>
                <img class="photo-img" src="${escapeHtml(p.src)}" alt="${escapeHtml(p.alt || p.title)}" loading="lazy" />
              </a>
              <figcaption class="photo-cap">
                ${escapeHtml(p.title)} — <span class="muted">${escapeHtml(p.category)}</span>
              </figcaption>
            </figure>
          `;
        })
        .join("");
    }

    category.addEventListener("change", render);
    search.addEventListener("input", render);
    reset.addEventListener("click", () => {
      category.value = "all";
      search.value = "";
      render();
    });

    render();
  }

  // --- Contact form (client-side validation + localStorage) ---
  const SUBMISSIONS_KEY = "lwa_submissions_v1";

  function loadSubmissions() {
    try {
      const raw = localStorage.getItem(SUBMISSIONS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch {
      return [];
    }
  }

  function saveSubmissions(list) {
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(list));
  }

  function renderSubmissions() {
    const box = $("#submissionsList");
    if (!box) return;
    const subs = loadSubmissions().slice(-5).reverse();
    if (!subs.length) {
      box.innerHTML = `<div class="muted small">No local submissions yet.</div>`;
      return;
    }
    box.innerHTML = subs
      .map(
        (s) => `
        <div class="submission">
          <div><strong>${escapeHtml(s.subject)}</strong></div>
          <div class="meta">${escapeHtml(s.name)} • ${escapeHtml(s.email)} • ${escapeHtml(formatDate(s.createdAt))}</div>
          ${s.fileName ? `<div class="meta">Attachment: ${escapeHtml(s.fileName)}</div>` : ""}
        </div>
      `
      )
      .join("");
  }

  function setFieldInvalid(fieldEl, hintId, message) {
    fieldEl.classList.add("is-invalid");
    const hint = $("#" + hintId);
    if (hint) hint.textContent = message;
  }

  function setFieldValid(fieldEl, hintId, fallback = " ") {
    fieldEl.classList.remove("is-invalid");
    const hint = $("#" + hintId);
    if (hint) hint.textContent = fallback;
  }

  function initContact() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    if (!form || !status) return;

    const name = $("#name");
    const email = $("#email");
    const subject = $("#subject");
    const message = $("#message");
    const attachment = $("#attachment");

    if (!name || !email || !subject || !message || !attachment) return;

    function validate() {
      let ok = true;
      const n = name.value.trim();
      const e = email.value.trim();
      const s = subject.value.trim();
      const m = message.value.trim();

      if (!n) {
        setFieldInvalid(name.closest(".field"), "nameHint", "Name is required.");
        ok = false;
      } else setFieldValid(name.closest(".field"), "nameHint", "Required");

      if (!e) {
        setFieldInvalid(email.closest(".field"), "emailHint", "Email is required.");
        ok = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
        setFieldInvalid(email.closest(".field"), "emailHint", "Enter a valid email address.");
        ok = false;
      } else setFieldValid(email.closest(".field"), "emailHint", "Required");

      if (!s) {
        setFieldInvalid(subject.closest(".field"), "subjectHint", "Subject is required.");
        ok = false;
      } else setFieldValid(subject.closest(".field"), "subjectHint", "Required");

      if (!m) {
        setFieldInvalid(message.closest(".field"), "messageHint", "Message is required.");
        ok = false;
      } else setFieldValid(message.closest(".field"), "messageHint", "Required");

      return ok;
    }

    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      status.textContent = "";
      if (!validate()) {
        status.textContent = "Please fix the highlighted fields and try again.";
        return;
      }

      const file = attachment.files?.[0] || null;
      const submission = {
        name: name.value.trim(),
        email: email.value.trim(),
        subject: subject.value.trim(),
        message: message.value.trim(),
        fileName: file ? file.name : "",
        createdAt: new Date().toISOString()
      };

      const current = loadSubmissions();
      current.push(submission);
      saveSubmissions(current);
      renderSubmissions();

      form.reset();
      status.textContent =
        "Saved locally. For real submissions, connect this form to a secure backend (HTTPS) and store files server-side.";
    });

    form.addEventListener("reset", () => {
      for (const f of $$(".field", form)) f.classList.remove("is-invalid");
      $("#nameHint").textContent = "Required";
      $("#emailHint").textContent = "Required";
      $("#subjectHint").textContent = "Required";
      $("#messageHint").textContent = "Required";
      status.textContent = "";
    });

    renderSubmissions();
  }


  function initFooterYear() {
    const y = $("#year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function init() {
    initNav();
    initDocuments();
    initInterviews();
    initPhotos();
    initContact();
    initFooterYear();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();


