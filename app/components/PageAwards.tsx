"use client";
import { useRef, useState } from "react";
import { CONTENT } from "./content";
import { Display, Eyebrow } from "./Shared";
import { PageProps } from "./types";

export default function PageAwards({ lang }: PageProps) {
  const c = CONTENT[lang];
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const total = c.awards.length;

  const cardStep = () => {
    const el = track.current?.querySelector<HTMLElement>(".award");
    return el ? el.offsetWidth + 16 : 300;
  };
  const go = (i: number) => {
    const n = Math.max(0, Math.min(total - 1, i));
    track.current?.scrollTo({ left: n * cardStep(), behavior: "smooth" });
  };
  const onScroll = () => {
    if (track.current) setCur(Math.round(track.current.scrollLeft / cardStep()));
  };

  return (
    <section className="chapter" data-chapter="3" id="awards">
      <Eyebrow num={4} label={c.chapters[3]} />
      <Display id="awards" />
      <p className="lead reveal">{c.intros.awards}</p>

      <div className="awards reveal">
        <div className="awards-track" ref={track} onScroll={onScroll}>
          {c.awards.map((a, i) => (
            <article key={a.title} className="award">
              <div className="award-img">
                <img
                  src={`/images/${i + 1}.jpg`}
                  alt={a.title}
                  loading="lazy"
                  draggable={false}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
                <span className="award-n">{String(i + 1).padStart(2, "0")}</span>
                {a.badge && <span className="award-badge">{a.badge}</span>}
              </div>
              <div className="award-body">
                <div className="micro">{a.year}</div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="awards-controls">
          <button className="hud-btn" onClick={() => go(cur - 1)} disabled={cur <= 0} aria-label="Previous">←</button>
          <button className="hud-btn" onClick={() => go(cur + 1)} disabled={cur >= total - 1} aria-label="Next">→</button>
          <div className="awards-progress"><i style={{ width: `${((cur + 1) / total) * 100}%` }} /></div>
          <span className="micro">{String(cur + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
