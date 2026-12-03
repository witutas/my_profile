"use client";
import { CONTENT } from "./content";
import { Display, Eyebrow } from "./Shared";
import { PageProps } from "./types";

export default function PageProjects({ lang }: PageProps) {
  const c = CONTENT[lang];
  return (
    <section className="chapter" data-chapter="2" id="projects">
      <Eyebrow num={3} label={c.chapters[2]} />
      <Display id="proj" />
      <p className="lead reveal">{c.intros.proj}</p>

      <div className="stack">
        {c.proj.map((p, i) => (
          <article key={p.title} className={`panel proj reveal${p.featured ? " featured" : ""}`}>
            <div className="proj-num">{String(i + 1).padStart(2, "0")}</div>
            <div className="proj-body">
              <div className="micro">{p.org}</div>
              <h3 className="panel-title">{p.title}</h3>
              <p className="panel-text" dangerouslySetInnerHTML={{ __html: p.desc }} />
              {p.stats && (
                <div className="metrics">
                  {p.stats.map((st) => <div key={st.lbl} className="metric"><b>{st.val}</b><span>{st.lbl}</span></div>)}
                </div>
              )}
              {p.points && (
                <ul className="ticks">
                  {p.points.map((pt, j) => <li key={j} dangerouslySetInnerHTML={{ __html: pt }} />)}
                </ul>
              )}
              <footer className="panel-foot">
                <div className="chips">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                {p.link && <a className="text-link" href={p.link} target="_blank" rel="noreferrer">{p.linkLabel} <span>↗</span></a>}
              </footer>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
