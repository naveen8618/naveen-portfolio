/* ==========================================================================
   NAVEEN M — PORTFOLIO
   Renders content from js/data.js and handles all interactions.
   ========================================================================== */

(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;

  if (!data) {
    console.error("Portfolio data was not found. Check that js/data.js loads first.");
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Icons
     ------------------------------------------------------------------------ */

  const ICONS = {
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone:
      '<path d="M7 3h3l1.5 4.5-2 1.5a14 14 0 0 0 5.5 5.5l1.5-2L21 14v3a2 2 0 0 1-2 2A16 16 0 0 1 5 5a2 2 0 0 1 2-2Z"/>',
    mapPin:
      '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
    graduation:
      '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 11v5c2.5 2 7.5 2 10 0v-5M21 9v6"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    server:
      '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
    sparkles:
      '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
    brain:
      '<path d="M9.5 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8A3.2 3.2 0 0 0 8 19h1.5M14.5 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8A3.2 3.2 0 0 1 16 19h-1.5M9.5 4.5v15M14.5 4.5v15M7 9h2.5M14.5 9H17M7 14h2.5M14.5 14H17"/>',
    wrench:
      '<path d="M14.5 6.5a4 4 0 0 0-5.4 5.4L3 18l3 3 6.1-6.1a4 4 0 0 0 5.4-5.4l-2.8 2.8-2.1-2.1 2.9-2.7Z"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6"/>',
    star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" fill="currentColor" stroke="none"/>',
    linkedin:
      '<path fill="currentColor" stroke="none" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z"/>',
    github:
      '<path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.66.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>',
    leetcode:
      '<path fill="currentColor" stroke="none" d="M13.48 0a1.37 1.37 0 0 0-.96.44L7.12 6.23 3.27 10.36a5.27 5.27 0 0 0-1.21 2.1 5.35 5.35 0 0 0-.13.51 5.53 5.53 0 0 0 .06 2.36 5.83 5.83 0 0 0 .35 1.02 5.94 5.94 0 0 0 1.27 1.82l4.28 4.19.04.04c2.25 2.17 5.85 2.14 8.06-.07l2.4-2.39a1.38 1.38 0 0 0 0-1.96 1.38 1.38 0 0 0-1.95 0l-2.4 2.39a3.02 3.02 0 0 1-4.2.04l-.02-.02-4.28-4.19a3.03 3.03 0 0 1-.95-2.26 2.68 2.68 0 0 1 .07-.53 2.55 2.55 0 0 1 1.62-1.16c.34-.07.69-.07 1.02 0a2.61 2.61 0 0 1 1.47.86l1.75 1.71a1.4 1.4 0 0 0 1.95 0 1.35 1.35 0 0 0 0-1.92l-1.74-1.7a5.57 5.57 0 0 0-3.46-1.54 5.53 5.53 0 0 0-.86.02l3.25-3.48 5.42 5.4a1.38 1.38 0 0 0 1.95 0 1.35 1.35 0 0 0 0-1.92L14.44.44A1.37 1.37 0 0 0 13.48 0Z"/>',
    hackerrank:
      '<path fill="currentColor" stroke="none" d="M12 1.5 21.1 6.75v10.5L12 22.5 2.9 17.25V6.75L12 1.5Zm-3.4 5.9v9.2h2.2v-3.6h2.4v3.6h2.2V7.4h-2.2v3.5h-2.4V7.4H8.6Z"/>',
  };

  function icon(name, className = "") {
    const markup = ICONS[name] || ICONS.sparkles;
    return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${markup}</svg>`;
  }

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, (character) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return map[character];
    });

  function safeUrl(value = "") {
    const url = String(value).trim();
    if (!url) return "";
    if (url.startsWith("#") || url.startsWith("assets/") || url.startsWith("./")) {
      return url;
    }
    try {
      const parsed = new URL(url, window.location.href);
      if (["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol)) {
        return url;
      }
    } catch (error) {
      return "";
    }
    return "";
  }

  const isExternal = (url = "") => /^https?:\/\//i.test(url);

  function externalAttrs(url) {
    return isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  function externalLabel(label, url) {
    return isExternal(url) ? `${label} (opens in a new tab)` : label;
  }

  function setMeta(selector, value) {
    const element = $(selector);
    if (element && value) element.setAttribute("content", value);
  }

  function splitTitle(title) {
    const words = String(title).split(" ");
    if (words.length < 2) return { lead: title, accent: "" };
    return {
      lead: words.slice(0, -2).join(" "),
      accent: words.slice(-2).join(" "),
    };
  }

  /* ------------------------------------------------------------------------
     Header + metadata
     ------------------------------------------------------------------------ */

  function renderBrand() {
    const mark = $("#brand-mark");
    const name = $("#brand-name");

    if (mark) mark.textContent = data.personal.initials;
    if (name) name.textContent = data.personal.name;

    const footerMarks = $$(".site-footer .brand__mark");
    footerMarks.forEach((element) => {
      element.textContent = data.personal.initials;
    });
  }

  function updateMetadata() {
    if (data.meta?.title) {
      document.title = data.meta.title;
      setMeta('meta[property="og:title"]', data.meta.title);
      setMeta('meta[name="twitter:title"]', data.meta.title);
    }

    if (data.meta?.description) {
      setMeta('meta[name="description"]', data.meta.description);
      setMeta('meta[property="og:description"]', data.meta.description);
      setMeta('meta[name="twitter:description"]', data.meta.description);
    }

    if (data.meta?.ogImage) {
      setMeta('meta[property="og:image"]', data.meta.ogImage);
      setMeta('meta[name="twitter:image"]', data.meta.ogImage);
    }

    if (data.meta?.locale) {
      setMeta('meta[property="og:locale"]', data.meta.locale);
    }
  }

  function injectStructuredData() {
    const socialUrls = (data.socials || [])
      .map((social) => safeUrl(social.url))
      .filter(Boolean);

    const knownSkills = (data.skills || []).flatMap((category) => category.items || []);

    const education = (data.education || []).map((item) => ({
      "@type": "EducationalOrganization",
      name: item.organisation,
    }));

    const payload = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: data.personal.name,
      jobTitle: data.personal.title,
      description: data.meta.description,
      url: window.location.href.split("#")[0],
      email: `mailto:${data.personal.email}`,
      telephone: data.personal.phoneHref,
      image: new URL("assets/images/profile.jpg", window.location.href).href,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      sameAs: socialUrls,
      alumniOf: education,
      knowsAbout: knownSkills,
      hasCredential: (data.certificates || [])
        .filter((certificate) => certificate.visible !== false)
        .map((certificate) => ({
          "@type": "EducationalOccupationalCredential",
          name: certificate.title,
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization",
            name: certificate.platform,
          },
          url: safeUrl(certificate.url),
        })),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(payload);
    document.head.append(script);
  }

  function renderNavigation() {
    const list = $("#nav-links");
    if (list) {
      list.innerHTML = (data.navigation || [])
        .map(
          (item) => `
            <li>
              <a class="nav-link" href="${escapeHTML(safeUrl(item.href))}">${escapeHTML(item.label)}</a>
            </li>`
        )
        .join("");
    }

    const footerNav = $("#footer-nav");
    if (footerNav) {
      footerNav.innerHTML = `
        <p class="footer__label">Quick links</p>
        <ul>
          ${(data.navigation || [])
            .map(
              (item) => `
                <li>
                  <a href="${escapeHTML(safeUrl(item.href))}">${escapeHTML(item.label)}</a>
                </li>`
            )
            .join("")}
        </ul>`;
    }
  }

  /* ------------------------------------------------------------------------
     Hero
     ------------------------------------------------------------------------ */

  function socialLinks(extraClass = "", includeLabels = false) {
    return `
      <div class="social-links ${extraClass}">
        ${(data.socials || [])
          .map((social) => {
            const url = safeUrl(social.url);
            if (!url) return "";
            return `
              <a
                class="social-link social-link--${escapeHTML(social.id)}"
                href="${escapeHTML(url)}"
                aria-label="${escapeHTML(externalLabel(social.label, url))}"
                title="${escapeHTML(social.label)}"
                ${externalAttrs(url)}
              >
                ${icon(social.icon)}
                ${includeLabels ? `<span>${escapeHTML(social.label)}</span>` : ""}
              </a>`;
          })
          .join("")}
      </div>`;
  }

  function renderHero() {
    const content = $("#hero-content");
    const visual = $("#hero-visual");
    const hero = data.hero;

    if (content) {
      content.innerHTML = `
        <div class="status-pill">
          <span class="status-pill__dot" aria-hidden="true"></span>
          ${escapeHTML(data.personal.availability)}
        </div>
        <p class="hero__greeting">${escapeHTML(hero.greeting)}</p>
        <h1 class="hero__name" id="hero-title">${escapeHTML(hero.name)}<span class="hero__dot">.</span></h1>
        <p class="hero__role">
          <span>${escapeHTML(hero.role)}</span>
          <span class="hero__role-sep" aria-hidden="true">|</span>
          <span class="hero__role-accent">${escapeHTML(hero.roleAccent)}</span>
        </p>
        <p class="hero__intro">${escapeHTML(hero.intro)}</p>
        <div class="hero__actions">
          ${(hero.actions || [])
            .map((action) => {
              const style = ["primary", "secondary", "ghost"].includes(action.style)
                ? action.style
                : "secondary";
              const actionIcon = action.icon ? `<span class="btn__icon">${icon(action.icon)}</span>` : "";

              if (action.action === "resume-picker") {
                return `
                  <button class="btn btn--${style}" type="button" data-resume-picker>
                    ${actionIcon}
                    <span>${escapeHTML(action.label)}</span>
                  </button>`;
              }

              const href = safeUrl(action.href);
              if (!href) return "";
              return `
                <a class="btn btn--${style}" href="${escapeHTML(href)}">
                  ${actionIcon}
                  <span>${escapeHTML(action.label)}</span>
                </a>`;
            })
            .join("")}
        </div>
        ${
          (hero.highlights || []).length
            ? `<dl class="hero__highlights">
                ${hero.highlights
                  .map(
                    (item) => `
                      <div class="hero__highlight">
                        <dt class="sr-only">${escapeHTML(item.label)}</dt>
                        <dd style="margin:0"><strong>${escapeHTML(item.value)}</strong></dd>
                        <span aria-hidden="true">${escapeHTML(item.label)}</span>
                      </div>`
                  )
                  .join("")}
              </dl>`
            : ""
        }
        <div class="hero__connect">
          <span class="hero__connect-label">Find me on</span>
          ${socialLinks("social-links--hero")}
        </div>`;
    }

    if (visual) {
      const floatingCards = (hero.floatingCards || [])
        .map((card) => {
          const position = card.position === "bottom" ? "bottom" : "top";
          return `
            <div class="floating-card floating-card--${position}">
              <span class="floating-card__icon">${icon(card.icon)}</span>
              <span class="floating-card__text">
                <span>${escapeHTML(card.label)}</span>
                <strong>${escapeHTML(card.value)}</strong>
                ${card.extra ? `<strong class="floating-card__extra">${escapeHTML(card.extra)}</strong>` : ""}
              </span>
            </div>`;
        })
        .join("");

      visual.innerHTML = `
        <div class="portrait-wrap">
          <div class="portrait-ring" aria-hidden="true"></div>
          <div class="portrait-dots" aria-hidden="true"></div>
          <figure class="portrait">
            <div class="portrait__frame" data-initials="${escapeHTML(data.personal.initials)}">
              <img
                class="portrait__img"
                src="assets/images/profile.jpg"
                alt="Portrait of ${escapeHTML(data.personal.name)}"
                width="1200"
                height="1079"
                fetchpriority="high"
                decoding="async"
              />
              <span class="portrait__overlay" aria-hidden="true"></span>
              <span class="portrait__corner portrait__corner--tl" aria-hidden="true"></span>
              <span class="portrait__corner portrait__corner--br" aria-hidden="true"></span>
            </div>
          </figure>
          ${floatingCards}
        </div>`;

      const portraitImage = $(".portrait__img", visual);
      if (portraitImage) {
        portraitImage.addEventListener("error", () => {
          const frame = portraitImage.closest(".portrait__frame");
          if (frame) frame.classList.add("is-fallback");
          portraitImage.remove();
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     About
     ------------------------------------------------------------------------ */

  function renderAbout() {
    const copy = $("#about-copy");
    const timeline = $("#journey-timeline");

    if (copy) {
      copy.innerHTML = `
        <div class="about__body">
          ${(data.about.paragraphs || []).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}
        </div>
        <div class="about__focus">
          <p class="mini-label">Focus areas</p>
          <ul class="focus-chips">
            ${(data.about.focus || [])
              .map((focus) => `<li>${escapeHTML(focus)}</li>`)
              .join("")}
          </ul>
        </div>
        <div class="about__footer">
          <div class="currently-card">
            <span class="currently-card__label">
              <span class="status-pill__dot" aria-hidden="true"></span>
              ${escapeHTML(data.about.currently.label)}
            </span>
            <p>${escapeHTML(data.about.currently.text)}</p>
          </div>
          <a class="text-link" href="#resume">
            View resumes
            ${icon("arrowRight")}
          </a>
        </div>`;
    }

    if (timeline) {
      const journey = [...(data.education || []), ...(data.training || [])];

      timeline.innerHTML = `
        <div class="journey__header">
          <p class="mini-label">Education &amp; training</p>
          <span>${String(journey.length).padStart(2, "0")} milestones</span>
        </div>
        <ol class="timeline">
          ${journey
            .map((item, index) => {
              const typeClass = String(item.type || "journey").toLowerCase();
              return `
                <li class="timeline__item reveal" style="--reveal-delay: ${index * 70}ms">
                  <span class="timeline__marker">${icon(item.icon || "graduation")}</span>
                  <div class="timeline__card">
                    <div class="timeline__top">
                      <span class="timeline__type timeline__type--${escapeHTML(typeClass)}">${escapeHTML(item.type)}</span>
                      <span class="timeline__period">${icon("calendar")}${escapeHTML(item.period)}</span>
                    </div>
                    <h3>${escapeHTML(item.title)}</h3>
                    <p class="timeline__org">
                      ${escapeHTML(item.organisation)}
                      <span>· ${escapeHTML(item.location)}</span>
                    </p>
                    <p class="timeline__description">${escapeHTML(item.description)}</p>
                    ${item.meta ? `<span class="timeline__meta">${escapeHTML(item.meta)}</span>` : ""}
                  </div>
                </li>`;
            })
            .join("")}
        </ol>`;
    }
  }

  /* ------------------------------------------------------------------------
     Skills
     ------------------------------------------------------------------------ */

  function renderSkills() {
    const grid = $("#skills-grid");
    if (!grid) return;

    grid.innerHTML = (data.skills || [])
      .map((category, index) => {
        const count = (category.items || []).length;
        return `
          <article class="skill-card reveal ${category.wide ? "skill-card--wide" : ""}" style="--reveal-delay: ${index * 65}ms">
            <div class="skill-card__head">
              <span class="skill-card__icon">${icon(category.icon || "code")}</span>
              <span class="skill-card__count">${String(count).padStart(2, "0")} ${count === 1 ? "skill" : "skills"}</span>
            </div>
            <h3>${escapeHTML(category.title)}</h3>
            <p class="skill-card__description">${escapeHTML(category.description)}</p>
            <ul class="skill-list">
              ${(category.items || [])
                .map((skill) => `<li>${escapeHTML(skill)}</li>`)
                .join("")}
            </ul>
          </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Projects
     ------------------------------------------------------------------------ */

  function renderProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;

    grid.innerHTML = (data.projects || [])
      .map((project, index) => {
        const liveUrl = safeUrl(project.liveUrl);
        const githubUrl = safeUrl(project.githubUrl);
        const statusTone = ["live", "source", "progress"].includes(project.statusTone)
          ? project.statusTone
          : "default";
        const image = safeUrl(project.image);

        const liveLabel = project.liveLabel || "Visit Website";

        const actions = [
          liveUrl
            ? `
              <a
                class="btn btn--secondary btn--small"
                href="${escapeHTML(liveUrl)}"
                ${externalAttrs(liveUrl)}
                aria-label="${escapeHTML(externalLabel(`${liveLabel}: ${project.name}`, liveUrl))}"
              >
                ${icon("arrowUpRight")}
                ${escapeHTML(liveLabel)}
              </a>`
            : "",
          githubUrl
            ? `
              <a
                class="btn btn--ghost btn--small"
                href="${escapeHTML(githubUrl)}"
                ${externalAttrs(githubUrl)}
                aria-label="${escapeHTML(externalLabel(`View Source Code: ${project.name}`, githubUrl))}"
              >
                ${icon("github")}
                View Source Code
              </a>`
            : "",
        ]
          .filter(Boolean)
          .join("");

        return `
          <article class="project-card reveal" style="--reveal-delay: ${index * 75}ms">
            <div class="project-media">
              ${
                image
                  ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(project.imageAlt || `${project.name} project preview`)}" loading="lazy" decoding="async" width="1600" height="1000" />`
                  : ""
              }
              <span class="project-media__shade" aria-hidden="true"></span>
              <span class="project-status project-status--${escapeHTML(statusTone)}">
                <span class="project-status__dot" aria-hidden="true"></span>
                ${escapeHTML(project.status)}
              </span>
              <span class="project-media__label">${escapeHTML(project.category)}</span>
            </div>
            <div class="project-body">
              <div class="project-meta">
                <span>${escapeHTML(project.involvement)}</span>
              </div>
              <h3>${escapeHTML(project.name)}</h3>
              <p class="project-description">${escapeHTML(project.description)}</p>
              ${
                project.features?.length
                  ? `
                    <div class="project-features">
                      <p class="project-features__label">${escapeHTML(project.featureLabel || "Key features")}</p>
                      <ul>
                        ${project.features
                          .map((feature) => `<li>${icon("check")}${escapeHTML(feature)}</li>`)
                          .join("")}
                      </ul>
                    </div>`
                  : ""
              }
              ${
                project.note
                  ? `<p class="project-note">${icon("info")}<span>${escapeHTML(project.note)}</span></p>`
                  : ""
              }
              <ul class="tech-tags" aria-label="Technologies used">
                ${(project.technologies || [])
                  .map((technology) => `<li>${escapeHTML(technology)}</li>`)
                  .join("")}
              </ul>
              ${actions ? `<div class="project-actions">${actions}</div>` : ""}
            </div>
          </article>`;
      })
      .join("");

    $$(".project-media img", grid).forEach((image) => {
      image.addEventListener("error", () => {
        const media = image.closest(".project-media");
        if (media) media.classList.add("is-missing");
        image.remove();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Certificates
     ------------------------------------------------------------------------ */

  function renderCertificates() {
    const grid = $("#certificates-grid");
    if (!grid) return;

    const visibleCertificates = (data.certificates || []).filter(
      (certificate) => certificate.visible !== false
    );

    grid.innerHTML = visibleCertificates
      .map((certificate, index) => {
        const url = safeUrl(certificate.url);
        const image = safeUrl(certificate.image);
        return `
          <article class="certificate-card reveal" style="--reveal-delay: ${index * 60}ms">
            <div class="certificate-card__top">
              <span class="certificate-mark">${icon("hackerrank")}</span>
              <span class="verified-pill">${icon("check")}${escapeHTML(certificate.status || "Verified")}</span>
            </div>
            ${
              image
                ? `<div class="certificate-media"><img src="${escapeHTML(image)}" alt="${escapeHTML(certificate.imageAlt || `${certificate.title} certificate`)}" loading="lazy" /></div>`
                : ""
            }
            <div class="certificate-card__body">
              <span class="certificate-platform">${escapeHTML(certificate.platform)}</span>
              <h3>${escapeHTML(certificate.title)}</h3>
              <p>Skill certificate · Individual credential</p>
            </div>
            ${
              url
                ? `
                  <a
                    class="certificate-link"
                    href="${escapeHTML(url)}"
                    ${externalAttrs(url)}
                    aria-label="${escapeHTML(externalLabel(`View Certificate: ${certificate.title}`, url))}"
                  >
                    View Certificate
                    ${icon("arrowUpRight")}
                  </a>`
                : `<span class="certificate-link certificate-link--muted">Credential verified</span>`
            }
          </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Achievements
     ------------------------------------------------------------------------ */

  function renderAchievements() {
    const grid = $("#achievements-grid");
    if (!grid) return;

    const visibleAchievements = (data.achievements || []).filter(
      (achievement) => achievement.visible !== false
    );

    grid.innerHTML = visibleAchievements
      .map((achievement, index) => {
        const url = safeUrl(achievement.url);
        const tone = ["purple", "blue", "green"].includes(achievement.tone)
          ? achievement.tone
          : "purple";
        const content = `
          <span class="achievement-card__glow" aria-hidden="true"></span>
          <div class="achievement-card__top">
            <span class="achievement-card__icon">${icon(achievement.icon || "star")}</span>
            ${url ? `<span class="achievement-card__arrow">${icon("arrowUpRight")}</span>` : ""}
          </div>
          <p class="achievement-card__value">
            ${escapeHTML(achievement.value)}
            ${achievement.suffix ? `<span>${escapeHTML(achievement.suffix)}</span>` : ""}
          </p>
          <h3>${escapeHTML(achievement.label)}</h3>
          <p class="achievement-card__description">${escapeHTML(achievement.description)}</p>`;

        if (!url) {
          return `
            <article class="achievement-card achievement-card--${tone} reveal" style="--reveal-delay: ${index * 65}ms">
              ${content}
            </article>`;
        }

        return `
          <a
            class="achievement-card achievement-card--${tone} reveal"
            style="--reveal-delay: ${index * 65}ms"
            href="${escapeHTML(url)}"
            ${externalAttrs(url)}
            aria-label="${escapeHTML(externalLabel(achievement.label, url))}"
          >
            ${content}
          </a>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Resumes
     ------------------------------------------------------------------------ */

  const fileAvailability = new Map();

  function getVisibleResumes() {
    return (data.resumeSection?.items || []).filter((resume) => resume.visible !== false);
  }

  function checkFileAvailability(url) {
    if (!url) return Promise.resolve(false);
    if (fileAvailability.has(url)) return fileAvailability.get(url);

    const request = (async () => {
      if (window.location.protocol === "file:") return true;

      try {
        const headResponse = await fetch(url, { method: "HEAD", cache: "no-store" });
        // Only a definite "not found" counts as unavailable. Network hiccups,
        // 5xx errors or blocked HEAD requests must never hide the resume.
        return !(headResponse.status === 404 || headResponse.status === 410);
      } catch (error) {
        return true;
      }
    })();

    fileAvailability.set(url, request);
    return request;
  }

  function renderResumes() {
    const grid = $("#resume-grid");
    const empty = $("#resume-empty");
    const description = $("#resume-description");
    if (!grid) return;

    if (data.resumeSection?.description && description) {
      description.textContent = data.resumeSection.description;
    }

    const resumes = getVisibleResumes();

    if (!resumes.length) {
      grid.innerHTML = "";
      grid.hidden = true;
      if (empty) empty.hidden = false;
      renderResumeOptions([]);
      return;
    }

    grid.hidden = false;
    if (empty) empty.hidden = true;

    grid.innerHTML = resumes
      .map(
        (resume, index) => `
          <article class="resume-card resume-card--${escapeHTML(resume.tone || "purple")} reveal" style="--reveal-delay: ${index * 70}ms">
            <div class="resume-card__top">
              <span class="resume-card__icon">${icon(resume.icon || "file")}</span>
              <span class="resume-card__type">${icon("file")}PDF</span>
            </div>
            <span class="resume-card__subtitle">${escapeHTML(resume.subtitle)}</span>
            <h3>${escapeHTML(resume.title)}</h3>
            <p>${escapeHTML(resume.description)}</p>
            <ul class="resume-tags" aria-label="Resume focus">
              ${(resume.tags || []).map((tag) => `<li>${escapeHTML(tag)}</li>`).join("")}
            </ul>
            <div class="resume-card__footer">
              <span class="file-status" data-resume-status="${escapeHTML(resume.id)}">
                <span class="file-status__dot" aria-hidden="true"></span>
                PDF ready
              </span>
              <a
                class="btn btn--secondary btn--small"
                data-resume-file="${escapeHTML(resume.file)}"
                href="${escapeHTML(safeUrl(resume.file))}"
                download="${escapeHTML(resume.downloadName || "")}"
              >
                ${icon("download")}
                Download PDF
              </a>
            </div>
          </article>`
      )
      .join("");

    renderResumeOptions(resumes);
    updateResumeAvailability(resumes);
  }

  function renderResumeOptions(resumes) {
    const options = $("#resume-options");
    if (!options) return;

    if (!resumes.length) {
      options.innerHTML =
        '<p class="resume-dialog__empty">No resume files are currently available.</p>';
      return;
    }

    options.innerHTML = resumes
      .map(
        (resume) => `
          <div class="resume-option">
            <span class="resume-option__icon resume-option__icon--${escapeHTML(resume.tone || "purple")}">
              ${icon(resume.icon || "file")}
            </span>
            <span class="resume-option__content">
              <strong>${escapeHTML(resume.title)}</strong>
              <span>${escapeHTML(resume.subtitle)}</span>
              <span class="file-status file-status--compact" data-resume-status="${escapeHTML(resume.id)}">
                <span class="file-status__dot" aria-hidden="true"></span>
                PDF ready
              </span>
            </span>
            <a
              class="btn btn--primary btn--small resume-option__action"
              data-resume-file="${escapeHTML(resume.file)}"
              href="${escapeHTML(safeUrl(resume.file))}"
              download="${escapeHTML(resume.downloadName || "")}"
            >
              ${icon("download")}
              Download
            </a>
          </div>`
      )
      .join("");
  }

  async function updateResumeAvailability(resumes) {
    await Promise.all(
      resumes.map(async (resume) => {
        const file = safeUrl(resume.file);
        const available = file ? await checkFileAvailability(file) : false;

        $$("[data-resume-file]").forEach((link) => {
          if (link.getAttribute("data-resume-file") !== resume.file) return;

          if (available) {
            link.setAttribute("href", file);
            link.removeAttribute("hidden");
            link.classList.remove("is-disabled");
          } else {
            link.removeAttribute("href");
            link.setAttribute("hidden", "");
            link.classList.add("is-disabled");
          }
        });

        $$("[data-resume-status]").forEach((status) => {
          if (status.getAttribute("data-resume-status") !== resume.id) return;
          status.classList.toggle("is-unavailable", !available);
          status.innerHTML = `
            <span class="file-status__dot" aria-hidden="true"></span>
            ${available ? "PDF ready" : "PDF unavailable"}`;
        });
      })
    );
  }

  let lastDialogTrigger = null;

  function openResumeDialog(trigger) {
    const dialog = $("#resume-dialog");
    if (!dialog) return;
    lastDialogTrigger = trigger || document.activeElement;

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
      document.body.classList.add("dialog-open");
      const firstLink = $("[data-resume-file]:not([hidden])", dialog);
      const fallback = $("[data-dialog-close]", dialog);
      const focusTarget = firstLink || fallback;
      if (focusTarget) {
        window.setTimeout(() => focusTarget.focus(), 80);
      }
    } else {
      window.location.hash = "#resume";
    }
  }

  function closeResumeDialog() {
    const dialog = $("#resume-dialog");
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    document.body.classList.remove("dialog-open");
    if (lastDialogTrigger && typeof lastDialogTrigger.focus === "function") {
      lastDialogTrigger.focus({ preventScroll: true });
    }
  }

  /* ------------------------------------------------------------------------
     Contact + footer
     ------------------------------------------------------------------------ */

  function renderContact() {
    const shell = $("#contact-shell");
    if (!shell) return;

    const contact = data.contact;
    const title = splitTitle(contact.heading);
    const email = data.personal.email;
    const phone = data.personal.phone;
    const phoneHref = data.personal.phoneHref;

    shell.innerHTML = `
      <span class="contact-shell__glow" aria-hidden="true"></span>
      <div class="contact__grid">
        <div class="contact__main">
          <p class="eyebrow"><span>07</span> Contact</p>
          <h2 class="section-title" id="contact-title">
            ${escapeHTML(title.lead)}
            <span class="text-gradient">${escapeHTML(title.accent)}</span>
          </h2>
          <p class="contact__copy">${escapeHTML(contact.description)}</p>
          <div class="contact__actions">
            <a class="btn btn--primary" href="mailto:${escapeHTML(email)}">
              ${icon("mail")}
              Email me
            </a>
            <a class="btn btn--secondary" href="tel:${escapeHTML(phoneHref)}">
              ${icon("phone")}
              Call me
            </a>
          </div>
          <div class="contact__availability">
            <span class="status-pill__dot" aria-hidden="true"></span>
            ${escapeHTML(contact.availability)}
          </div>
        </div>
        <div class="contact__panel">
          <p class="mini-label">Direct contact</p>
          <div class="contact-row contact-row--copy">
            <a class="contact-row__link" href="mailto:${escapeHTML(email)}">
              <span class="contact-row__icon">${icon("mail")}</span>
              <span class="contact-row__text">
                <span>Email</span>
                <strong>${escapeHTML(email)}</strong>
              </span>
            </a>
            <button
              class="copy-btn"
              type="button"
              data-copy="${escapeHTML(email)}"
              aria-label="Copy email address"
              title="Copy email address"
            >
              ${icon("copy")}
            </button>
          </div>
          <a class="contact-row" href="tel:${escapeHTML(phoneHref)}">
            <span class="contact-row__icon">${icon("phone")}</span>
            <span class="contact-row__text">
              <span>Phone</span>
              <strong>${escapeHTML(phone)}</strong>
            </span>
            ${icon("arrowUpRight", "contact-row__arrow")}
          </a>
          <div class="contact-row contact-row--static">
            <span class="contact-row__icon">${icon("mapPin")}</span>
            <span class="contact-row__text">
              <span>Location</span>
              <strong>${escapeHTML(data.personal.location)}</strong>
            </span>
          </div>
          <div class="contact__socials">
            <p class="mini-label">Social profiles</p>
            ${socialLinks("social-links--contact", true)}
          </div>
        </div>
      </div>`;
  }

  function renderFooter() {
    const top = $("#footer-top");
    if (!top) return;

    top.innerHTML = `
      <div class="footer__brand">
        <span class="brand__mark">${escapeHTML(data.personal.initials)}</span>
        <div>
          <p>${escapeHTML(data.personal.name)}</p>
          <span>${escapeHTML(data.footer.tagline)}</span>
        </div>
      </div>
      <nav class="footer__nav" aria-label="Footer navigation">
        <p class="footer__label">Quick links</p>
        <ul>
          ${(data.navigation || [])
            .map(
              (item) => `
                <li>
                  <a href="${escapeHTML(safeUrl(item.href))}">${escapeHTML(item.label)}</a>
                </li>`
            )
            .join("")}
        </ul>
      </nav>
      <div class="footer__socials">
        <p class="footer__label">Connect</p>
        ${socialLinks("social-links--footer", true)}
      </div>`;

    const year = $("#copyright-year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     Interactions
     ------------------------------------------------------------------------ */

  function hydrateStaticIcons() {
    $$("[data-icon]").forEach((element) => {
      element.innerHTML = icon(element.getAttribute("data-icon"));
      element.removeAttribute("data-icon");
    });
  }

  function initNavigation() {
    const toggle = $("#nav-toggle");
    const nav = $("#site-nav");
    const header = $("#site-header");
    if (!toggle || !nav || !header) return;

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      header.classList.remove("nav-open");
      document.body.classList.remove("nav-open");
    };

    const openMenu = () => {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close navigation menu");
      header.classList.add("nav-open");
      document.body.classList.add("nav-open");
    };

    toggle.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
      } else {
        openMenu();
      }
    });

    $$(".nav-link", nav).forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  function initScrollHandling() {
    const header = $("#site-header");
    const backToTop = $("#back-to-top");
    const navLinks = $$(".nav-link");
    const sections = $$("main section[id]");
    let ticking = false;

    const setActiveLink = (id) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const update = () => {
      const scrollY = window.scrollY;
      header?.classList.toggle("is-scrolled", scrollY > 14);
      backToTop?.classList.toggle("is-visible", scrollY > 620);

      if (sections.length) {
        const marker = scrollY + 150;
        let activeSection = sections[0].id;

        sections.forEach((section) => {
          if (section.offsetTop <= marker) activeSection = section.id;
        });

        const isAtBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4;

        if (isAtBottom) activeSection = sections[sections.length - 1].id;
        setActiveLink(activeSection);
      }

      ticking = false;
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();

    backToTop?.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    });
  }

  function initScrollProgress() {
    const bar = $("#scroll-progress");
    if (!bar) return;
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );
    window.addEventListener("resize", update);
    update();
  }

  let toastTimer = 0;
  function showToast(message) {
    let toast = $("#toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.append(toast);
    }
    toast.textContent = message;
    // force reflow so the transition restarts on repeated clicks
    void toast.offsetWidth;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }
      area.remove();
      return ok;
    }
  }

  function initCopyButtons() {
    document.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-copy]");
      if (!button) return;
      const ok = await copyText(button.getAttribute("data-copy"));
      if (ok) {
        button.classList.add("is-copied");
        button.innerHTML = icon("check");
        showToast("Email address copied");
        window.setTimeout(() => {
          button.classList.remove("is-copied");
          button.innerHTML = icon("copy");
        }, 1800);
      } else {
        showToast("Couldn't copy — please select the address manually");
      }
    });
  }

  function initRevealAnimations() {
    const elements = $$(".reveal");

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));
  }

  function initResumeDialog() {
    const dialog = $("#resume-dialog");
    if (!dialog) return;

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-resume-picker]");
      if (trigger) {
        event.preventDefault();
        openResumeDialog(trigger);
        return;
      }

      if (event.target.closest("[data-dialog-close]")) {
        closeResumeDialog();
        return;
      }

      if (event.target === dialog) {
        // The dialog element itself is the click target for its padding too,
        // so only close when the click landed outside its visible box.
        const box = dialog.getBoundingClientRect();
        const outside =
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom;
        if (outside) closeResumeDialog();
        return;
      }

      if (event.target.closest("[data-resume-file]")) {
        window.setTimeout(closeResumeDialog, 120);
      }
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
      if (lastDialogTrigger && typeof lastDialogTrigger.focus === "function") {
        lastDialogTrigger.focus({ preventScroll: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function init() {
    updateMetadata();
    renderBrand();
    renderNavigation();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderCertificates();
    renderAchievements();
    renderResumes();
    renderContact();
    renderFooter();
    hydrateStaticIcons();

    initNavigation();
    initScrollHandling();
    initResumeDialog();
    initScrollProgress();
    initCopyButtons();
    initRevealAnimations();
    injectStructuredData();

    document.documentElement.classList.add("is-ready");
  }

  try {
    init();
  } catch (error) {
    console.error("Portfolio failed to initialise:", error);
    $$(".reveal").forEach((element) => element.classList.add("is-visible"));
  }
})();
