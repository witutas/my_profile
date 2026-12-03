"use client";
import { CONTENT } from "./content";
import { Display, Eyebrow } from "./Shared";
import { PageProps } from "./types";

export default function PageEducation({ lang }: PageProps) {
  const c = CONTENT[lang];
  return (
    <section className="chapter" data-chapter="4" id="education">
      <Eyebrow num={5} label={c.chapters[4]} />
      <Display id="edu" />
      <p className="lead reveal">{c.intros.edu}</p>

      <ol className="timeline">
        {c.edu.map((e, i) => (
          <li key={e.badge} className={`tl reveal${i === 0 ? " current" : ""}`}>
            <span className="tl-period">{e.period}</span>
            <span className="tl-node" />
            <div className="tl-body">
              <div className="micro">{e.level}</div>
              <h3 className="tl-inst">{e.inst}</h3>
              <div className="tl-deg" dangerouslySetInnerHTML={{ __html: e.deg }} />
              <div className="tl-meta">
                <span>{e.det}</span>
                {e.statusType === "current" && <span className="live"><i />{e.status}</span>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
