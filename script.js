/* ==========================================================================
   PORTFOLIO MEDIA & DOCUMENT CONFIGURATION
   ==========================================================================
   1. IMAGES: Drop your files into assets/images/ using the base names below
      (.jpg, .jpeg, .png, or .webp all auto-detect with zero code edits).
   2. PDFs: Drop your PDFs into assets/docs/ using the filenames below and
      set `ready: true` on each item you've added.
   3. MILANOTE: Paste your live share URLs into `url` and set `ready: true`.
   4. RESUME: Drop `logan-kadell-resume.pdf` into assets/docs/ and flip
      `resumeReady: true` to reveal the Download Resume button.
   ========================================================================== */

const PORTFOLIO_CONFIG = {
  headshotBasePath: "assets/images/headshot",

  resumeReady: true,
  resumePdfPath: "assets/docs/logan-kadell-resume.pdf",

  summonedScreenshots: [
    { basePath: "assets/images/summoned-map-1", caption: "Summoned — World Region Overview (1/4)" },
    { basePath: "assets/images/summoned-map-2", caption: "Summoned — World Region Overview (2/4)" },
    { basePath: "assets/images/summoned-map-3", caption: "Summoned — World Region Overview (3/4)" },
    { basePath: "assets/images/summoned-map-4", caption: "Summoned — World Region Overview (4/4)" }
  ],

  silentOfferingMaps: [
    { basePath: "assets/images/silent-offering-2d-map", caption: "Silent Offering — 2D Top-Down Map Layout (Adobe Illustrator)" },
    { basePath: "assets/images/silent-offering-3d-final", caption: "Silent Offering — Final 3D Lit Environment (Unreal Engine 5)" }
  ],

  documents: [
    {
      id: "laser-bounce-gdd",
      title: "Laser Bounce - Studio Game Design Document",
      project: "Laser Bounce",
      projectSlug: "laser-bounce",
      category: "gdd",
      format: "PDF",
      summary: "Studio GDD for Rebel Lions' UEFN first-person puzzle project (authored by John Throne; systems engineered in Verse by Logan Kadell). Defines the S.H.E.L.L. and Calypso relay-station premise, 3-hub Introduction/Application/Mastery flow, colorblind-accessible waveform beams, and production milestones.",
      url: "assets/docs/laser-bounce-gdd.pdf",
      ready: true
    },
    {
      id: "laser-bounce-ldd",
      title: "Laser Bounce - Level Design Document (Levels 1-10)",
      project: "Laser Bounce",
      projectSlug: "laser-bounce",
      category: "ldd",
      format: "PDF",
      summary: "10-level grid specification for Rebel Lions' UEFN build (level layouts by Kael; Verse mechanics and room wiring by Logan Kadell). Maps simulator-verified single-solution puzzles scaling from 90-degree and rail mirrors through 45-degree diagonals, RGB splitters, color filters, and 3-floor vertical risers.",
      url: "assets/docs/laser-bounce-ldd.pdf",
      ready: true
    },
    {
      id: "summoned-gdd",
      title: "Summoned - Core Game Design Document (MVP)",
      project: "Summoned",
      projectSlug: "summoned",
      category: "gdd",
      format: "PDF",
      summary: "Original 8-week MVP GDD outlining Summoned's core Unreal Engine 5 systems: 4 distinct biomes, exponential XP and 5-stat leveling, engram/blueprint crafting, 10-tier anvil weapon upgrades, stamina-driven 3-hit combos and lock-on Niagara magic, 80-slot inventory, snap-grid safe-zone building, and an 8-teleporter instanced boss arena.",
      url: "assets/docs/summoned-gdd.pdf",
      ready: true
    },
    {
      id: "summoned-expanded-gdd",
      title: "Summoned - Expanded Narrative & UX GDD",
      project: "Summoned",
      projectSlug: "summoned",
      category: "gdd",
      format: "PDF",
      summary: "Expanded narrative and UX revision layering a complete dark-fantasy story framework onto the core survival RPG systems. Details Echo, Gideon, Feng Mao, and the Former Ruler's tyrant twist with per-element UX goals, environmental storytelling, and exploration-driven branching endings without a morality meter.",
      url: "assets/docs/summoned-expanded-narrative-gdd.pdf",
      ready: true
    },
    {
      id: "summoned-echo-board",
      title: "Echo (Protagonist) - Milanote Board",
      project: "Summoned",
      projectSlug: "summoned",
      category: "boards",
      format: "Milanote",
      summary: "Character design board for Summoned's Reluctant Hero protagonist, mapping her shift from memoryless scavenger to realm-deciding warrior. Ties traits directly to gameplay: hub survival crafting, the 4th-fragment weapon lock (staff, bow, or sword), drop-on-death resource risk, and exploration-gated story branches.",
      url: "",
      ready: false
    },
    {
      id: "summoned-gideon-board",
      title: "Gideon (Antagonist) - Milanote Board",
      project: "Summoned",
      projectSlug: "summoned",
      category: "boards",
      format: "Milanote",
      summary: "Antagonist board for the Former Lead Disciple and Tragic Villain who purged the mortals to stop the Ruler's eternal slave army. Maps his ornate battle-worn silhouette and mechanical tie-ins: environmental hazard taunts, hubris-driven boss attack openings, and hidden guilt enabling the alternate alliance ending.",
      url: "https://app.milanote.com/1XaCeu1oeg1ye4/gideon?p=rVeRhLOBUpC",
      ready: true
    },
    {
      id: "summoned-feng-mao-board",
      title: "Feng Mao (NPC Mentor) - Milanote Board",
      project: "Summoned",
      projectSlug: "summoned",
      category: "boards",
      format: "Milanote",
      summary: "Supporting NPC board for the Former Ruler's conflicted Chief Shaman and hidden Hub guardian. Breaks down his dimensional-glaive stealth and invisibility tutorials, contextual monument and boss-door mechanic warnings, pacifist non-combatant rule, and deliberate silence during the player's final moral choice.",
      url: "https://app.milanote.com/1XaCDZ1oeg1yee/feng-mao?p=VQz8vwgh4AS",
      ready: true
    },
    {
      id: "summoned-echo-beats",
      title: "Echo - Narrative Beat Sheet",
      project: "Summoned",
      projectSlug: "summoned",
      category: "narrative",
      format: "PDF",
      summary: "15-beat character-driven treatment adapting a hub-and-spoke survival RPG structure around protagonist Echo. Maps the 8-disciple soul-fragment loop, the midpoint weapon-class lock and tyrant twist, and a choice-driven finale between the slain Ruler and Gideon.",
      url: "assets/docs/echo-beat-sheet.pdf",
      ready: true
    },
    {
      id: "summoned-dialogue",
      title: "Echo & Feng Mao - Branching Dialogue Scene",
      project: "Summoned",
      projectSlug: "summoned",
      category: "narrative",
      format: "PDF",
      summary: "Interactive Twine-formatted dialogue tree exploring the cosmic threat behind the Ruler's automated army and Gideon's purge. Branches from 3 investigative choices into 3 distinct mechanical outcomes: a defense amulet, permanent loss of Feng Mao as a hub vendor, or a new stealth teleport ability.",
      url: "assets/docs/echo-feng-mao-dialogue.pdf",
      ready: true
    },
    {
      id: "summoned-cutscene",
      title: "The First Threshold - Boss Intro Cutscene Script",
      project: "Summoned",
      projectSlug: "summoned",
      category: "narrative",
      format: "PDF",
      summary: "Formatted boss introduction script set in a ruined arena where Echo is dropped from a rift into her confrontation with The First Disciple. Establishes the visual contrast between scavenged survival gear and towering clockwork magic, seeds the Ruler's 'kindling' twist, and transitions directly into live boss HUD gameplay.",
      url: "assets/docs/summoned-cutscene-script.pdf",
      ready: true
    },
    {
      id: "summoned-action",
      title: "The Courtyard Ambush - Interactive Action Script",
      project: "Summoned",
      projectSlug: "summoned",
      category: "narrative",
      format: "PDF",
      summary: "Branching encounter script set in a ruined courtyard where Echo faces an automated halberd sentry guarding an inactive Waypoint. Maps 3 distinct approaches (Frontal Assault, Stealth Gargoyle Drop, Tactical Retreat) with success/failure states tied directly to stamina, armor durability, loot, and progression.",
      url: "assets/docs/summoned-action-scene-script.pdf",
      ready: true
    },
    {
      id: "silent-offering-gdd",
      title: "Silent Offering - Game Design Document",
      project: "Silent Offering",
      projectSlug: "silent-offering",
      category: "gdd",
      format: "PDF",
      summary: "Full GDD for a zero-combat third-person horror roguelite set across a safe Hub Camp and 3 cursed Necropolis zones. Details UE5 Lumen darkness-driven sanity drain, Oil Lamp economy, randomized 3-item Altar rituals, extraction portals, and Sevarog's 3-state pursuit AI with Time Loop resets.",
      url: "assets/docs/silent-offering-gdd.pdf",
      ready: true
    },
    {
      id: "courtyard-escape-ldd",
      title: "The Courtyard Escape - Level Design Document",
      project: "The Courtyard Escape",
      projectSlug: "courtyard-escape",
      category: "ldd",
      format: "PDF",
      summary: "Complete LDD for a zero-combat medieval dark-fantasy escape room. Covers 3-cell spatial framing, split ruined and graveyard zones, high-contrast moonlight vs. torchlight player guidance, Blueprint Timeline coffin/gate scripting, 8-week scope control, and 3 iterative 2D layout studies.",
      url: "assets/docs/courtyard-escape-design-doc.pdf",
      ready: true
    },
    {
      id: "isekai-abridged-gdd",
      title: "Original Isekai RPG — Abridged GDD",
      project: "Original Concept",
      projectSlug: "isekai-concept",
      category: "gdd",
      format: "PDF",
      summary: "Concise, employer-focused game design overview distilling the core gameplay loop, world premise, and progression pillars from an original fantasy RPG concept.",
      url: "assets/docs/original-isekai-abridged-gdd.pdf",
      ready: true
    }
  ]
};

/* ==========================================================================
   INITIALIZATION & INTERACTIVITY
   ========================================================================== */

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initHeadshot();
  initResumeLinks();
  renderGalleries();
  renderDocuments("all");
  initFilters();
  initProjectDocJumpers();
  initModals();
  initYear();
});

function initYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function probeImage(basePath) {
  return new Promise((resolve) => {
    if (!basePath) return resolve(null);
    let idx = 0;

    function tryNext() {
      if (idx >= IMAGE_EXTENSIONS.length) {
        resolve(null);
        return;
      }
      const candidate = basePath + IMAGE_EXTENSIONS[idx++];
      const img = new Image();
      img.onload = () => resolve(candidate);
      img.onerror = tryNext;
      img.src = candidate;
    }

    tryNext();
  });
}

async function initHeadshot() {
  const resolved = await probeImage(PORTFOLIO_CONFIG.headshotBasePath);
  if (!resolved) return;

  const frame = document.getElementById("heroAvatar");
  if (!frame) return;
  frame.innerHTML = "";
  const img = document.createElement("img");
  img.src = resolved;
  img.alt = "Portrait of Logan Kadell";
  frame.appendChild(img);
}

function initResumeLinks() {
  if (!PORTFOLIO_CONFIG.resumeReady || !PORTFOLIO_CONFIG.resumePdfPath) return;

  const resumeBtn = document.getElementById("resumeDownloadBtn");
  const quickBtn = document.getElementById("resumeQuickBtn");

  if (resumeBtn) {
    resumeBtn.href = PORTFOLIO_CONFIG.resumePdfPath;
    resumeBtn.hidden = false;
  }
  if (quickBtn) {
    quickBtn.href = PORTFOLIO_CONFIG.resumePdfPath;
    quickBtn.target = "_blank";
    quickBtn.rel = "noopener noreferrer";
    quickBtn.textContent = "Resume (PDF) \u2197";
  }
}

function renderGalleries() {
  populateGallery("summonedGalleryWrap", "summonedGallery", PORTFOLIO_CONFIG.summonedScreenshots);
  populateGallery("silentOfferingGalleryWrap", "silentOfferingGallery", PORTFOLIO_CONFIG.silentOfferingMaps);
}

async function populateGallery(wrapId, gridId, items) {
  const wrap = document.getElementById(wrapId);
  const grid = document.getElementById(gridId);
  if (!wrap || !grid || !items || items.length === 0) return;

  const resolvedItems = await Promise.all(
    items.map(async (item) => {
      const src = await probeImage(item.basePath);
      return src ? { url: src, caption: item.caption } : null;
    })
  );

  const validItems = resolvedItems.filter(Boolean);
  if (validItems.length === 0) return;

  grid.innerHTML = "";
  validItems.forEach((item) => {
    const fig = document.createElement("figure");
    fig.className = "gallery-thumb";
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", `Inspect image: ${item.caption}`);

    const img = document.createElement("img");
    img.src = item.url;
    img.alt = item.caption;
    img.loading = "lazy";

    const cap = document.createElement("figcaption");
    cap.textContent = item.caption;

    fig.appendChild(img);
    fig.appendChild(cap);

    const open = () => openLightbox(item.url, item.caption);
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    grid.appendChild(fig);
  });

  wrap.hidden = false;
}

function renderDocuments(filter) {
  const grid = document.getElementById("docsGrid");
  if (!grid) return;

  const docs = PORTFOLIO_CONFIG.documents.filter((doc) => {
    if (filter === "all") return true;
    return doc.category === filter || doc.projectSlug === filter;
  });

  grid.innerHTML = "";

  docs.forEach((doc) => {
    const card = document.createElement("article");
    card.className = "doc-card";

    const top = document.createElement("div");

    const tags = document.createElement("div");
    tags.className = "tag-row";

    const projTag = document.createElement("span");
    projTag.className = "tag tag-accent";
    projTag.textContent = doc.project;

    const fmtTag = document.createElement("span");
    fmtTag.className = "tag";
    fmtTag.textContent = doc.format;

    tags.appendChild(projTag);
    tags.appendChild(fmtTag);

    const title = document.createElement("h3");
    title.textContent = doc.title;

    const summary = document.createElement("p");
    summary.textContent = doc.summary;

    top.appendChild(tags);
    top.appendChild(title);
    top.appendChild(summary);

    const footer = document.createElement("div");
    footer.className = "doc-card-footer";

    const hasLiveLink = Boolean(doc.ready && doc.url && doc.url.trim().length > 0);
    const formatLabel = document.createElement("span");
    formatLabel.className = "doc-format";
    formatLabel.textContent = hasLiveLink ? `${doc.format} Ready` : `${doc.format} \u2022 Overview`;

    if (hasLiveLink) {
      const link = document.createElement("a");
      link.className = "doc-action";
      link.href = doc.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = doc.format === "Milanote" ? "Open Board \u2197" : "Open PDF \u2197";
      footer.appendChild(formatLabel);
      footer.appendChild(link);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "doc-action";
      btn.textContent = "Read Summary \u2192";
      btn.addEventListener("click", () => openDocModal(doc));
      footer.appendChild(formatLabel);
      footer.appendChild(btn);
    }

    card.appendChild(top);
    card.appendChild(footer);
    grid.appendChild(card);
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderDocuments(btn.dataset.filter || "all");
    });
  });
}

function initProjectDocJumpers() {
  document.querySelectorAll("[data-doc-filter]").forEach((el) => {
    el.addEventListener("click", () => {
      const slug = el.getAttribute("data-doc-filter");
      if (!slug) return;
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      renderDocuments(slug);
    });
  });
}

function initModals() {
  const docModal = document.getElementById("docModal");
  const docClose = document.getElementById("docModalClose");
  const lbModal = document.getElementById("lightboxModal");
  const lbClose = document.getElementById("lightboxClose");

  const closeAll = () => {
    if (docModal) docModal.hidden = true;
    if (lbModal) lbModal.hidden = true;
  };

  if (docClose) docClose.addEventListener("click", closeAll);
  if (lbClose) lbClose.addEventListener("click", closeAll);

  [docModal, lbModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeAll();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });
}

function openDocModal(doc) {
  const modal = document.getElementById("docModal");
  const tagsEl = document.getElementById("docModalTags");
  const titleEl = document.getElementById("docModalTitle");
  const summaryEl = document.getElementById("docModalSummary");
  const actionsEl = document.getElementById("docModalActions");
  if (!modal || !tagsEl || !titleEl || !summaryEl || !actionsEl) return;

  tagsEl.innerHTML = `<span class="tag tag-accent">${doc.project}</span><span class="tag">${doc.format}</span>`;
  titleEl.textContent = doc.title;
  summaryEl.textContent = doc.summary;
  actionsEl.innerHTML = `
    <a class="btn btn-primary btn-sm" href="mailto:logankadell615@gmail.com?subject=${encodeURIComponent("Requesting: " + doc.title)}">Request Document via Email</a>
  `;
  modal.hidden = false;
}

function openLightbox(src, caption) {
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  if (!modal || !img || !cap) return;

  img.src = src;
  img.alt = caption;
  cap.textContent = caption;
  modal.hidden = false;
}