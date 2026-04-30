"use client";
import { MapPin } from "lucide-react";
import { CONTENT } from "./content";
import { PageFooter } from "./Shared";
import { PageProps } from "./types";

const LEVEL_STYLE: Record<string, { bg: string; glow: string; border: string }> = {
  University:       { bg: "linear-gradient(135deg,#3730a3,#6366f1)", glow: "rgba(99,102,241,0.4)",  border: "#6366f1" },
  "High School":    { bg: "linear-gradient(135deg,#5b21b6,#7c3aed)", glow: "rgba(124,58,237,0.4)", border: "#7c3aed" },
  "Middle School":  { bg: "linear-gradient(135deg,#075985,#0369a1)", glow: "rgba(3,105,161,0.4)",  border: "#0369a1" },
  "Primary School": { bg: "linear-gradient(135deg,#92400e,#b45309)", glow: "rgba(180,83,9,0.4)",   border: "#b45309" },
  Kindergarten:     { bg: "linear-gradient(135deg,#14532d,#15803d)", glow: "rgba(21,128,61,0.4)",  border: "#15803d" },
  มหาวิทยาลัย:      { bg: "linear-gradient(135deg,#3730a3,#6366f1)", glow: "rgba(99,102,241,0.4)",  border: "#6366f1" },
  มัธยมปลาย:       { bg: "linear-gradient(135deg,#5b21b6,#7c3aed)", glow: "rgba(124,58,237,0.4)", border: "#7c3aed" },
  มัธยมต้น:        { bg: "linear-gradient(135deg,#075985,#0369a1)", glow: "rgba(3,105,161,0.4)",  border: "#0369a1" },
  ประถมศึกษา:      { bg: "linear-gradient(135deg,#92400e,#b45309)", glow: "rgba(180,83,9,0.4)",   border: "#b45309" },
  อนุบาล:          { bg: "linear-gradient(135deg,#14532d,#15803d)", glow: "rgba(21,128,61,0.4)",  border: "#15803d" },
};

export default function PageEducation({ lang, page, goPage }: PageProps) {
  const c = CONTENT[lang];
  return (
    <div className="page">
      <div className="inner">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <p className="sec-label">{c.secEdu}</p>
        <h2 className="sec-title">{c.eduTitle}</h2>

        <div className="timeline">
          {c.edu.map((e, i) => {
            const st = LEVEL_STYLE[e.level] ?? LEVEL_STYLE["University"];
            const isFirst = i === 0;
            return (
              <div key={i} className="tl-item">
                {/* Connector line */}
                {i < c.edu.length - 1 && (
                  <div className="tl-connector">
                    <div className="tl-connector-line" style={{ borderColor: st.border }} />
                  </div>
                )}

                {/* Badge */}
                <div className="tl-badge-wrap">
                  <div
                    className="tl-badge"
                    style={{ background: st.bg, boxShadow: `0 0 18px ${st.glow}, 0 4px 10px rgba(0,0,0,0.2)` }}
                  >
                    {e.badge}
                    {isFirst && (
                      <div className="tl-badge-ring" style={{ borderColor: st.border }} />
                    )}
                  </div>
                </div>

                {/* Card */}
                <div className={`tl-card${isFirst ? " featured" : ""}`}
                  style={isFirst ? { borderColor: "#6366f133", boxShadow: "0 0 0 1px #6366f118, 0 8px 28px rgba(99,102,241,0.1)" } : {}}
                >
                  {isFirst && <div className="tl-card-top-bar" />}

                  <div className="tl-card-row">
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        className="tl-level-tag"
                        style={{ background: st.border + "18", color: st.border, borderColor: st.border + "44" }}
                      >
                        {e.level}
                      </div>
                      <div className={`tl-inst${isFirst ? " hero" : ""}`}>{e.inst}</div>
                      <div className="tl-deg" dangerouslySetInnerHTML={{ __html: e.deg }} />
                    </div>
                    <div className="tl-period" style={{ color: isFirst ? "#6366f1" : "var(--s400)" }}>
                      {e.period}
                    </div>
                  </div>

                  <div className="tl-footer">
                    <div className="tl-det">
                      <MapPin size={11} color="var(--s400)" />{e.det}
                    </div>
                    {e.statusType === "current" && (
                      <div className="tl-live">
                        <span className="live-dot" />{e.status}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="skills-section">
          <p className="sec-label" style={{ marginBottom: 16 }}>{c.skillsLabel}</p>
          <div className="skills-grid">
            {c.skills.map((s, i) => (
              <div key={i} className="skill-chip">
                <div className="skill-icon">{s.icon}</div>
                <div className="skill-name">{s.name}</div>
                <div className="skill-type">{s.type}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <PageFooter page={page} goPage={goPage} prevLabel={c.btnPrev[3]} nextLabel={c.btnNext[3]} isLast />
    </div>
  );
}
