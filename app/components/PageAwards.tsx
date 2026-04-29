"use client";
import { useRef, useState } from "react";
import { Trophy, ChevronRight, ChevronLeft, Shield, Rocket, Bot, BarChart3 } from "lucide-react";
import { CONTENT, AWARD_GRADIENTS } from "./content";
import { PageNav } from "./Shared";
import { PageProps } from "./types";

const AWARD_ICONS = [Trophy, ChevronRight, Shield, Rocket, Bot, BarChart3];
const CARD_W = 280;

export default function PageAwards({ lang, page, goPage }: PageProps) {
  const c = CONTENT[lang];
  const [aCur, setACur] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (dir: number) => {
    const next = Math.max(0, Math.min(c.awards.length - 1, aCur + dir));
    setACur(next);
    sliderRef.current?.scrollTo({ left: next * CARD_W, behavior: "smooth" });
  };

  return (
    <div className="page page-dark">
      <div style={{ background: "#0f172a", minHeight: "calc(100vh - 56px)" }}>
        {/* Header */}
        <div className="inner" style={{ paddingBottom: 0 }}>
          <div className="dark-orb dark-orb-1" />
          <div className="dark-orb dark-orb-2" />
          <p className="sl-label">{c.secAward}</p>
          <h2 className="sl-title">{c.awardTitle}</h2>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="award-slider"
          style={{ display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", gap: 12, padding: "4px 2rem 20px", scrollbarWidth: "none", cursor: "grab" }}
        >
          {c.awards.map((a, i) => {
            const IconComp = AWARD_ICONS[i] ?? Trophy;
            return (
              <div key={i} className="acard">
                <div className="aimg" style={{ background: AWARD_GRADIENTS[i] }}>
                  <img
                    src={`/images/${i + 1}.jpg`}
                    alt={a.title}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0 }}
                  />
                  <div className="aimg-ph">
                    <div className="aimg-ico" style={{ borderColor: `${a.col}44` }}>
                      <IconComp size={20} color={a.col} />
                    </div>
                    <span className="aimg-num">0{i + 1}</span>
                  </div>
                  <div className="aimg-glow" style={{ background: `radial-gradient(circle at 50% 100%, ${a.col}22 0%, transparent 70%)` }} />
                </div>
                <div className="abadge" style={{ borderColor: a.bc, color: a.col }}>{a.badge}</div>
                <div className="abody">
                  <div className="ayear">{a.year}</div>
                  <div className="atitle">{a.title}</div>
                  <div className="adetail">{a.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "0 2rem", marginTop: 4 }}>
          <button className="slbtn" onClick={() => slide(-1)}>
            <ChevronLeft size={13} />
          </button>
          <button className="slbtn" onClick={() => slide(1)}>
            <ChevronRight size={13} />
          </button>
          <span style={{ fontSize: 11, color: "#64748b", marginLeft: 6 }}>
            {aCur + 1} / {c.awards.length}
          </span>
        </div>

        <PageNav page={page} goPage={goPage} prevLabel={c.btnPrev[2]} nextLabel={c.btnNext[2]} dark />
      </div>
    </div>
  );
}
