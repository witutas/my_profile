"use client";
import { BarChart3, Leaf, Link } from "lucide-react";
import { CONTENT } from "./content";
import { PageNav } from "./Shared";
import { PageProps } from "./types";

export default function PageProjects({ lang, page, goPage }: PageProps) {
  const c = CONTENT[lang];

  return (
    <div className="page">
      <div className="inner">
        <p className="sec-label">{c.secProj}</p>
        <h2 className="sec-title">{c.projTitle}</h2>

        <div className="bento">
          {/* Card 1 — KKP */}
          <div className="bc bc-1">
            <div className="bc-shine" />
            <div className="c-ico" style={{ background: "#eef2ff" }}>
              <BarChart3 size={18} color="#6366f1" />
            </div>
            <div className="c-org">
              <span className="c-dot" />
              {c.proj[0].org}
            </div>
            <div className="c-title">{c.proj[0].title}</div>
            <p className="c-desc" dangerouslySetInnerHTML={{ __html: c.proj[0].desc }} />
            <div className="tags">
              <span className="tag ti">Web Scraping</span>
              <span className="tag ti">Power BI</span>
              <span className="tag tv">Python</span>
              <span className="tag tgo">{lang === "th" ? "ข้อมูลการเงิน" : "Financial Data"}</span>
            </div>
            <div className="metrics">
              <div><div className="mv">{c.proj[0].m1}</div><div className="ml">{c.proj[0].ml1}</div></div>
              <div><div className="mv">{c.proj[0].m2}</div><div className="ml">{c.proj[0].ml2}</div></div>
              <div><div className="mv">{c.proj[0].m3}</div><div className="ml">{c.proj[0].ml3}</div></div>
            </div>
          </div>

          {/* Card 2 — Smart Farming */}
          <div className="bc bc-2">
            <div className="bc-shine" />
            <div className="c-ico" style={{ background: "#f5f3ff" }}>
              <Leaf size={18} color="#7c3aed" />
            </div>
            <div className="c-org" style={{ color: "#7c3aed" }}>
              <span className="c-dot" style={{ background: "#7c3aed" }} />
              {c.proj[1].org}
            </div>
            <div className="c-title">{c.proj[1].title}</div>
            <p className="c-desc" dangerouslySetInnerHTML={{ __html: c.proj[1].desc }} />
            <div className="tags">
              <span className="tag tv">YOLOv8</span>
              <span className="tag tv">ESP32</span>
              <span className="tag tg">Firebase</span>
              <span className="tag tv">IoT</span>
            </div>
          </div>

          {/* Card 3 — Blockchain */}
          <div className="bc bc-3">
            <div className="bc-shine-dark" />
            <div className="c-ico" style={{ background: "rgba(99,102,241,0.15)", border: "0.5px solid #4338ca" }}>
              <Link size={18} color="#a5b4fc" />
            </div>
            <div className="c-org" style={{ color: "#a5b4fc" }}>
              <span className="c-dot" style={{ background: "#a5b4fc" }} />
              {c.proj[2].org}
            </div>
            <div className="c-title" style={{ color: "#f1f5f9" }}>{c.proj[2].title}</div>
            <p className="c-desc" style={{ color: "#94a3b8" }} dangerouslySetInnerHTML={{ __html: c.proj[2].desc }} />
            <div className="tags">
              <span className="tag td">Blockchain</span>
              <span className="tag td">Digital Token</span>
              <span className="tag td">Web 3.0</span>
              <span className="tag tg">{lang === "th" ? "ยั่งยืน" : "Sustainability"}</span>
            </div>
          </div>
        </div>
      </div>

      <PageNav page={page} goPage={goPage} prevLabel={c.btnPrev[1]} nextLabel={c.btnNext[1]} />
    </div>
  );
}
