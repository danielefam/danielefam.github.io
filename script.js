const siteContent = {
  translations: {
    en: {
      title: "Daniele Fam\u00e0",
      nav: {
        about: "About",
        focus: "Skills",
        experience: "Research",
        highlights: "Projects",
        contact: "Contact"
      },
      hero: {
        eyebrow: "AI systems · SWE · Research",
        title: "AI systems, from training loop to physical device",
        text:
          "I'm Daniele Fam\u00e0, an engineer working where machine learning meets software and hardware. I build efficient models, distributed systems, and research prototypes designed to scale.",
        primaryCta: "See my work",
        cvCta: "CV",
        secondaryCta: "Get in touch",
        proof1: "INT8 MNIST accuracy",
        proof2: "with honors",
        proof3: "smaller VSLNet",
        cardLabel: "Engineering profile",
        stat1Label: "Focus",
        stat1Value: "Efficient AI systems",
        stat2Label: "Currently",
        stat2Value: "T\u00e9l\u00e9com Paris",
        stat3Label: "Status",
        stat3Value: "Open to opportunities",
        cardNote: "Research depth, implementation discipline, and a bias toward measurable results"
      },
      about: {
        tag: "Profile",
        kicker: "// the person behind the systems",
        // Wrapped words in [[...]] get the highlighter treatment.
        title: "Complex systems fascinate me, but the real magic begins when you [[measure]] them",
        lead:
          "I'm an engineer from Catania, now at Télécom Paris, focused on applied AI and software engineering—studying the theory and research to bring it into reality.",
        languagesLabel: "Languages",
        principles: [
          {
            title: "Research into reality",
            text: "I love studying the underlying maths and reading research papers, but the real payoff is bridging that theory into practical, functioning software."
          },
          {
            title: "Applied AI with SWE rigor",
            text: "A model in a notebook is only half the work. I care about the software engineering around it: clean architecture, testing, reproducibility, and robust pipelines."
          },
          {
            title: "Concrete and measurable",
            text: "My work crosses multimodal learning, embedded inference, energy measurement, numerical methods, and distributed architectures. The common thread is making complex ideas concrete and measurable."
          }
        ],
        facts: [
          { label: "Based in", value: "Paris, FR" },
          { label: "Studying", value: "MSc Engineering @ T\u00e9l\u00e9com Paris" },
          { label: "Into", value: "Applied AI · Software Engineering · Distributed systems" },
          { label: "Status", value: '<span class="profile-status"><span aria-hidden="true"></span>Open to opportunities</span>' }
        ],
        languages: [
          { name: "Italian", level: "Native", score: 5 },
          { name: "English", level: "Professional", score: 4 },
          { name: "French", level: "Elementary", score: 2 }
        ]
      },
      focus: {
        tag: "Toolbox",
        title: "What I reach for"
      },
      highlights: {
        tag: "Projects",
        title: "Six systems, six different constraints",
        intro:
          "The projects span molecular graph learning, embedded machine learning, distributed workers, and egocentric video. Each project has a result you can inspect."
      },
      motionWords: [
        "Watts, not guesses",
        "Neural nets on a calculator",
        "Putting neural nets on a diet",
        "60% fewer joules",
        "Crash-proof by design",
        "64 KB is plenty",
        "Educated under Etna"
      ],
      timeline: {
        tag: "Education",
        title: "Academic path across Italy and France"
      },
      contact: {
        tag: "Contact",
        title: "Looking for the next hard system to build",
        text:
          "I'm currently open to AI Engineer, Software Engineer, and research-oriented opportunities. If you're building intelligent products or ambitious ML systems, I'd love to hear from you.",
        emailLabel: "Email",
        linkedinLabel: "LinkedIn",
        linkedinValue: "linkedin.com/in/daniele-fama",
        cvLabel: "CV",
        cvValue: "View PDF resume",
        githubValue: "github.com/danielefam"
      },
      focusCards: [
        {
          title: "Code",
          items: ["Python", "C / C++", "Java", "JavaScript", "Matlab", "PHP"]
        },
        {
          title: "ML & data",
          items: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "NumPy", "Pandas", "Matplotlib"]
        },
        {
          title: "Systems",
          items: ["Spark", "Hadoop", "Akka", "Laravel"]
        },
        {
          title: "Edge & tools",
          items: ["NVIDIA Jetson", "Raspberry Pi", "Linux", "INA226 sensor"]
        }
      ],
      timelineSteps: [
        {
          step: "2025-2027",
          title: "T\u00e9l\u00e9com Paris",
          text: "Master of Science in Engineering with coursework in applied algebra, distributed software systems, and data science."
        },
        {
          step: "2024-2025",
          title: "Politecnico di Torino",
          text: "Master's Degree in Data Science and Engineering, with top results in machine learning, distributed architectures for big data processing, and deep learning."
        },
        {
          step: "2021-2024",
          title: "Universit\u00e0 degli Studi di Catania",
          text: "Bachelor's Degree in Computer Engineering, 110/110 with honors, with a thesis on Tow-Thomas Butterworth filter design for audio-band applications."
        }
      ]
    }
  }
};

window.siteContent = siteContent;

const translations = siteContent.translations;
const portfolioCatalog = window.portfolioCatalog;

const focusGrid = document.getElementById("focus-grid");
const highlightGrid = document.getElementById("highlight-grid");
const timeline = document.getElementById("timeline");
const motionTrack = document.getElementById("motion-track");
const experienceList = document.getElementById("experience-list");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let revealObserver;

function renderList(container, items, template) {
  container.innerHTML = items.map(template).join("");
}

function getLocalizedProjects(language = "en") {
  return portfolioCatalog.projects.map((project) => ({
    ...project,
    ...project.content[language],
    links: [
      {
        href: project.href,
        label: project.content[language].linkLabel
      }
    ]
  }));
}

function getLocalizedExperiences(language = "en") {
  return portfolioCatalog.experiences.map((experience) => ({
    ...experience,
    ...experience.content[language]
  }));
}

function renderBotanicalAtmosphere() {
  const sprigFive = "<i><span></span></i>".repeat(5);
  const sprigFour = "<i><span></span></i>".repeat(4);

  return `
    <div class="research-botanical" aria-hidden="true">
      <span class="botanical-sprig botanical-sprig-a">${sprigFive}</span>
      <span class="botanical-sprig botanical-sprig-b">${sprigFour}</span>
      <span class="botanical-sprig botanical-sprig-c">${sprigFive}</span>
    </div>
  `;
}

function renderConsoleSteps(steps, activeStep, interactiveKeys = []) {
  return steps
    .map((step, index) => {
      const number = String(index + 1).padStart(2, "0");
      const isActive = index === activeStep;
      const workflowKey = interactiveKeys[index];

      if (workflowKey) {
        return `
          <li${isActive ? ' class="console-step-active"' : ""}>
            <span>${number}</span>
            <button class="console-step-button" type="button" data-console-open="${workflowKey}">
              <span>${step}</span><span aria-hidden="true">&rarr;</span>
            </button>
          </li>
        `;
      }

      return `<li${isActive ? ' class="console-step-active"' : ""}><span>${number}</span><strong>${step}</strong></li>`;
    })
    .join("");
}

function renderResearchConsole(experience, activeView = "overview") {
  const subWorkflows = experience.console.subWorkflows || {};
  const subWorkflowKeys = Object.keys(subWorkflows);

  const subViewsHtml = subWorkflowKeys
    .map((key) => {
      const workflow = subWorkflows[key];
      const isVisible = activeView === key;

      return `
        <div class="console-view" data-console-view="${key}"${isVisible ? "" : " hidden"}>
          <div class="console-header">
            <span>${workflow.label}</span>
            <button class="console-back" type="button" data-console-back>
              <span aria-hidden="true">&larr;</span> <span>${experience.console.backLabel}</span>
            </button>
          </div>
          <ol class="console-flow" role="list">
            ${renderConsoleSteps(workflow.steps, 3)}
          </ol>
          <div class="console-readout"><span>${experience.signalLabel}</span><strong>${experience.signalValue}</strong></div>
        </div>
      `;
    })
    .join("");

  return `
    <div class="research-console" aria-label="${experience.consoleLabel}" aria-live="polite">
      <div class="console-view" data-console-view="overview"${activeView === "overview" ? "" : " hidden"}>
        <div class="console-header">
          <span>${experience.console.overviewLabel}</span>
          <span>${experience.device}</span>
        </div>
        <ol class="console-flow" role="list">
          ${renderConsoleSteps(experience.console.overviewSteps, experience.activeStep, subWorkflowKeys)}
        </ol>
        <div class="console-readout"><span>${experience.signalLabel}</span><strong>${experience.signalValue}</strong></div>
      </div>

      ${subViewsHtml}
    </div>
  `;
}

function renderPowerTrace(experience) {
  if (experience.device !== "INA226EVM") return "";
  const data = window.powerTraceData;
  const activeW = data ? data.activeW.toFixed(2) : "13.85";

  return `
    <div class="power-trace">
      <div class="power-readout">
        <span>P(t) &middot; ${experience.device} &middot; AGX Orin</span>
        <strong><span data-power-value>${activeW}</span> W</strong>
      </div>
      <canvas
        data-power-trace
        role="img"
        aria-label="Scrolling real INA226EVM power trace of ResNet-18 Conv1 on Jetson AGX Orin showing active inference and preparation bands between 2.19 W idle and 13.85 W active"
      ></canvas>
      <div class="power-legend" aria-hidden="true">
        <span class="power-legend-item"><i class="swatch-line"></i>Cleaned</span>
        <span class="power-legend-item"><i class="swatch-threshold"></i>Threshold</span>
        <span class="power-legend-item"><i class="swatch-active"></i>Active</span>
        <span class="power-legend-item"><i class="swatch-prep"></i>Prep</span>
      </div>
    </div>
  `;
}

function renderExperiences(language) {
  const activeViewMap = new Map(
    [...experienceList.querySelectorAll(".research-section")].map((section, index) => {
      const id = section.dataset.experienceId || portfolioCatalog.experiences[index]?.id;
      const openView = [...section.querySelectorAll("[data-console-view]")].find((view) => !view.hidden);
      return [id, openView?.dataset.consoleView || "overview"];
    })
  );
  const visibleIds = new Set(
    [...experienceList.querySelectorAll(".research-section.reveal-visible")]
      .map((section, index) => section.dataset.experienceId || portfolioCatalog.experiences[index]?.id)
  );

  experienceList.innerHTML = getLocalizedExperiences(language)
    .map((experience, index) => {
      const sectionId = index === 0 ? "experience" : `experience-${experience.id}`;
      const titleId = index === 0 ? "research-title" : `research-title-${experience.id}`;
      const activeView = activeViewMap.get(experience.id) || "overview";
      const revealVisible = visibleIds.has(experience.id) ? " reveal-visible" : "";

      return `
        <section id="${sectionId}" class="research-section reveal${revealVisible}" data-experience-id="${experience.id}" aria-labelledby="${titleId}" tabindex="-1">
          ${renderBotanicalAtmosphere()}
          <div class="section-kicker-row">
            <p class="section-tag">${experience.tag}</p>
            <span class="research-state"><span aria-hidden="true"></span> ${experience.state}</span>
          </div>

          <div class="research-grid">
            <div class="research-copy">
              <h2 id="${titleId}" class="section-title">${experience.title}</h2>
              <p class="section-text">${experience.text}</p>
              <ul class="research-points" role="list">
                ${experience.points.map((point) => `<li>${point}</li>`).join("")}
              </ul>
            </div>

            <div class="research-instrument">
              ${renderResearchConsole(experience, activeView)}
              ${renderPowerTrace(experience)}
            </div>
          </div>

          <div class="research-outcomes" aria-label="${experience.outcomesLabel}">
            ${experience.outcomes
          .map(
            (outcome) => `
                  <div class="research-outcome">
                    <strong>${outcome.value}</strong>
                    <span>${outcome.label}</span>
                  </div>
                `
          )
          .join("")}
          </div>
        </section>
      `;
    })
    .join("");

  observeRevealNodes(experienceList);
}

function renderProjectAtmosphere(visual) {
  if (visual === "calculator") {
    const keys = "<i></i>".repeat(9);
    return `
      <div class="project-atmosphere project-atmosphere-calculator" aria-hidden="true">
        <span class="mini-calculator mini-calculator-a"><span>${keys}</span></span>
        <span class="mini-calculator mini-calculator-b"><span>${keys}</span></span>
        <span class="mini-calculator mini-calculator-c"><span>${keys}</span></span>
        <span class="mini-calculator mini-calculator-d"><span>${keys}</span></span>
        <span class="mini-calculator mini-calculator-e"><span>${keys}</span></span>
        <span class="mini-calculator mini-calculator-f"><span>${keys}</span></span>
        <span class="mini-calculator mini-calculator-g"><span>${keys}</span></span>
      </div>
    `;
  }

  if (visual === "database") {
    const dbIcon = `<svg viewBox="0 0 48 50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 100%; height: 100%;"><path d="M4 8 v32 c0 4.4 9 8 20 8 s20 -3.6 20 -8 v-32" /><ellipse cx="24" cy="8" rx="20" ry="5" /><path d="M4 19 c0 4.4 9 8 20 8 s20 -3.6 20 -8" /><path d="M4 30 c0 4.4 9 8 20 8 s20 -3.6 20 -8" /></svg>`;
    return `
      <div class="project-atmosphere project-atmosphere-database" aria-hidden="true">
        <span class="database-mark database-mark-a">${dbIcon}</span>
        <span class="database-mark database-mark-b">${dbIcon}</span>
        <span class="database-mark database-mark-c">${dbIcon}</span>
        <span class="database-mark database-mark-d">${dbIcon}</span>
        <span class="database-mark database-mark-e">${dbIcon}</span>
        <span class="database-mark database-mark-f">${dbIcon}</span>
        <span class="database-mark database-mark-g">${dbIcon}</span>
      </div>
    `;
  }

  if (visual === "audio") {
    const samples = "<i></i>".repeat(11);
    return `
      <div class="project-atmosphere project-atmosphere-audio" aria-hidden="true">
        <span class="audio-trace audio-trace-a">${samples}</span>
        <span class="audio-trace audio-trace-b">${samples}</span>
        <span class="audio-trace audio-trace-c">${samples}</span>
        <span class="audio-trace audio-trace-d">${samples}</span>
        <span class="audio-trace audio-trace-e">${samples}</span>
        <span class="audio-trace audio-trace-f">${samples}</span>
        <span class="audio-trace audio-trace-g">${samples}</span>
      </div>
    `;
  }

  if (visual === "pov") {
    return `
      <div class="project-atmosphere project-atmosphere-pov" aria-hidden="true">
        <span class="pov-camera pov-camera-a"><i></i></span>
        <span class="pov-camera pov-camera-b"><i></i></span>
        <span class="pov-glasses pov-glasses-a"><i></i><i></i></span>
        <span class="pov-glasses pov-glasses-b"><i></i><i></i></span>
        <span class="pov-glasses pov-glasses-c"><i></i><i></i></span>
        <span class="pov-glasses pov-glasses-d"><i></i><i></i></span>
        <span class="pov-glasses pov-glasses-e"><i></i><i></i></span>
      </div>
    `;
  }

  if (visual === "locks") {
    return `
      <div class="project-atmosphere project-atmosphere-locks" aria-hidden="true">
        <span class="kv-node kv-node-a"></span>
        <span class="kv-node kv-node-b"></span>
        <span class="kv-node kv-node-c"></span>
        <span class="kv-node kv-node-d"></span>
        <span class="kv-node kv-node-e"></span>
        <span class="kv-route kv-route-a"></span>
        <span class="kv-route kv-route-b"></span>
        <span class="kv-route kv-route-c"></span>
        <span class="kv-route kv-route-d"></span>
      </div>
    `;
  }

  if (visual === "graph") {
    const graphIcon = `<svg viewBox="0 0 64 56" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width: 100%; height: 100%;"><polygon points="22,10 38,10 46,24 38,38 22,38 14,24" fill="currentColor" fill-opacity="0.1" /><line x1="46" y1="24" x2="57" y2="17" /><line x1="38" y1="38" x2="45" y2="49" /><line x1="14" y1="24" x2="5" y2="24" /><circle cx="22" cy="10" r="2.6" fill="var(--surface)" /><circle cx="38" cy="10" r="2.6" fill="var(--surface)" /><circle cx="46" cy="24" r="2.6" fill="var(--surface)" /><circle cx="38" cy="38" r="2.6" fill="var(--surface)" /><circle cx="22" cy="38" r="2.6" fill="var(--surface)" /><circle cx="14" cy="24" r="2.6" fill="var(--surface)" /><circle cx="57" cy="17" r="2.2" fill="currentColor" /><circle cx="45" cy="49" r="2.2" fill="currentColor" /><circle cx="5" cy="24" r="2.2" fill="currentColor" /></svg>`;
    return `
      <div class="project-atmosphere project-atmosphere-graph" aria-hidden="true">
        <span class="mol-graph-mark mol-graph-mark-a">${graphIcon}</span>
        <span class="mol-graph-mark mol-graph-mark-b">${graphIcon}</span>
        <span class="mol-graph-mark mol-graph-mark-c">${graphIcon}</span>
        <span class="mol-graph-mark mol-graph-mark-d">${graphIcon}</span>
        <span class="mol-graph-mark mol-graph-mark-e">${graphIcon}</span>
        <span class="mol-graph-mark mol-graph-mark-f">${graphIcon}</span>
        <span class="mol-graph-mark mol-graph-mark-g">${graphIcon}</span>
      </div>
    `;
  }

  return "";
}

function renderProject(item, index) {
  const number = String(index + 1).padStart(2, "0");
  const isOpen = Boolean(item.featured);

  return `
    <details class="project project-accent-${item.accent}"${isOpen ? " open" : ""}>
      <summary class="project-toggle">
        <span class="project-index">${number}</span>
        <span class="project-metric"><strong>${item.metric}</strong><small>${item.metricLabel}</small></span>
        <span class="project-title">${item.title}</span>
        <span class="project-meta">${item.meta}</span>
        <span class="project-plus" aria-hidden="true"></span>
      </summary>
      <div class="project-panel-inner">
        ${renderProjectAtmosphere(item.visual)}
        <div class="project-panel-body">
          <p>${item.text}</p>
          <ul class="project-points" role="list">
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
          ${item.links
            .map(
              (link) =>
                `<a class="project-link" href="${link.href}" target="_blank" rel="noreferrer">${link.label}<span class="visually-hidden"> for ${item.title}</span><span aria-hidden="true">&nearr;</span></a>`
            )
            .join("")}
        </div>
      </div>
    </details>
  `;
}

function renderProfile(about) {
  const title = document.querySelector("[data-profile-title]");
  if (title) {
    const compassIcon =
      '<span class="profile-compass" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<line x1="12" y1="2.5" x2="12" y2="5" />' +
      '<circle cx="12" cy="7.2" r="2.1" />' +
      '<line class="compass-leg compass-leg-left" x1="10.9" y1="9.1" x2="6.2" y2="21" />' +
      '<line class="compass-leg compass-leg-right" x1="13.1" y1="9.1" x2="17.8" y2="21" />' +
      '<path d="M8.1 16.2 A 6.5 6.5 0 0 0 15.9 16.2" stroke-width="1.6" />' +
      "</svg>" +
      "</span>";
    title.innerHTML = about.title.replace(/\[\[(.+?)\]\]/g, `<mark class="profile-mark">${compassIcon}$1</mark>`);
  }

  renderList(
    document.getElementById("profile-principles"),
    about.principles,
    (item, index) => `
      <li class="profile-principle">
        <span class="profile-principle-index">${String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>
      </li>
    `
  );

  renderList(
    document.getElementById("profile-facts"),
    about.facts,
    (fact) => `<div class="profile-fact"><dt>${fact.label}</dt><dd>${fact.value}</dd></div>`
  );

  renderList(
    document.getElementById("profile-languages"),
    about.languages,
    (lang) => `
      <li class="profile-lang">
        <span class="profile-lang-name">${lang.name}</span>
        <span class="profile-lang-meter" role="img" aria-label="${lang.level}: ${lang.score} out of 5">
          ${Array.from({ length: 5 }, (_, i) => `<i${i < lang.score ? ' class="is-on"' : ""}></i>`).join("")}
        </span>
        <span class="profile-lang-level">${lang.level}</span>
      </li>
    `
  );
}

function applyTranslations(language = "en") {
  const content = translations[language] || translations.en;
  const projects = getLocalizedProjects(language);

  document.documentElement.lang = language;
  document.title = content.title;
  renderExperiences(language);

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const path = node.dataset.i18n.split(".");
    const value = path.reduce((current, key) => current[key], content);
    node.textContent = value;
  });

  document.getElementById("projects-title").textContent = window.formatProjectHeading(language, projects.length);

  renderProfile(content.about);

  renderList(
    focusGrid,
    content.focusCards,
    (item) => `
      <article class="focus-card">
        <h4>${item.title}</h4>
        <ul class="focus-chips" role="list">
          ${item.items.map((skill) => `<li>${skill}</li>`).join("")}
        </ul>
      </article>
    `
  );

  renderList(highlightGrid, projects, renderProject);

  // Rendered oldest-first so the route reads Catania to Paris.
  const steps = content.timelineSteps.toReversed();
  renderList(timeline, steps, (item, index) => {
    const isCurrent = index === steps.length - 1;
    return `
      <li class="route-stop${isCurrent ? " is-current" : ""}">
        <span class="route-year">${item.step}</span>
        <span class="route-dot" aria-hidden="true"></span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </li>
    `;
  });

  motionTrack.innerHTML = [...content.motionWords, ...content.motionWords]
    .map((word) => `<span class="motion-word">${word}</span><span class="motion-sep">&#10035;</span>`)
    .join("");
}

function observeRevealNodes(root = document) {
  const nodes = [...root.querySelectorAll(".reveal:not(.reveal-visible)")];

  if (revealObserver === false) {
    nodes.forEach((node) => node.classList.add("reveal-visible"));
    return;
  }

  if (revealObserver) {
    nodes.forEach((node) => revealObserver.observe(node));
  }
}

function setupRevealAnimations() {
  const supportsScrollReveal =
    typeof CSS !== "undefined" && CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

  if (supportsScrollReveal || prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    revealObserver = false;
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      observeRevealNodes();
    }
    return;
  }

  document.documentElement.classList.add("js-reveal-fallback");
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01 }
  );

  observeRevealNodes();
}

function setupResearchConsole() {
  const supportsScopedVT =
    "startViewTransition" in Element.prototype &&
    typeof CSS !== "undefined" &&
    CSS.supports("selector(:active-view-transition-type(forward))");

  experienceList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-console-open], [data-console-back]");
    if (!button) return;

    const consoleEl = button.closest(".research-console");
    if (!consoleEl) return;

    const targetKey = button.getAttribute("data-console-open");
    const direction = targetKey ? "forward" : "backward";

    let targetView = null;
    let focusTarget = null;

    if (targetKey) {
      targetView = consoleEl.querySelector(`[data-console-view="${targetKey}"]`);
      focusTarget = targetView?.querySelector("[data-console-back]");
    } else if (button.hasAttribute("data-console-back")) {
      const currentKey = button.closest("[data-console-view]")?.dataset.consoleView;
      targetView = consoleEl.querySelector('[data-console-view="overview"]');
      const trigger = currentKey
        ? consoleEl.querySelector(`[data-console-open="${currentKey}"]`)
        : null;
      focusTarget = trigger || consoleEl.querySelector("[data-console-open]");
    }

    if (!targetView) return;

    const updateDOM = () => {
      consoleEl.querySelectorAll("[data-console-view]").forEach((view) => {
        view.hidden = view !== targetView;
        delete view.dataset.dir;
      });
      targetView.dataset.dir = direction;
      focusTarget?.focus();
    };

    if (supportsScopedVT && !prefersReducedMotion.matches) {
      try {
        const transition = consoleEl.startViewTransition({
          update: updateDOM,
          types: [direction]
        });
        transition.ready.catch(() => {});
        return;
      } catch {
        // Fallback when element.startViewTransition rejects options object.
      }
    }

    updateDOM();
  });
}

function setupProjectLedger() {
  let litProject = null;
  let clearLitTimer;
  let moveRafId = 0;
  let pendingPointer = null;

  const toggleAllBtn = document.querySelector('[command="--toggle-all"][commandfor="highlight-grid"]');

  const syncToggleAllState = () => {
    if (!toggleAllBtn) return;
    const items = highlightGrid.querySelectorAll(":scope > details.project");
    const allOpen = items.length > 0 && Array.prototype.every.call(items, (details) => details.open);
    toggleAllBtn.setAttribute("aria-expanded", String(allOpen));
  };

  const toggleAllProjects = (expand) => {
    highlightGrid.querySelectorAll(":scope > details.project").forEach((details) => {
      details.open = expand;
    });
    syncToggleAllState();
  };

  if ("CommandEvent" in window) {
    document.addEventListener(
      "command",
      (event) => {
        if (event.command !== "--toggle-all" || event.target !== highlightGrid) return;
        const expand = event.source.getAttribute("aria-expanded") !== "true";
        toggleAllProjects(expand);
      },
      { capture: true }
    );
  } else if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      const expand = toggleAllBtn.getAttribute("aria-expanded") !== "true";
      toggleAllProjects(expand);
    });
  }

  document.addEventListener(
    "toggle",
    (event) => {
      const details = event.target;
      if (details instanceof HTMLDetailsElement && details.parentElement === highlightGrid) {
        syncToggleAllState();
      }
    },
    { capture: true }
  );

  syncToggleAllState();

  const setLitProject = (project, clientX, clientY) => {
    if (litProject && litProject !== project) {
      litProject.classList.remove("is-lit");
    }
    litProject = project;
    if (!project) return;
    const rect = project.getBoundingClientRect();
    project.style.setProperty("--mx", `${clientX - rect.left}px`);
    project.style.setProperty("--my", `${clientY - rect.top}px`);
    project.classList.add("is-lit");
  };

  highlightGrid.addEventListener("pointermove", (event) => {
    const project = event.target.closest("details.project");
    if (!project) return;
    pendingPointer = { project, x: event.clientX, y: event.clientY };
    if (moveRafId) return;
    moveRafId = requestAnimationFrame(() => {
      moveRafId = 0;
      if (!pendingPointer) return;
      const { project: p, x, y } = pendingPointer;
      const rect = p.getBoundingClientRect();
      p.style.setProperty("--mx", `${x - rect.left}px`);
      p.style.setProperty("--my", `${y - rect.top}px`);
    });
  });

  const handleTouch = (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    clearTimeout(clearLitTimer);
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    const project = target?.closest("details.project");
    if (project && highlightGrid.contains(project)) {
      setLitProject(project, touch.clientX, touch.clientY);
    } else if (litProject) {
      litProject.classList.remove("is-lit");
      litProject = null;
    }
  };

  highlightGrid.addEventListener("touchstart", handleTouch, { passive: true });
  highlightGrid.addEventListener("touchmove", handleTouch, { passive: true });

  const endTouch = () => {
    clearTimeout(clearLitTimer);
    clearLitTimer = setTimeout(() => {
      if (litProject) {
        litProject.classList.remove("is-lit");
        litProject = null;
      }
    }, 600);
  };

  highlightGrid.addEventListener("touchend", endTouch, { passive: true });
  highlightGrid.addEventListener("touchcancel", endTouch, { passive: true });
}

function setupThemeToggle() {
  const button = document.querySelector(".theme-toggle");
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeLightMeta = document.querySelector('meta[name="theme-color"][data-theme-color="light"]');
  const themeDarkMeta = document.querySelector('meta[name="theme-color"][data-theme-color="dark"]');
  if (!button || !colorSchemeMeta) return;

  const getStoredScheme = () => {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  };

  const syncMeta = (stored) => {
    const active = stored === "dark" ? "dark" : "light";
    colorSchemeMeta.content = active;
    if (themeLightMeta && themeDarkMeta) {
      themeLightMeta.media = active === "dark" ? "not all" : "all";
      themeDarkMeta.media = active === "dark" ? "all" : "not all";
    }
    window.dispatchEvent(new CustomEvent("themechange"));
  };

  syncMeta(getStoredScheme());

  button.addEventListener("click", () => {
    const rendered = colorSchemeMeta.content === "dark" ? "dark" : "light";
    const target = rendered === "dark" ? "light" : "dark";

    try {
      if (target === "dark") localStorage.setItem("color-scheme", "dark");
      else localStorage.removeItem("color-scheme");
    } catch {
      // Ignore storage failures; still apply the theme for this session.
    }

    syncMeta(target);
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      syncMeta(getStoredScheme());
    }
  });
}

function setupScrollspy() {
  const nav = document.querySelector(".main-nav");
  if (!nav) return;

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  if (!links.length) return;

  if (typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto")) {
    const syncAriaCurrent = () => {
      const currentLink = nav.querySelector("a:target-current");
      links.forEach((link) => {
        link.setAttribute("aria-current", link === currentLink ? "true" : "false");
      });
    };

    syncAriaCurrent();
    document.addEventListener("scrollend", syncAriaCurrent);
    window.addEventListener("hashchange", syncAriaCurrent);
    return;
  }

  if (!("IntersectionObserver" in window)) return;

  const sections = links
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("target-current", isActive);
          link.setAttribute("aria-current", String(isActive));
        });
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupMotionStrip() {
  const strip = document.querySelector(".motion-strip");
  const toggleBtn = strip?.querySelector(".motion-toggle");
  if (!strip || !toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const isPaused = strip.classList.toggle("is-paused");
    toggleBtn.setAttribute("aria-label", isPaused ? "Play marquee" : "Pause marquee");
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      strip.classList.toggle("is-offscreen", !entries[0].isIntersecting);
    }).observe(strip);
  }
}

function setupParisClock() {
  const nodes = document.querySelectorAll("[data-paris-time]");
  if (!nodes.length) return;

  const format = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Paris"
  });
  let timerId = 0;

  const tick = () => {
    const now = new Date();
    const value = format.format(now);
    nodes.forEach((node) => {
      node.textContent = value;
    });
    return now;
  };

  const scheduleNext = () => {
    clearTimeout(timerId);
    if (document.hidden) return;
    const now = tick();
    const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;
    timerId = setTimeout(scheduleNext, msUntilNextMinute);
  };

  scheduleNext();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearTimeout(timerId);
    else scheduleNext();
  });
}

// A subtle ambient glow rests near the email link and gently shifts toward mouse or touch.
function setupContactTorch() {
  const section = document.querySelector(".contact-section");
  const email = section?.querySelector(".contact-email");
  if (!section) return;

  let touchRestTimer;
  let moveRafId = 0;
  let pendingPoint = null;
  let cachedRest = { x: 0, y: 0 };

  const measureGeometry = () => {
    const box = section.getBoundingClientRect();
    const emailValue = section.querySelector("#contact-email-value");
    let targetRect = null;

    if (emailValue && emailValue.firstChild?.nodeType === Node.TEXT_NODE) {
      const text = emailValue.firstChild.textContent || "";
      const idx = text.indexOf("03");
      if (idx !== -1) {
        const range = document.createRange();
        range.setStart(emailValue.firstChild, idx);
        range.setEnd(emailValue.firstChild, idx + 2);
        const rect = range.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) targetRect = rect;
      }
    }

    if (targetRect) {
      cachedRest = {
        x: Math.round(targetRect.left - box.left + targetRect.width * 0.5),
        y: Math.round(targetRect.top - box.top + targetRect.height * 0.5)
      };
    } else if (email) {
      const emailRect = email.getBoundingClientRect();
      cachedRest = {
        x: Math.round(emailRect.left - box.left + emailRect.width * 0.48),
        y: Math.round(emailRect.top - box.top + emailRect.height * 0.5)
      };
    } else {
      cachedRest = {
        x: Math.round(box.width * 0.44),
        y: Math.round(box.height * 0.65)
      };
    }
  };

  const rest = () => {
    measureGeometry();
    section.classList.remove("is-tracking");
    section.style.setProperty("--tx", `${cachedRest.x}px`);
    section.style.setProperty("--ty", `${cachedRest.y}px`);
  };

  // Subtle pointer influence (30% blend towards pointer, keeping glow anchored near the email area)
  const aim = (px, py) => {
    if (prefersReducedMotion.matches) return;
    const targetX = Math.round(cachedRest.x + (px - cachedRest.x) * 0.3);
    const targetY = Math.round(cachedRest.y + (py - cachedRest.y) * 0.3);
    section.style.setProperty("--tx", `${targetX}px`);
    section.style.setProperty("--ty", `${targetY}px`);
  };

  section.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") measureGeometry();
  });

  section.addEventListener("pointermove", (event) => {
    if (prefersReducedMotion.matches || event.pointerType !== "mouse") return;
    pendingPoint = { x: event.clientX, y: event.clientY };
    if (moveRafId) return;
    moveRafId = requestAnimationFrame(() => {
      moveRafId = 0;
      if (!pendingPoint) return;
      const box = section.getBoundingClientRect();
      section.classList.add("is-tracking");
      aim(pendingPoint.x - box.left, pendingPoint.y - box.top);
    });
  });

  section.addEventListener("pointerleave", (event) => {
    if (prefersReducedMotion.matches || event.pointerType !== "mouse") return;
    rest();
  });

  const handleTouch = (event) => {
    if (prefersReducedMotion.matches) return;
    const touch = event.touches[0];
    if (!touch) return;
    clearTimeout(touchRestTimer);
    measureGeometry();
    const box = section.getBoundingClientRect();
    section.classList.add("is-tracking");
    aim(touch.clientX - box.left, touch.clientY - box.top);
  };

  const endTouch = () => {
    if (prefersReducedMotion.matches) return;
    clearTimeout(touchRestTimer);
    touchRestTimer = setTimeout(rest, 700);
  };

  section.addEventListener("touchstart", handleTouch, { passive: true });
  section.addEventListener("touchmove", handleTouch, { passive: true });
  section.addEventListener("touchend", endTouch, { passive: true });
  section.addEventListener("touchcancel", endTouch, { passive: true });

  new ResizeObserver(rest).observe(section);
  document.fonts?.ready.then(rest);
  window.addEventListener("load", rest);
}

// Continuously scrolling loop of a real middle slice from an INA226EVM Jetson AGX Orin run.
function setupPowerTrace() {
  const canvas = document.querySelector("[data-power-trace]");
  const readout = document.querySelector("[data-power-value]");
  const section = canvas?.closest(".research-section");
  const data = window.powerTraceData;
  if (!canvas || !canvas.getContext || !data) return;

  const context = canvas.getContext("2d");
  const { duration, thresholdW, bands, samples } = data;
  const sampleCount = samples.length;
  const windowSec = 22;
  const scrollSpeed = 1.45; // trace-seconds scrolled per wall-clock second
  const yMin = 1.3;
  const yMax = Math.max(15.0, data.maxW + 0.8);
  const padY = 3;

  let width = 0;
  let height = 0;
  let headTime = 24.4; // starts with 5 clean cycles already visible in the window
  let lastTs = 0;
  let lastReadoutTs = 0;
  let rafId = 0;
  let isVisible = true;

  // Dedicated dark-instrument palette matching the dark slate-navy Research lab panel.
  const palette = {
    trace: "#dbe6f5",
    threshold: "rgba(224, 99, 59, 0.85)",
    activeBand: "rgba(230, 190, 112, 0.22)",
    prepBand: "rgba(94, 194, 148, 0.28)"
  };

  function updateThemeCache() {}

  function powerAt(t) {
    const wrapped = ((t % duration) + duration) % duration;
    const pos = (wrapped / duration) * sampleCount;
    const i0 = Math.floor(pos) % sampleCount;
    const i1 = (i0 + 1) % sampleCount;
    const frac = pos - Math.floor(pos);
    return (samples[i0] * (1 - frac) + samples[i1] * frac) / 100;
  }

  function draw() {
    if (!width || !height || !sampleCount) return;
    const plotH = Math.max(height - padY * 2, 1);
    const startTime = headTime - windowSec;
    const xOf = (t) => ((t - startTime) / windowSec) * width;
    const yOf = (w) => padY + (1 - (w - yMin) / (yMax - yMin)) * plotH;

    context.clearRect(0, 0, width, height);

    // 1. Preparation (teal) and Active Inference (amber) bands with seamless loop wrap
    const offsets = [-duration, 0, duration];
    for (let o = 0; o < offsets.length; o += 1) {
      const shift = offsets[o];
      for (let i = 0; i < bands.length; i += 1) {
        const [ps, ac, ae] = bands[i];
        const tPrep = ps + shift;
        const tAct = ac + shift;
        const tEnd = ae + shift;
        if (tEnd < startTime || tPrep > headTime) continue;

        const xp = Math.max(0, xOf(tPrep));
        const xa = Math.max(0, Math.min(width, xOf(tAct)));
        const xe = Math.min(width, xOf(tEnd));

        if (xa > xp) {
          context.fillStyle = palette.prepBand;
          context.fillRect(xp, 0, xa - xp, height);
        }
        if (xe > xa) {
          context.fillStyle = palette.activeBand;
          context.fillRect(xa, 0, xe - xa, height);
        }
      }
    }

    // 2. Dashed Signal Threshold line
    const yThr = yOf(thresholdW);
    context.strokeStyle = palette.threshold;
    context.setLineDash([4, 3]);
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(0, yThr);
    context.lineTo(width, yThr);
    context.stroke();
    context.setLineDash([]);

    // 3. Real cleaned power waveform scrolling seamlessly across the window
    const stepSamples = Math.max(1, Math.round((windowSec / duration) * sampleCount));
    const dt = windowSec / stepSamples;
    context.strokeStyle = palette.trace;
    context.lineWidth = 1.2;
    context.lineJoin = "round";
    context.beginPath();
    for (let s = 0; s <= stepSamples; s += 1) {
      const t = startTime + s * dt;
      const x = (s / stepSamples) * width;
      const y = yOf(powerAt(t));
      if (s === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;

    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    updateThemeCache();
    draw();
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min((ts - lastTs) / 1000, 0.05);
    lastTs = ts;
    headTime = (headTime + dt * scrollSpeed) % duration;
    draw();

    if (readout && ts - lastReadoutTs >= 160) {
      lastReadoutTs = ts;
      readout.textContent = powerAt(headTime).toFixed(2);
    }
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    cancelAnimationFrame(rafId);
    lastTs = 0;
    if (isVisible && !document.hidden && !prefersReducedMotion.matches) {
      rafId = requestAnimationFrame(loop);
    }
  }

  resize();
  if (readout) readout.textContent = powerAt(headTime).toFixed(2);
  start();

  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(canvas);
  } else {
    window.addEventListener("resize", resize);
  }

  document.addEventListener("visibilitychange", start);
  prefersReducedMotion.addEventListener?.("change", start);

  const refreshTheme = () => {
    updateThemeCache();
    draw();
  };
  window.addEventListener("themechange", refreshTheme);
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", refreshTheme);

  if (section && "contentVisibility" in document.documentElement.style) {
    section.addEventListener("contentvisibilityautostatechange", (event) => {
      isVisible = !event.skipped;
      section.classList.toggle("is-offscreen", event.skipped);
      if (isVisible) start();
      else cancelAnimationFrame(rafId);
    });
  } else if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        section?.classList.toggle("is-offscreen", !isVisible);
        if (isVisible) start();
        else cancelAnimationFrame(rafId);
      },
      { rootMargin: "200px" }
    ).observe(section || canvas);
  }
}

function removeAfterAnimations(container, fallbackMs) {
  const animations = container.getAnimations?.({ subtree: true }) ?? [];
  if (!animations.length) {
    setTimeout(() => container.remove(), fallbackMs);
    return;
  }
  Promise.race([
    Promise.allSettled(animations.map((anim) => anim.finished)),
    new Promise((resolve) => setTimeout(resolve, fallbackMs))
  ]).then(() => container.remove());
}

function triggerMoodExplosion(button) {
  if (prefersReducedMotion.matches) return;

  const container = document.createElement("div");
  container.className = "mood-explosion";
  container.setAttribute("aria-hidden", "true");

  const fragment = document.createDocumentFragment();
  const shockwave = document.createElement("span");
  shockwave.className = "mood-shockwave";
  fragment.appendChild(shockwave);

  const shockwave2 = document.createElement("span");
  shockwave2.className = "mood-shockwave mood-shockwave-secondary";
  fragment.appendChild(shockwave2);

  const colors = ["var(--orange)", "var(--lime)", "var(--blue)", "var(--ink)", "#ffffff"];
  const chars = ["+", "*", "✦", "×", "#", "•"];
  const particleCount = 28;

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement("span");
    p.className = "mood-particle";

    const baseAngle = (i / particleCount) * 2 * Math.PI;
    const angle = baseAngle + (Math.random() - 0.5) * 0.45;
    const distance = 44 + Math.random() * 72;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance + 16;
    const rot = (Math.random() - 0.5) * 640;
    const duration = 800 + Math.random() * 400;
    const color = colors[Math.floor(Math.random() * colors.length)];

    p.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    p.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    p.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
    p.style.setProperty("--duration", `${duration.toFixed(0)}ms`);

    if (Math.random() > 0.6) {
      p.textContent = chars[Math.floor(Math.random() * chars.length)];
      p.style.color = color;
      p.style.fontFamily = "var(--mono)";
      p.style.fontSize = `${(10 + Math.random() * 6).toFixed(0)}px`;
      p.style.fontWeight = "700";
    } else {
      const size = 4 + Math.random() * 4.5;
      const isSquare = Math.random() > 0.35;
      p.style.width = `${size.toFixed(1)}px`;
      p.style.height = isSquare ? `${size.toFixed(1)}px` : `${(size * 1.7).toFixed(1)}px`;
      p.style.backgroundColor = color;
      p.style.borderRadius = Math.random() > 0.7 ? "50%" : "1px";
      if (color === "var(--lime)" || color === "#ffffff") {
        p.style.boxShadow = "0 0 3px rgba(17, 19, 15, 0.35)";
      }
    }

    fragment.appendChild(p);
  }

  container.appendChild(fragment);
  button.appendChild(container);
  removeAfterAnimations(container, 1300);
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    supportsDisplayTransition = false;
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

function setupHeaderMood() {
  const moodBtn = document.querySelector(".header-mood");
  const bubble = document.getElementById("mood-bubble");
  if (!moodBtn || !bubble) return;

  const eyes = moodBtn.querySelector(".mood-eyes");
  const supportsPopover = "showPopover" in HTMLElement.prototype;
  const supportsAnchor = Boolean(window.CSS?.supports?.("position-anchor", "--mood-btn"));

  let moodClickCount = 0;
  let moodClickResetTimer;
  let moodBubbleTimer;
  let resetFaceTimer;
  let isHoveringMood = false;

  const isBubbleOpen = () =>
    supportsPopover ? bubble.matches(":popover-open") : bubble.classList.contains("is-open");

  const positionFallback = () => {
    if (supportsAnchor) return;
    const rect = moodBtn.getBoundingClientRect();
    bubble.style.top = `${Math.round(rect.bottom + 10)}px`;
    bubble.style.right = `${Math.max(12, Math.round(window.innerWidth - rect.right))}px`;
  };

  const closeBubble = async () => {
    clearTimeout(moodBubbleTimer);
    if (!isBubbleOpen() || bubble.hasAttribute("data-closing")) return;

    if (!supportsTopLayerExit() && !prefersReducedMotion.matches) {
      bubble.setAttribute("data-closing", "");
      const animations = bubble.getAnimations?.({ subtree: true }) ?? [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 400))
        ]);
      }
      if (!bubble.hasAttribute("data-closing")) return;
      bubble.removeAttribute("data-closing");
    }

    if (supportsPopover) {
      if (bubble.matches(":popover-open")) bubble.hidePopover();
    } else {
      bubble.classList.remove("is-open");
    }
    bubble.textContent = "";
  };

  const showBubble = (text) => {
    clearTimeout(moodBubbleTimer);
    bubble.removeAttribute("data-closing");

    const wasOpen = isBubbleOpen();
    bubble.textContent = text;
    positionFallback();

    if (!wasOpen) {
      if (supportsPopover) bubble.showPopover();
      else bubble.classList.add("is-open");
    } else if (!prefersReducedMotion.matches) {
      bubble.classList.remove("mood-bubble-bounce");
      requestAnimationFrame(() => {
        bubble.classList.add("mood-bubble-bounce");
      });
    }

    const timeout = isHoveringMood ? 4000 : 1500;
    moodBubbleTimer = setTimeout(closeBubble, timeout);
  };

  moodBtn.addEventListener("mouseenter", () => {
    isHoveringMood = true;
    clearTimeout(moodBubbleTimer);
  });

  moodBtn.addEventListener("mouseleave", () => {
    isHoveringMood = false;
    moodClickCount = 0;
    clearTimeout(moodClickResetTimer);

    if (isBubbleOpen() && !bubble.hasAttribute("data-closing")) {
      clearTimeout(moodBubbleTimer);
      moodBubbleTimer = setTimeout(closeBubble, 200);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!moodBtn.contains(event.target)) {
      moodClickCount = 0;
      closeBubble();
    }
  });

  if (!supportsAnchor) {
    window.addEventListener("resize", () => {
      if (isBubbleOpen()) positionFallback();
    });
  }

  moodBtn.addEventListener("click", () => {
    triggerMoodExplosion(moodBtn);

    moodBtn.classList.remove("is-exploding");
    requestAnimationFrame(() => {
      moodBtn.classList.add("is-exploding");
    });

    if (eyes) eyes.textContent = ">";
    moodBtn.classList.add("is-tongue");

    clearTimeout(resetFaceTimer);
    resetFaceTimer = setTimeout(() => {
      if (eyes) eyes.textContent = ":";
      moodBtn.classList.remove("is-tongue");
    }, 1200);

    moodClickCount += 1;
    clearTimeout(moodClickResetTimer);
    moodClickResetTimer = setTimeout(() => {
      moodClickCount = 0;
    }, 8000);

    if (moodClickCount >= 2) {
      let message = "stop playing... please hire me 🙏";
      if (moodClickCount >= 12) {
        message = "still here? my inbox is waiting! 📩";
      } else if (moodClickCount >= 8) {
        message = "okay now you're just enjoying the explosions 💥";
      } else if (moodClickCount >= 5) {
        message = "seriously, my email is right next to me ↗";
      }
      showBubble(message);
    }
  });
}

function triggerEtnaEruption(volcano, isBig = false, customDropCount = null) {
  if (prefersReducedMotion.matches) return;

  const container = document.createElement("div");
  container.className = "etna-eruption";
  container.setAttribute("aria-hidden", "true");

  const fragment = document.createDocumentFragment();
  const flash = document.createElement("span");
  flash.className = isBig ? "etna-crater-flash is-big" : "etna-crater-flash";
  fragment.appendChild(flash);

  if (isBig) {
    const shockwave = document.createElement("span");
    shockwave.className = "etna-shockwave";
    fragment.appendChild(shockwave);

    const shockwave2 = document.createElement("span");
    shockwave2.className = "etna-shockwave etna-shockwave-secondary";
    fragment.appendChild(shockwave2);

    const shockwave3 = document.createElement("span");
    shockwave3.className = "etna-shockwave etna-shockwave-tertiary";
    fragment.appendChild(shockwave3);
  }

  const magmaColors = ["#ffffff", "#fff6b8", "#ffb703", "#ff7b00", "#ff4f1f", "#d9260f", "#11130f"];
  const emberChars = ["•", "✦", "*", "▲"];
  const dropCount = customDropCount ?? (isBig ? 38 : 8);

  for (let i = 0; i < dropCount; i++) {
    const drop = document.createElement("span");
    drop.className = "etna-magma-drop";

    const startX = (Math.random() - 0.5) * 6;
    const startY = isBig ? -(10 + Math.random() * 10) : 0;
    let dx;
    let peakY;
    let landY;
    let duration;

    if (isBig) {
      const baseAngle = (i / dropCount) * 2 * Math.PI;
      const angle = baseAngle + (Math.random() - 0.5) * 0.38;
      const distance = 40 + Math.random() * 78;
      dx = Math.cos(angle) * distance;
      peakY = Math.sin(angle) * distance - (20 + Math.random() * 24);
      landY = Math.sin(angle) * distance + (16 + Math.random() * 22);
      duration = 1150 + Math.random() * 550;
    } else {
      const spread = dropCount > 1 ? (i / (dropCount - 1) - 0.5) * 2 : 0;
      dx = spread * (5 + Math.random() * 8) + (Math.random() - 0.5) * 3;
      peakY = -(8 + Math.random() * 12);
      landY = 4 + Math.random() * 7;
      duration = 820 + Math.random() * 350;
    }

    const rot = (Math.random() - 0.5) * 520;
    const isAsh = i % 7 === 0;
    const color = isAsh ? "#11130f" : magmaColors[Math.floor(Math.random() * (magmaColors.length - 1))];

    drop.style.setProperty("--start-x", `${startX.toFixed(1)}px`);
    drop.style.setProperty("--start-y", `${startY.toFixed(1)}px`);
    drop.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    drop.style.setProperty("--peak-y", `${peakY.toFixed(1)}px`);
    drop.style.setProperty("--land-y", `${landY.toFixed(1)}px`);
    drop.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
    drop.style.setProperty("--duration", `${duration.toFixed(0)}ms`);

    if (isBig && Math.random() > 0.68) {
      drop.textContent = emberChars[Math.floor(Math.random() * emberChars.length)];
      drop.style.color = color;
      drop.style.fontFamily = "var(--mono)";
      drop.style.fontSize = `${(10 + Math.random() * 6).toFixed(0)}px`;
      drop.style.fontWeight = "700";
    } else {
      const size = isBig ? 4.5 + Math.random() * 4.5 : 2.5 + Math.random() * 2;
      drop.style.width = `${size.toFixed(1)}px`;
      drop.style.height = `${(size * (0.8 + Math.random() * 0.7)).toFixed(1)}px`;
      drop.style.backgroundColor = color;
      drop.style.borderRadius = isAsh ? "1px" : "50% 50% 45% 20%";
      if (!isAsh) {
        drop.style.boxShadow = "0 0 6px rgba(255, 115, 0, 0.9)";
      }
    }

    fragment.appendChild(drop);
  }

  container.appendChild(fragment);
  volcano.appendChild(container);
  removeAfterAnimations(container, 1850);
}

function setupEtnaEruption() {
  const brand = document.querySelector(".brand");
  const volcano = brand?.querySelector(".brand-volcano");
  if (!brand || !volcano) return;

  let chargeTimer;
  let preSparkTimer;
  let explodeResetTimer;
  let activeColumnEl = null;

  const clickExplode = () => {
    clearTimeout(chargeTimer);
    clearTimeout(preSparkTimer);
    clearTimeout(explodeResetTimer);
    if (activeColumnEl) {
      activeColumnEl.remove();
      activeColumnEl = null;
    }

    brand.classList.remove("is-rumbling", "is-charging", "is-exploding");

    requestAnimationFrame(() => {
      brand.classList.add("is-charging");

      if (!prefersReducedMotion.matches) {
        const colWrap = document.createElement("div");
        colWrap.className = "etna-eruption";
        colWrap.setAttribute("aria-hidden", "true");
        const column = document.createElement("span");
        column.className = "etna-lava-column";
        colWrap.appendChild(column);
        volcano.appendChild(colWrap);
        activeColumnEl = colWrap;
      }

      preSparkTimer = setTimeout(() => {
        triggerEtnaEruption(volcano, false, 8);
      }, 650);

      chargeTimer = setTimeout(() => {
        if (activeColumnEl) {
          activeColumnEl.remove();
          activeColumnEl = null;
        }
        brand.classList.remove("is-charging");
        requestAnimationFrame(() => {
          brand.classList.add("is-exploding");
          triggerEtnaEruption(volcano, true);

          explodeResetTimer = setTimeout(() => {
            brand.classList.remove("is-exploding");
          }, 950);
        });
      }, 1350);
    });
  };

  brand.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    if (!brand.classList.contains("is-charging") && !brand.classList.contains("is-exploding")) {
      brand.classList.add("is-rumbling");
    }
  });

  brand.addEventListener("pointerleave", () => {
    brand.classList.remove("is-rumbling");
  });

  brand.addEventListener("pointercancel", () => {
    brand.classList.remove("is-rumbling");
  });

  brand.addEventListener("click", clickExplode);
}

function setupProfileRuler() {
  const ruler = document.getElementById("profile-ruler");
  if (!ruler) return;

  const badge = ruler.querySelector(".profile-ruler-badge");
  const val = ruler.querySelector(".profile-ruler-val");
  if (!badge || !val) return;

  let isMeasuring = false;
  let rafId = 0;
  let cachedRect = null;
  let cachedBadgeWidth = 70;
  let currentX = 0;

  const refreshMetrics = () => {
    cachedRect = ruler.getBoundingClientRect();
    cachedBadgeWidth = badge.offsetWidth || 70;
    const maxMm = Math.round(cachedRect.width * 1.25);
    ruler.setAttribute("aria-valuemax", String(maxMm));
  };

  if ("ResizeObserver" in window) {
    new ResizeObserver(refreshMetrics).observe(ruler);
  }
  refreshMetrics();

  const applyX = (rawX) => {
    if (!cachedRect || !cachedRect.width) refreshMetrics();
    const width = cachedRect.width || 1;
    const x = Math.max(0, Math.min(width, rawX));
    currentX = x;

    // Ruler ticks: 8px = 10mm (1cm), 40px = 50mm, 80px = 100mm. 1px = 1.25mm.
    const mm = Math.round(x * 1.25);
    const cm = (mm / 10).toFixed(1);
    const label = width > 420 ? `${mm} mm · ${cm} cm` : `${mm} mm`;

    val.textContent = label;
    ruler.setAttribute("aria-valuenow", String(mm));
    ruler.setAttribute("aria-valuetext", label);

    ruler.style.setProperty("--ruler-ratio", (x / width).toFixed(4));
    ruler.style.setProperty("--ruler-x", `${x.toFixed(1)}px`);

    const minCenter = cachedBadgeWidth / 2 + 4;
    const maxCenter = width - cachedBadgeWidth / 2 - 4;
    let badgeOffset = 0;
    if (x < minCenter) badgeOffset = minCenter - x;
    else if (x > maxCenter) badgeOffset = maxCenter - x;
    ruler.style.setProperty("--badge-offset", `${badgeOffset.toFixed(1)}px`);
  };

  const startMeasure = (event) => {
    refreshMetrics();
    isMeasuring = true;
    ruler.classList.add("is-measuring");
    applyX(event.clientX - cachedRect.left);
  };

  const moveMeasure = (event) => {
    if (!isMeasuring) {
      refreshMetrics();
      isMeasuring = true;
      ruler.classList.add("is-measuring");
    }
    const targetX = event.clientX - cachedRect.left;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      applyX(targetX);
    });
  };

  const endMeasure = () => {
    isMeasuring = false;
    ruler.classList.remove("is-measuring");
    if (rafId) cancelAnimationFrame(rafId);
  };

  ruler.addEventListener("pointerenter", startMeasure);
  ruler.addEventListener("pointerdown", startMeasure);
  ruler.addEventListener("pointermove", moveMeasure);
  ruler.addEventListener("pointerleave", endMeasure);
  ruler.addEventListener("pointerup", endMeasure);
  ruler.addEventListener("pointercancel", endMeasure);

  ruler.addEventListener("keydown", (event) => {
    if (!cachedRect || !cachedRect.width) refreshMetrics();
    const stepPx = event.shiftKey ? 40 : 8;
    let nextX = null;

    if (event.key === "ArrowRight" || event.key === "ArrowUp") nextX = currentX + stepPx;
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") nextX = currentX - stepPx;
    else if (event.key === "PageUp") nextX = currentX + 80;
    else if (event.key === "PageDown") nextX = currentX - 80;
    else if (event.key === "Home") nextX = 0;
    else if (event.key === "End") nextX = cachedRect.width;

    if (nextX !== null) {
      event.preventDefault();
      applyX(nextX);
    }
  });
}

function setupTrinacriaSpin() {
  const button = document.querySelector(".hero-trinacria");
  const mark = button?.querySelector(".trinacria-mark");
  if (!button || !mark) return;

  let currentAngle = 0;
  let startAngle = 0;
  let targetAngle = 0;
  let startTime = 0;
  let duration = 1100;
  let activeAnim = null;

  const getCurrentSpinAngle = () => {
    if (!activeAnim) return currentAngle;
    const elapsed = performance.now() - startTime;
    const t = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - t, 4);
    return startAngle + (targetAngle - startAngle) * eased;
  };

  button.addEventListener("click", () => {
    if (prefersReducedMotion.matches) {
      activeAnim?.cancel();
      activeAnim = null;
      currentAngle = (currentAngle - 120) % 360;
      targetAngle = currentAngle;
      mark.style.transform = currentAngle ? `rotate(${currentAngle}deg)` : "";
      return;
    }

    startAngle = getCurrentSpinAngle();
    targetAngle -= 720;
    startTime = performance.now();
    duration = Math.min(1800, 1050 + Math.floor(Math.abs(targetAngle - startAngle) / 720 - 1) * 180);

    activeAnim?.cancel();

    if ("animate" in mark) {
      const anim = mark.animate(
        [{ transform: `rotate(${startAngle.toFixed(2)}deg)` }, { transform: `rotate(${targetAngle}deg)` }],
        {
          duration,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards"
        }
      );
      activeAnim = anim;
      anim.finished
        .then(() => {
          if (activeAnim !== anim) return;
          activeAnim = null;
          currentAngle = targetAngle % 360;
          targetAngle = currentAngle;
          anim.cancel();
          mark.style.transform = currentAngle ? `rotate(${currentAngle}deg)` : "";
        })
        .catch(() => {});
    } else {
      currentAngle = targetAngle % 360;
      targetAngle = currentAngle;
      mark.style.transform = currentAngle ? `rotate(${currentAngle}deg)` : "";
    }
  });
}

function setupCopyButtons() {
  const timers = new WeakMap();
  let lastMessage = "";

  const legacyCopy = (text) => {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement("textarea"), { value: text });
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  };

  const report = (button, ok) => {
    const tip = button.nextElementSibling;
    if (!tip) return;
    clearTimeout(timers.get(button));
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");

    let message = ok ? "Copied" : "Copy failed";
    if (message === lastMessage) message += "\u00A0";
    lastMessage = message;

    tip.textContent = "";
    button.setAttribute(ok ? "data-copied" : "data-failed", "");
    requestAnimationFrame(() => {
      tip.textContent = message;
    });

    timers.set(
      button,
      setTimeout(() => {
        button.removeAttribute("data-copied");
        button.removeAttribute("data-failed");
        tip.textContent = "";
      }, 2000)
    );
  };

  const copyTarget = async (button, target) => {
    const text = target.matches("input, textarea") ? target.value : target.innerText.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      report(button, true);
    } catch {
      report(button, legacyCopy(text));
    }
  };

  if ("CommandEvent" in window) {
    document.addEventListener(
      "command",
      (event) => {
        if (event.command === "--copy") {
          copyTarget(event.source, event.target);
        }
      },
      { capture: true }
    );
  } else {
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute("commandfor"));
      if (target) copyTarget(button, target);
    });
  }
}

applyTranslations("en");
setupRevealAnimations();
setupResearchConsole();
setupProjectLedger();
setupThemeToggle();
setupScrollspy();
setupMotionStrip();
setupParisClock();
setupContactTorch();
setupPowerTrace();
setupHeaderMood();
setupEtnaEruption();
setupProfileRuler();
setupTrinacriaSpin();
setupCopyButtons();