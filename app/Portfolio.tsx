"use client";

import { useState, useEffect } from "react";
import { Home, Monitor, Trophy, GraduationCap, ChevronRight } from "lucide-react";
import { CONTENT } from "./components/content";
import { Lang } from "./components/types";
import PageHome from "./components/PageHome";
import PageProjects from "./components/PageProjects";
import PageAwards from "./components/PageAwards";
import PageEducation from "./components/PageEducation";

const NAV_ICONS = [Home, Monitor, Trophy, GraduationCap];
const PAGE_HASHES = ["#home", "#projects", "#awards", "#education"];
const NPAGES = 4;

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("th");
  const [page, setPage] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const c = CONTENT[lang];

  /* ── Restore page from URL hash on mount ── */
  useEffect(() => {
    const hash = window.location.hash;
    const idx = PAGE_HASHES.indexOf(hash);
    if (idx >= 0) setPage(idx);

    /* Restore lang from localStorage */
    const savedLang = localStorage.getItem("portfolio-lang") as Lang | null;
    if (savedLang === "en" || savedLang === "th") setLang(savedLang);

    setMounted(true);
  }, []);

  /* ── Sync URL hash when page changes ── */
  useEffect(() => {
    if (!mounted) return;
    window.location.hash = PAGE_HASHES[page];
  }, [page, mounted]);

  /* ── Save lang preference ── */
  const switchLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("portfolio-lang", l);
  };

  /* ── Keyboard navigation ── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setPage((p) => Math.min(p + 1, NPAGES - 1));
      if (e.key === "ArrowLeft") setPage((p) => Math.max(p - 1, 0));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const goPage = (n: number) => {
    setPage(n);
    setSidebarOpen(false);
  };

  if (!mounted) return null;

  return (
    <>
      <link rel="stylesheet" href="/globals.css" />
      <div className={`portfolio-root${lang === "th" ? " lang-th" : ""}`}>

        {/* ── SIDEBAR ── */}
        <div
          className={`sidebar${sidebarOpen ? " open" : ""}`}
          onMouseEnter={() => setSidebarOpen(true)}
          onMouseLeave={() => setSidebarOpen(false)}
        >
          <div className="sb-logo">WT</div>

          {NAV_ICONS.map((Icon, i) => (
            <button
              key={i}
              className={`nav-item${page === i ? " active" : ""}`}
              onClick={() => goPage(i)}
            >
              <span className="nav-icon-wrap"><Icon size={16} /></span>
              <span className="nav-label">{c.nav[i]}</span>
            </button>
          ))}

          <div className="sb-hint">
            <ChevronRight size={10} color="var(--s300)" />
            <span className="sb-hint-text">hover to expand</span>
          </div>
        </div>

        {/* ── MAIN ── */}
        <div className="main">

          {/* TOPBAR */}
          <div className="topbar">
            <span className="topbar-title">Witutas Thinphrabat</span>

            <nav className="topbar-nav">
              {c.nav.map((n, i) => (
                <button
                  key={i}
                  className={`tbn${page === i ? " active" : ""}`}
                  onClick={() => goPage(i)}
                >
                  {n}
                </button>
              ))}
            </nav>

            <div className="lang-sw">
              <button className={`lang-btn${lang === "th" ? " active" : ""}`} onClick={() => switchLang("th")}>TH</button>
              <button className={`lang-btn${lang === "en" ? " active" : ""}`} onClick={() => switchLang("en")}>EN</button>
            </div>
          </div>

          {/* PAGES */}
          <div className="pages-wrap">
            <div className="pages-track" style={{ transform: `translateX(-${page * 25}%)` }}>
              <PageHome     lang={lang} page={page} goPage={goPage} />
              <PageProjects lang={lang} page={page} goPage={goPage} />
              <PageAwards   lang={lang} page={page} goPage={goPage} />
              <PageEducation lang={lang} page={page} goPage={goPage} />
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
