"use client";
import { CONTENT } from "./content";
import { PageNav } from "./Shared";
import { PageProps } from "./types";

const LEVEL_COLORS: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  // Thai
  "มหาวิทยาลัย": { bg: "linear-gradient(135deg,#3730a3,#6366f1)", border: "#6366f1", text: "#fff", glow: "rgba(99,102,241,0.35)" },
  "มัธยมปลาย":   { bg: "linear-gradient(135deg,#5b21b6,#7c3aed)", border: "#7c3aed", text: "#fff", glow: "rgba(124,58,237,0.35)" },
  "มัธยมต้น":    { bg: "linear-gradient(135deg,#075985,#0369a1)", border: "#0369a1", text: "#fff", glow: "rgba(3,105,161,0.35)" },
  "ประถมศึกษา":  { bg: "linear-gradient(135deg,#92400e,#b45309)", border: "#b45309", text: "#fff", glow: "rgba(180,83,9,0.35)" },
  "อนุบาล":      { bg: "linear-gradient(135deg,#14532d,#15803d)", border: "#15803d", text: "#fff", glow: "rgba(21,128,61,0.35)" },
  // English
  "University":    { bg: "linear-gradient(135deg,#3730a3,#6366f1)", border: "#6366f1", text: "#fff", glow: "rgba(99,102,241,0.35)" },
  "High School":   { bg: "linear-gradient(135deg,#5b21b6,#7c3aed)", border: "#7c3aed", text: "#fff", glow: "rgba(124,58,237,0.35)" },
  "Middle School": { bg: "linear-gradient(135deg,#075985,#0369a1)", border: "#0369a1", text: "#fff", glow: "rgba(3,105,161,0.35)" },
  "Primary School":{ bg: "linear-gradient(135deg,#92400e,#b45309)", border: "#b45309", text: "#fff", glow: "rgba(180,83,9,0.35)" },
  "Kindergarten":  { bg: "linear-gradient(135deg,#14532d,#15803d)", border: "#15803d", text: "#fff", glow: "rgba(21,128,61,0.35)" },
};

export default function PageEducation({ lang, page, goPage }: PageProps) {
  const c = CONTENT[lang];

  return (
    <div className="page">
      <div className="inner">
        {/* Orb decorations */}
        <div className="orb orb-edu-1" />
        <div className="orb orb-edu-2" />

        <p className="sec-label">{c.secEdu}</p>
        <h2 className="sec-title">{c.eduTitle}</h2>

        {/* Timeline */}
        <div className="timeline">
          {c.edu.map((e, i) => {
            const col = LEVEL_COLORS[e.level] ?? LEVEL_COLORS["University"];
            const isFirst = i === 0;
            return (
              <div key={i} className={`tl-item${isFirst ? " tl-item-first" : ""}`}>
                {/* Line */}
                {i < c.edu.length - 1 && (
                  <div className="tl-line" style={{ borderColor: col.border + "44" }} />
                )}

                {/* Badge */}
                <div
                  className="tl-badge"
                  style={{
                    background: col.bg,
                    boxShadow: `0 0 20px ${col.glow}, 0 4px 12px rgba(0,0,0,0.15)`,
                    border: `2px solid ${col.border}`,
                  }}
                >
                  <span className="tl-badge-text">{e.badge}</span>
                  {isFirst && <span className="tl-badge-pulse" style={{ background: col.border }} />}
                </div>

                {/* Card */}
                <div className={`tl-card${isFirst ? " tl-card-featured" : ""}`}
                  style={isFirst ? { borderColor: "#6366f1", boxShadow: "0 0 0 1px #6366f122, 0 8px 32px rgba(99,102,241,0.12)" } : {}}
                >
                  {isFirst && <div className="tl-card-glow" />}

                  <div className="tl-card-top">
                    <div>
                      <div className="tl-level-badge" style={{ background: col.border + "18", color: col.border, border: `0.5px solid ${col.border}44` }}>
                        {e.level}
                      </div>
                      <div className={`tl-inst${isFirst ? " tl-inst-featured" : ""}`}>{e.inst}</div>
                      <div className="tl-deg" dangerouslySetInnerHTML={{ __html: e.deg }} />
                    </div>
                    <div className="tl-period" style={{ color: isFirst ? "#6366f1" : "var(--s500)" }}>
                      {e.period}
                    </div>
                  </div>

                  <div className="tl-footer">
                    <span className="tl-det">📍 {e.det}</span>
                    {e.statusType === "current" && (
                      <span className="tl-status-live">
                        <span className="live-dot" />
                        {e.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skills */}
        <div style={{ marginTop: 48, marginBottom: 8 }}>
          <p className="sec-label" style={{ marginBottom: 16 }}>{c.skillsLabel}</p>
          <div className="skills-grid">
            {c.skills.map((s, i) => (
              <div key={i} className="skill-chip">
                <div className="sk-icon">{s.icon}</div>
                <div className="sk-name">{s.name}</div>
                <div className="sk-type">{s.type}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PageNav page={page} goPage={goPage} prevLabel={c.btnPrev[3]} nextLabel={c.btnNext[3]} lastPage />
    </div>
  );
}
