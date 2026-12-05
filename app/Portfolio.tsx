"use client";

import { useState, useEffect, useCallback } from "react";
import { Moon, Sun } from "lucide-react";
import { CONTENT, PAGE_COUNT } from "./components/content";
import { Lang } from "./components/types";
import PageHome from "./components/PageHome";
import PageExperience from "./components/PageExperience";
import PageProjects from "./components/PageProjects";
import PageAwards from "./components/PageAwards";
import PageEducation from "./components/PageEducation";
import PageSkills from "./components/PageSkills";
import PageContact from "./components/PageContact";
import Starfield from "./components/Starfield";
import Cube3D from "./components/Cube3D";

type Theme = "light" | "dark";
const IDS = ["profile", "experience", "projects", "awards", "education", "skills", "contact"];

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("th");
  const [theme, setTheme] = useState<Theme>("dark");
  const [chapter, setChapter] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const c = CONTENT[lang];

  /* ── Restore language + theme (the theme attribute is already set by the inline script in layout) ── */
  useEffect(() => {
    let savedLang: string | null = null;
    try { savedLang = localStorage.getItem("portfolio-lang"); } catch { /* storage unavailable */ }
    const t = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from browser-only state
    setTheme(t);
    if (savedLang === "en" || savedLang === "th") setLang(savedLang);
    const timer = window.setTimeout(() => setLoaded(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const switchLang = (l: Lang) => {
    setLang(l);
    try { localStorage.setItem("portfolio-lang", l); } catch { /* storage unavailable */ }
  };

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch { /* storage unavailable */ }
  };

  /* ── Track the active chapter and overall progress while scrolling ── */
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let idx = 0;
      document.querySelectorAll<HTMLElement>("section[data-chapter]").forEach((el, i) => {
        if (el.getBoundingClientRect().top <= mid) idx = i;
      });
      setChapter(idx);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* ── Reveal-on-scroll for headings, panels and text ── */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll(".reveal, .display").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  /* ── Keep the hash in sync so chapters can be linked ── */
  useEffect(() => {
    if (!loaded) return;
    window.history.replaceState(null, "", `#${IDS[chapter]}`);
  }, [chapter, loaded]);

  const goPage = useCallback((n: number) => {
    const i = Math.max(0, Math.min(PAGE_COUNT - 1, n));
    document.getElementById(IDS[i])?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  /* Arrow keys / PageUp / PageDown jump between chapters */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, [role=slider]")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); goPage(chapter + 1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); goPage(chapter - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chapter, goPage]);

  const pageProps = { lang, page: chapter, goPage };

  return (
    <div className="site" data-chapter={chapter}>
      {/* ── LOADER ── */}
      <div className={`loader${loaded ? " done" : ""}`} aria-hidden={loaded}>
        <div className="loader-cube"><div className="mini-cube"><i /><i /><i /><i /><i /><i /></div></div>
        <span>{c.loading}</span>
      </div>

      {/* ── CINEMA (fixed background) ── */}
      <div className="cinema" aria-hidden>
        <div className="cinema-glow" />
        <Starfield theme={theme} />
        <div className="vignette" />
        <div className="grain" />
      </div>

      {/* ── 3D CUBE (fixed, follows the chapters) ── */}
      <div className="cube-dock">
        <Cube3D c={c} lang={lang} chapter={chapter} onSelect={goPage} />
      </div>

      {/* ── TOP BAR ── */}
      <header className="topbar">
        <button className="identity" onClick={() => goPage(0)} aria-label="Back to top">
          <svg viewBox="0 0 42 42" aria-hidden>
            <path d="M21 4 36 12.5v17L21 38 6 29.5v-17Z" />
            <path d="M6 12.5 21 21l15-8.5M21 21v17" />
          </svg>
          <span>WITUTAS<small>THINPHRABAT · PORTFOLIO</small></span>
        </button>

        <nav className="toplinks" aria-label="Primary">
          <button className="text-link" onClick={() => goPage(1)}>{c.chapters[1]}</button>
          <button className="text-link" onClick={() => goPage(2)}>{c.chapters[2]}</button>
          <button className="text-link" onClick={() => goPage(6)}>{c.chapters[6]} <span>↗</span></button>
        </nav>

        <div className="header-actions">
          <span className="live-tag"><i />{c.available.toUpperCase()}</span>
          <div className="lang-sw" role="group" aria-label="Language">
            <button className={lang === "th" ? "active" : ""} onClick={() => switchLang("th")}>TH</button>
            <span>/</span>
            <button className={lang === "en" ? "active" : ""} onClick={() => switchLang("en")}>EN</button>
          </div>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? c.themeLight : c.themeDark}
            title={theme === "dark" ? c.themeLight : c.themeDark}
          >
            <span className="theme-icon">{theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}</span>
            <span className="theme-label">{theme === "dark" ? c.themeLight : c.themeDark}</span>
          </button>
        </div>
      </header>

      {/* ── CHAPTERS ── */}
      <main className="journey">
        <PageHome {...pageProps} />
        <PageExperience {...pageProps} />
        <PageProjects {...pageProps} />
        <PageAwards {...pageProps} />
        <PageEducation {...pageProps} />
        <PageSkills {...pageProps} />
        <PageContact {...pageProps} />
      </main>

      {/* ── BOTTOM HUD ── */}
      <footer className="hud">
        <div className="travel-hint"><span className="scroll-mouse" /><span>{c.scrollHint}</span></div>
        <nav className="chapter-nav" aria-label="Chapters">
          <div className="route-track"><div className="route-progress" style={{ width: `${progress * 100}%` }} /></div>
          {c.chapters.map((name, i) => (
            <button key={name} onClick={() => goPage(i)} aria-current={chapter === i ? "step" : undefined} className={chapter === i ? "active" : ""}>
              <b>{String(i + 1).padStart(2, "0")}</b><span>{name}</span>
            </button>
          ))}
        </nav>
        <div className="hud-count"><b>{String(chapter + 1).padStart(2, "0")}</b> / {String(PAGE_COUNT).padStart(2, "0")}</div>
      </footer>
    </div>
  );
}
