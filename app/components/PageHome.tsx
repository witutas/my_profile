"use client";
import { CONTENT } from "./content";
import { CornerButton, Display, Eyebrow } from "./Shared";
import { PageProps } from "./types";

export default function PageHome({ lang, goPage }: PageProps) {
  const c = CONTENT[lang];
  return (
    <section className="chapter chapter-hero" data-chapter="0" id="profile">
      <Eyebrow num={1} label={c.chapters[0]} />
      <Display id="hero" as="h1" className="display-hero" />
      <p className="lead reveal" dangerouslySetInnerHTML={{ __html: c.bio }} />

      <div className="role-line reveal">
        {c.roles.map((r) => <span key={r}>{r}</span>)}
      </div>

      <div className="cta-row reveal">
        <CornerButton onClick={() => goPage(1)}>{c.heroCta}</CornerButton>
        <button className="text-link" onClick={() => goPage(6)}>{c.heroContact} <span>↗</span></button>
      </div>

      <div className="hero-stats reveal">
        {c.stats.map((s) => (
          <div key={s.lbl} className="hero-stat">
            <b>{s.val}</b>
            <span>{s.lbl}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
