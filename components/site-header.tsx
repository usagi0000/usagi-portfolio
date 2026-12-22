"use client";

import Link from "next/link";
import { useEffect } from "react";

import { useLanguage } from "@/components/language-provider";

const COPY = {
  en: {
    backTop: "Z.Sarra, back to top",
    navAria: "Primary navigation",
    nav: ["Experience", "Education & Learning", "Projects", "Skills", "Contact"],
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    themeTitle: "Switch theme",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    langAria: "Switch language between French and English",
  },
  fr: {
    backTop: "Z.Sarra, retour en haut",
    navAria: "Navigation principale",
    nav: ["Expérience", "Éducation & Apprentissage", "Projets", "Compétences", "Contact"],
    themeLight: "Passer au thème clair",
    themeDark: "Passer au thème sombre",
    themeTitle: "Changer de thème",
    menuOpen: "Ouvrir le menu de navigation",
    menuClose: "Fermer le menu de navigation",
    langAria: "Changer la langue entre le français et l’anglais",
  },
} as const;

export function SiteHeader({ base = "" }: { base?: string }) {
  const { lang, toggleLang } = useLanguage();
  const copy = COPY[lang];
  const links = [
    `${base}#experience`,
    `${base}#education`,
    `${base}#projects`,
    `${base}#skills`,
  ];

  useEffect(() => {
    const root = document.documentElement;
    const themeButton = document.querySelector(".theme-toggle");
    const label = themeButton?.querySelector("span");
    const syncThemeButton = () => {
      const isDark = root.dataset.theme === "dark";
      themeButton?.setAttribute("aria-pressed", String(isDark));
      themeButton?.setAttribute(
        "aria-label",
        isDark ? copy.themeLight : copy.themeDark,
      );
      themeButton?.setAttribute("title", copy.themeTitle);
      if (label) label.textContent = isDark ? "\u2600" : "\u263E";
    };
    syncThemeButton();
    const onTheme = () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("usagi-theme", next);
      } catch {
        /* storage unavailable */
      }
      syncThemeButton();
    };
    themeButton?.addEventListener("click", onTheme);

    const menuButton = document.getElementById("menu-toggle");
    const primaryNav = document.getElementById("primary-nav");
    const menuLabel = menuButton?.querySelector("span");
    const onMenu = () => {
      const isOpen = menuButton?.getAttribute("aria-expanded") === "true";
      menuButton?.setAttribute("aria-expanded", String(!isOpen));
      menuButton?.setAttribute(
        "aria-label",
        isOpen ? copy.menuOpen : copy.menuClose,
      );
      if (menuLabel) menuLabel.textContent = isOpen ? "\u2630" : "\u00D7";
      primaryNav?.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    };
    const onNavClick = (event: Event) => {
      if ((event.target as HTMLElement).closest("a")) {
        primaryNav?.classList.remove("is-open");
        document.body.classList.remove("menu-open");
        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", copy.menuOpen);
        if (menuLabel) menuLabel.textContent = "\u2630";
      }
    };
    menuButton?.addEventListener("click", onMenu);
    primaryNav?.addEventListener("click", onNavClick);
    return () => {
      themeButton?.removeEventListener("click", onTheme);
      menuButton?.removeEventListener("click", onMenu);
      primaryNav?.removeEventListener("click", onNavClick);
      document.body.classList.remove("menu-open");
    };
  }, [copy]);

  return (
<header className="site-header" id="up">
<div className="nav-wrap">
<Link aria-label={copy.backTop} className="wordmark" href={`${base}#up`}>
<span aria-hidden="true" className="brand-flower">✿</span>
<span>Z.Sarra</span>
</Link>
<nav aria-label={copy.navAria} className="nav-links" id="primary-nav">
{links.map((href, i) => <Link href={href} key={href}>{copy.nav[i]}</Link>)}
<Link className="nav-contact" href={`${base}#foot`}>{copy.nav[4]}</Link>
</nav>
<div className="nav-actions">
<button aria-label={copy.langAria} className="lang-toggle" id="lang-toggle" onClick={toggleLang} title={copy.langAria} type="button"><span className={lang === "fr" ? "is-active" : ""}>FR</span><span aria-hidden="true">/</span><span className={lang === "en" ? "is-active" : ""}>ENG</span></button>
<button aria-label={copy.themeLight} aria-pressed="true" className="theme-toggle" id="theme-toggle" title={copy.themeTitle} type="button"><span aria-hidden="true">☀</span></button>
<button aria-controls="primary-nav" aria-expanded="false" aria-label={copy.menuOpen} className="menu-toggle" id="menu-toggle" type="button"><span aria-hidden="true">☰</span></button>
</div>
</div>
</header>
  );
}
