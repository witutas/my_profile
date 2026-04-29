"use client";

import { useState, useEffect } from "react";
import { Home, Monitor, Trophy, GraduationCap, Info } from "lucide-react";
import { CONTENT } from "./components/content";
import { Lang } from "./components/types";
import PageHome from "./components/PageHome";
import PageProjects from "./components/PageProjects";
import PageAwards from "./components/PageAwards";
import PageEducation from "./components/PageEducation";

const NAV_ICONS = [Home, Monitor, Trophy, GraduationCap];
const NPAGES = 4;

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("th");
  const [page, setPage] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const c = CONTENT[lang];

  useEffect(() => { setMounted(true); }, []);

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
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Sarabun:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --indigo: #3730a3; --indigo-l: #6366f1; --indigo-pale: #eef2ff; --indigo-mid: #a5b4fc;
          --violet: #7c3aed; --violet-pale: #f5f3ff;
          --s900: #0f172a; --s700: #334155; --s500: #64748b; --s300: #cbd5e1; --s100: #f1f5f9;
          --white: #fff; --gold: #b45309; --gold-pale: #fffbeb; --bg: #f8f9fc;
          --serif: 'DM Serif Display', Georgia, serif;
          --sans: 'DM Sans', system-ui, sans-serif;
          --thai: 'Sarabun', system-ui, sans-serif;
        }

        html, body { height: 100%; overflow: hidden; }
        body { background: var(--bg); color: var(--s900); }
        .portfolio-wrap { display: flex; height: 100vh; overflow: hidden; font-family: var(--sans); }
        .portfolio-wrap.lang-th { font-family: var(--thai); }

        /* ── SIDEBAR ── */
        .sidebar {
          position: fixed; left: 0; top: 0; bottom: 0; z-index: 200;
          width: 48px; background: var(--white); border-right: 0.5px solid var(--s300);
          display: flex; flex-direction: column; align-items: center;
          padding: 16px 0; gap: 6px; overflow: hidden;
          transition: width 0.3s cubic-bezier(.4,0,.2,1);
        }
        .sidebar.open { width: 200px; }
        .sidebar.open .nav-label { opacity: 1; transform: translateX(0); }
        .sb-logo {
          width: 32px; height: 32px; border-radius: 10px;
          background: var(--indigo-pale); border: 0.5px solid var(--indigo-mid);
          display: flex; align-items: center; justify-content: center;
          font-family: var(--serif); font-size: 13px; color: var(--indigo);
          flex-shrink: 0; margin-bottom: 10px;
        }
        .nav-item {
          width: 100%; display: flex; align-items: center; gap: 12px;
          padding: 10px 8px; border-radius: 10px; cursor: pointer;
          border: none; background: transparent; color: var(--s500);
          font-size: 13px; font-weight: 500; white-space: nowrap; flex-shrink: 0;
          transition: background 0.15s, color 0.15s; font-family: inherit;
        }
        .nav-item:hover, .nav-item.active { background: var(--indigo-pale); color: var(--indigo); }
        .nav-icon { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .nav-label { opacity: 0; transform: translateX(-8px); transition: opacity 0.2s, transform 0.25s; }
        .sb-hint { margin-top: auto; font-size: 10px; color: var(--s300); display: flex; align-items: center; gap: 4px; padding: 8px; white-space: nowrap; }

        /* ── MAIN ── */
        .main { margin-left: 48px; flex: 1; height: 100vh; overflow: hidden; }

        /* ── TOPBAR ── */
        .topbar {
          position: sticky; top: 0; z-index: 10;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 1.25rem; height: 56px;
          background: rgba(248,249,252,0.92); backdrop-filter: blur(16px);
          border-bottom: 0.5px solid var(--s300); gap: 8px;
        }
        .topbar-title { font-family: var(--serif); font-size: 16px; color: var(--indigo); letter-spacing: -0.3px; flex-shrink: 0; }
        .topbar-nav { display: flex; gap: 3px; flex: 1; justify-content: center; }
        .tbn {
          padding: 6px 13px; border-radius: 8px; border: none;
          background: transparent; font-size: 12px; font-weight: 500;
          color: var(--s500); cursor: pointer; transition: all 0.15s;
          letter-spacing: 0.3px; font-family: inherit; white-space: nowrap;
        }
        .tbn:hover, .tbn.active { background: var(--indigo-pale); color: var(--indigo); }

        /* ── LANG SWITCHER ── */
        .lang-sw { display: flex; align-items: center; background: var(--s100); border-radius: 8px; padding: 3px; border: 0.5px solid var(--s300); flex-shrink: 0; }
        .lang-btn { padding: 4px 11px; border-radius: 6px; border: none; cursor: pointer; font-size: 11px; font-weight: 700; letter-spacing: 0.8px; background: transparent; color: var(--s500); transition: all 0.18s; font-family: inherit; }
        .lang-btn.active { background: var(--white); color: var(--indigo); box-shadow: 0 1px 4px rgba(0,0,0,0.1); }

        /* ── PAGES ── */
        .pages-container { display: flex; width: 400%; height: calc(100vh - 56px); transition: transform 0.45s cubic-bezier(.4,0,.2,1); }
        .page { width: 25%; height: 100%; overflow-y: auto; overflow-x: hidden; flex-shrink: 0; scrollbar-width: thin; scrollbar-color: var(--s300) transparent; position: relative; }
        .page::-webkit-scrollbar { width: 4px; }
        .page::-webkit-scrollbar-thumb { background: var(--s300); border-radius: 2px; }

        /* ── SHARED INNER ── */
        .inner { padding: 48px 2rem 0; max-width: 860px; margin: 0 auto; position: relative; }
        .sec-label { font-size: 10px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: var(--indigo-l); margin-bottom: 10px; }
        .sec-title { font-family: var(--serif); font-size: clamp(26px, 4vw, 42px); letter-spacing: -1px; color: var(--s900); line-height: 1.1; margin-bottom: 36px; }

        /* ── ORB DECORATIONS ── */
        .orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(60px); }
        .orb-1 { width: 300px; height: 300px; background: radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%); top: -60px; right: -60px; }
        .orb-2 { width: 200px; height: 200px; background: radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%); bottom: 100px; left: -40px; }
        .orb-edu-1 { width: 280px; height: 280px; background: radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%); top: -40px; right: -40px; }
        .orb-edu-2 { width: 200px; height: 200px; background: radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%); bottom: 200px; left: -60px; }
        .dark-orb { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(80px); }
        .dark-orb-1 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%); top: -100px; right: -100px; }
        .dark-orb-2 { width: 300px; height: 300px; background: radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%); bottom: 0; left: -80px; }

        /* ── HERO ── */
        .hero-eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: var(--indigo-l); background: var(--indigo-pale); border: 0.5px solid var(--indigo-mid); padding: 5px 14px; border-radius: 100px; margin-bottom: 22px; width: fit-content; }
        .eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 6px #22c55e; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(0.85)} }
        .hero-h1 { font-family: var(--serif); font-size: clamp(38px, 6.5vw, 72px); line-height: 1.02; letter-spacing: -2.5px; color: var(--s900); margin-bottom: 18px; }
        .hero-h1 span { color: var(--indigo-l); font-style: italic; }
        .hero-deco { display: flex; gap: 8px; margin-bottom: 28px; }
        .deco-line { height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--indigo-l), var(--violet)); animation: expandLine 1s ease forwards; }
        .deco-line { width: 72px; }
        .deco-line-2 { width: 24px; opacity: 0.4; }
        @keyframes expandLine { from{width:0} }
        .role-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
        .role-pill { background: var(--white); border: 0.5px solid var(--s300); border-radius: 100px; padding: 5px 14px; font-size: 12px; font-weight: 500; color: var(--s700); display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s; }
        .role-pill:hover { border-color: var(--indigo-mid); background: var(--indigo-pale); }
        .hero-bio { font-size: 17px; color: var(--s700); line-height: 1.8; max-width: 600px; margin-bottom: 32px; font-weight: 300; }
        .hero-bio strong { font-weight: 500; color: var(--s900); }
        .contacts { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 40px; }
        .cc { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--s700); text-decoration: none; background: var(--white); border: 0.5px solid var(--s300); border-radius: 10px; padding: 9px 16px; font-weight: 500; transition: all 0.2s; }
        .cc:hover { border-color: var(--indigo-mid); background: var(--indigo-pale); color: var(--indigo); transform: translateY(-1px); }

        /* ── BENTO ── */
        .bento { display: grid; grid-template-columns: repeat(12, 1fr); gap: 14px; margin-bottom: 8px; }
        .bc { background: var(--white); border: 0.5px solid var(--s300); border-radius: 20px; padding: 24px; position: relative; overflow: hidden; transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s; }
        .bc:hover { border-color: var(--indigo-mid); transform: translateY(-3px); box-shadow: 0 12px 32px rgba(99,102,241,0.1); }
        .bc-1 { grid-column: span 7; }
        .bc-2 { grid-column: span 5; }
        .bc-3 { grid-column: span 12; background: linear-gradient(135deg,#0f172a,#1e1b4b); border-color: #312e81; }
        .bc-shine { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 60%); pointer-events: none; }
        .bc-shine-dark { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(165,180,252,0.05) 0%, transparent 60%); pointer-events: none; }
        .c-org { font-size: 10px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: var(--indigo-l); margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }
        .c-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--indigo-l); flex-shrink: 0; }
        .c-title { font-family: var(--serif); font-size: 20px; color: var(--s900); margin-bottom: 8px; line-height: 1.2; letter-spacing: -0.4px; }
        .c-desc { font-size: 13px; color: var(--s500); line-height: 1.65; margin-bottom: 14px; }
        .tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .tag { font-size: 10px; font-weight: 600; padding: 3px 10px; border-radius: 100px; border: 0.5px solid; letter-spacing: 0.3px; }
        .ti { background: var(--indigo-pale); color: var(--indigo); border-color: var(--indigo-mid); }
        .tv { background: var(--violet-pale); color: var(--violet); border-color: #c4b5fd; }
        .tg { background: #f0fdf4; color: #15803d; border-color: #86efac; }
        .tgo { background: var(--gold-pale); color: var(--gold); border-color: #fcd34d; }
        .td { background: rgba(99,102,241,0.15); color: #a5b4fc; border-color: #4338ca; }
        .c-ico { position: absolute; right: 16px; top: 16px; width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
        .metrics { display: flex; gap: 20px; margin-top: 14px; padding-top: 14px; border-top: 0.5px solid var(--s100); }
        .mv { font-size: 18px; font-weight: 600; color: var(--s900); }
        .ml { font-size: 10px; color: var(--s500); }

        /* ── AWARDS ── */
        .award-slider { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 12px; padding: 4px 2rem 20px; scrollbar-width: none; cursor: grab; }
        .award-slider::-webkit-scrollbar { display: none; }
        .award-slider:active { cursor: grabbing; }
        .acard { flex: 0 0 272px; scroll-snap-align: start; background: #1e293b; border: 0.5px solid #334155; border-radius: 20px; overflow: hidden; transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s; }
        .acard:hover { border-color: var(--indigo-mid); transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.3); }
        .aimg { width: 100%; height: 178px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
        .aimg-ph { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; position: relative; }
        .aimg-num { font-family: var(--serif); font-size: 54px; color: var(--indigo-l); opacity: 0.18; position: absolute; right: 8px; top: 50%; transform: translateY(-50%); letter-spacing: -3px; }
        .aimg-ico { width: 46px; height: 46px; border-radius: 14px; background: rgba(255,255,255,0.07); display: flex; align-items: center; justify-content: center; border: 0.5px solid rgba(165,180,252,0.25); position: relative; z-index: 1; }
        .aimg-glow { position: absolute; inset: 0; pointer-events: none; }
        .abadge { position: absolute; top: 10px; left: 10px; background: rgba(30,41,59,0.9); border: 0.5px solid #4338ca; border-radius: 100px; padding: 3px 9px; font-size: 9px; font-weight: 600; color: #a5b4fc; letter-spacing: 0.5px; text-transform: uppercase; backdrop-filter: blur(4px); }
        .abody { padding: 14px 16px; }
        .ayear { font-size: 10px; font-weight: 600; letter-spacing: 1.8px; text-transform: uppercase; color: #818cf8; margin-bottom: 5px; }
        .atitle { font-weight: 600; font-size: 13px; color: #f1f5f9; line-height: 1.3; margin-bottom: 5px; }
        .adetail { font-size: 11px; color: #94a3b8; line-height: 1.55; }
        .slbtn { width: 32px; height: 32px; border-radius: 50%; border: 0.5px solid #334155; background: #1e293b; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; color: #94a3b8; }
        .slbtn:hover { background: #312e81; border-color: var(--indigo-mid); color: #a5b4fc; }

        /* ── DARK PAGE LABELS ── */
        .sl-label { font-size: 10px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: var(--indigo-mid); margin-bottom: 10px; }
        .sl-title { font-family: var(--serif); font-size: clamp(26px, 4vw, 42px); letter-spacing: -1px; color: #fff; line-height: 1.1; margin-bottom: 32px; }

        /* ── TIMELINE (Education) ── */
        .timeline { display: flex; flex-direction: column; gap: 0; position: relative; }
        .tl-item { display: flex; gap: 20px; position: relative; padding-bottom: 28px; }
        .tl-item-first .tl-card { border-color: #6366f1 !important; }
        .tl-line { position: absolute; left: 19px; top: 48px; bottom: 0; width: 2px; border-left: 2px dashed; }
        .tl-badge {
          width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-family: var(--serif); font-size: 11px; font-weight: 600; color: #fff;
          position: relative; z-index: 1; margin-top: 4px;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .tl-item:hover .tl-badge { transform: scale(1.08); }
        .tl-badge-text { position: relative; z-index: 1; font-size: 10px; font-weight: 700; letter-spacing: 0.5px; }
        .tl-badge-pulse {
          position: absolute; inset: -4px; border-radius: 16px;
          animation: ringPulse 2.5s infinite;
          opacity: 0.4;
        }
        @keyframes ringPulse { 0%,100%{transform:scale(1);opacity:0.4} 50%{transform:scale(1.25);opacity:0} }
        .tl-card {
          flex: 1; background: var(--white); border: 0.5px solid var(--s300);
          border-radius: 16px; padding: 18px 20px; transition: all 0.25s;
        }
        .tl-card:hover { border-color: var(--indigo-mid); transform: translateX(4px); box-shadow: 0 4px 20px rgba(99,102,241,0.08); }
        .tl-card-featured { position: relative; overflow: hidden; }
        .tl-card-glow { position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, #6366f1, #7c3aed, #a5b4fc); }
        .tl-card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 10px; }
        .tl-level-badge { display: inline-flex; font-size: 10px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; padding: 3px 9px; border-radius: 100px; margin-bottom: 6px; }
        .tl-inst { font-weight: 600; font-size: 15px; color: var(--s900); line-height: 1.3; margin-bottom: 3px; }
        .tl-inst-featured { font-size: 16px; color: var(--indigo); }
        .tl-deg { font-size: 13px; color: var(--s500); }
        .tl-deg strong { color: var(--s700); font-weight: 600; }
        .tl-period { font-size: 11px; font-weight: 600; white-space: nowrap; flex-shrink: 0; letter-spacing: 0.5px; }
        .tl-footer { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-top: 8px; border-top: 0.5px solid var(--s100); }
        .tl-det { font-size: 11px; color: var(--s500); }
        .tl-status-live { display: inline-flex; align-items: center; gap: 5px; font-size: 10px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: #15803d; }
        .live-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 6px #22c55e; animation: pulse 2s infinite; }

        /* ── SKILLS ── */
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px; }
        .skill-chip { background: var(--white); border: 0.5px solid var(--s300); border-radius: 12px; padding: 12px 14px; text-align: center; transition: all 0.2s; cursor: default; }
        .skill-chip:hover { border-color: var(--indigo-mid); background: var(--indigo-pale); transform: translateY(-2px); }
        .sk-icon { font-size: 20px; margin-bottom: 5px; }
        .sk-name { font-size: 12px; font-weight: 600; color: var(--s700); }
        .sk-type { font-size: 10px; color: var(--s500); }

        /* ── RESPONSIVE ── */
        @media (max-width: 640px) {
          .bc-1, .bc-2, .bc-3 { grid-column: span 12 !important; }
          .topbar-nav { display: none; }
          .tl-card-top { flex-direction: column; }
          .hero-h1 { font-size: 38px; letter-spacing: -1.5px; }
          .topbar { padding: 0 0.75rem; }
          .inner { padding: 32px 1.25rem 0; }
        }
      `}</style>

      <div className={`portfolio-wrap${lang === "th" ? " lang-th" : ""}`}>
        {/* ── SIDEBAR ── */}
        <div
          className={`sidebar${sidebarOpen ? " open" : ""}`}
          onMouseEnter={() => setSidebarOpen(true)}
          onMouseLeave={() => setSidebarOpen(false)}
        >
          <div className="sb-logo">WT</div>
          {NAV_ICONS.map((Icon, i) => (
            <button key={i} className={`nav-item${page === i ? " active" : ""}`} onClick={() => goPage(i)}>
              <span className="nav-icon"><Icon size={16} /></span>
              <span className="nav-label">{c.nav[i]}</span>
            </button>
          ))}
          <div className="sb-hint">
            <Info size={10} />
            <span className="nav-label" style={{ opacity: 1, transform: "none", fontSize: 10, color: "var(--s300)" }}>
              hover to expand
            </span>
          </div>
        </div>

        {/* ── MAIN ── */}
        <div className="main">
          {/* TOPBAR */}
          <div className="topbar">
            <span className="topbar-title">Witutas Thinphrabat</span>
            <div className="topbar-nav">
              {c.nav.map((n, i) => (
                <button key={i} className={`tbn${page === i ? " active" : ""}`} onClick={() => goPage(i)}>{n}</button>
              ))}
            </div>
            <div className="lang-sw">
              <button className={`lang-btn${lang === "th" ? " active" : ""}`} onClick={() => setLang("th")}>TH</button>
              <button className={`lang-btn${lang === "en" ? " active" : ""}`} onClick={() => setLang("en")}>EN</button>
            </div>
          </div>

          {/* PAGES */}
          <div className="pages-container" style={{ transform: `translateX(-${page * 25}%)` }}>
            <PageHome lang={lang} page={page} goPage={goPage} />
            <PageProjects lang={lang} page={page} goPage={goPage} />
            <PageAwards lang={lang} page={page} goPage={goPage} />
            <PageEducation lang={lang} page={page} goPage={goPage} />
          </div>
        </div>
      </div>
    </>
  );
}
