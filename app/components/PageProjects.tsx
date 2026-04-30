"use client";
import { BarChart3, Leaf, Link, Code2, Cpu, Sprout, ExternalLink } from "lucide-react";
import { CONTENT } from "./content";
import { PageFooter } from "./Shared";
import { PageProps } from "./types";

const PROJ_ICONS = [BarChart3, BarChart3, Link, Code2, Cpu, Sprout];
const PROJ_ICON_BG = ["#eef2ff", "#eef2ff", "rgba(99,102,241,0.15)", "#f5f3ff", "#f0fdf4", "#fffbeb"];
const PROJ_ICON_COLOR = ["#6366f1", "#6366f1", "#a5b4fc", "#7c3aed", "#15803d", "#b45309"];

const PROJ_TAGS: string[][] = [
  ["Web Scraping", "Power BI", "Python", "MIS"],
  ["Pandas", "NetworkX", "Streamlit", "Data Science"],
  ["ICP", "Blockchain", "AI", "Web 3.0"],
  ["Next.js", "Figma", "TypeScript", "Team"],
  ["YOLOv8", "ESP32", "Firebase", "IoT"],
  ["Blockchain", "Token", "Web 3.0", "Green"],
];

const TAG_CLASS = ["ti", "ti", "td", "tv", "tg", "tc", "tgo"];

export default function PageProjects({ lang, page, goPage }: PageProps) {
  const c = CONTENT[lang];
  const isDark = (i: number) => i === 2;

  return (
    <div className="page">
      <div className="inner">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <p className="sec-label">{c.secProj}</p>
        <h2 className="sec-title">{c.projTitle}</h2>

        <div className="proj-grid">
          {c.proj.map((p, i) => {
            const Icon = PROJ_ICONS[i] ?? BarChart3;
            const dark = isDark(i);
            const tags = PROJ_TAGS[i] ?? [];
            const tagClasses = ["ti", "ti", "td", "tv", "tg", "tc"];
            const isFeatured = i === 0;

            return (
              <div key={i} className={`proj-card${isFeatured ? " featured" : ""}${dark ? " dark" : ""}`}>
                <div className={dark ? "proj-card-shine" : "proj-card-shine"} />
                <div className="proj-card-shimmer" />

                <div
                  className="proj-icon"
                  style={{ background: PROJ_ICON_BG[i], border: dark ? "0.5px solid #4338ca" : "none" }}
                >
                  <Icon size={17} color={PROJ_ICON_COLOR[i]} />
                </div>

                <div className={`proj-org${dark ? " proj-org-dark" : ""}`}>
                  <span className="proj-dot" style={{ background: dark ? "#a5b4fc" : "var(--indigo-l)" }} />
                  {p.org}
                </div>

                <div className={`proj-title${dark ? " proj-title-dark" : ""}${isFeatured ? " proj-title-lg" : ""}`}>
                  {p.title}
                </div>

                <p
                  className={`proj-desc${dark ? " proj-desc-dark" : ""}`}
                  dangerouslySetInnerHTML={{ __html: p.desc }}
                />

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <div className="proj-tags">
                    {tags.map((t, j) => (
                      <span key={j} className={`tag ${tagClasses[j] ?? "ti"}`}>{t}</span>
                    ))}
                  </div>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="proj-link">
                      <ExternalLink size={11} />{p.linkLabel ?? "Link"}
                    </a>
                  )}
                </div>

                {isFeatured && p.m1 && (
                  <div className="proj-metrics">
                    <div><div className="metric-val">{p.m1}</div><div className="metric-lbl">{p.ml1}</div></div>
                    <div><div className="metric-val">{p.m2}</div><div className="metric-lbl">{p.ml2}</div></div>
                    <div><div className="metric-val">{p.m3}</div><div className="metric-lbl">{p.ml3}</div></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <PageFooter page={page} goPage={goPage} prevLabel={c.btnPrev[1]} nextLabel={c.btnNext[1]} />
    </div>
  );
}
