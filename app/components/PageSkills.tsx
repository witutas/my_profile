"use client";
import { CONTENT } from "./content";
import { Display, Eyebrow } from "./Shared";
import { PageProps } from "./types";

export default function PageSkills({ lang }: PageProps) {
  const c = CONTENT[lang];
  return (
    <section className="chapter" data-chapter="5" id="skills">
      <Eyebrow num={6} label={c.chapters[5]} />
      <Display id="skills" />
      <p className="lead reveal">{c.intros.skills}</p>

      <div className="skill-grid">
        {c.skillGroups.map((g, i) => (
          <article key={g.key} className="panel skill reveal">
            <header className="panel-head">
              <span className="idx">S/{String(i + 1).padStart(2, "0")}</span>
              <span className="period">{g.subtitle}</span>
            </header>
            <h3 className="panel-title">{g.title}</h3>
            <div className="chips">{g.items.map((it) => <span key={it} className="chip chip-lg">{it}</span>)}</div>
          </article>
        ))}
      </div>

      <div className="also reveal">
        <div className="micro">{c.otherSkillsLabel}</div>
        <div className="chips">
          {c.otherSkills.map((s) => (
            <span key={s.name} className="chip chip-lg">{s.name}<small>{s.type}</small></span>
          ))}
        </div>
      </div>
    </section>
  );
}
