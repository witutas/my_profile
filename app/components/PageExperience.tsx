"use client";
import { CONTENT } from "./content";
import { Display, Eyebrow } from "./Shared";
import { PageProps } from "./types";

export default function PageExperience({ lang }: PageProps) {
  const c = CONTENT[lang];
  return (
    <section className="chapter" data-chapter="1" id="experience">
      <Eyebrow num={2} label={c.chapters[1]} />
      <Display id="exp" />
      <p className="lead reveal">{c.intros.exp}</p>

      <div className="stack">
        {c.exp.map((x, i) => (
          <article key={x.company} className="panel xp reveal">
            <header className="panel-head">
              <span className="idx">E/{String(i + 1).padStart(2, "0")}</span>
              <span className="period">{x.period}</span>
            </header>
            <div className="xp-title">
              <span className="xp-badge">{x.short}</span>
              <div>
                <h3 className="panel-title">{x.role}</h3>
                <div className="panel-sub">{x.company}</div>
              </div>
            </div>
            <p className="panel-text">{x.summary}</p>

            <div className="metrics">
              {x.stats.map((s) => (
                <div key={s.lbl} className="metric"><b>{s.val}</b><span>{s.lbl}</span></div>
              ))}
            </div>

            {x.groups.map((g) => (
              <div key={g.heading} className="group">
                <div className="micro">{g.heading}</div>
                <ul className="ticks">
                  {g.points.map((p, j) => <li key={j} dangerouslySetInnerHTML={{ __html: p }} />)}
                </ul>
              </div>
            ))}

            <footer className="panel-foot">
              <div className="chips">{x.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              {x.link && <a className="text-link" href={x.link} target="_blank" rel="noreferrer">{x.linkLabel} <span>↗</span></a>}
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
