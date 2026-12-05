"use client";
import { useEffect, useRef, useState } from "react";
import { CONTENT } from "./content";
import { CornerButton, Display, Eyebrow } from "./Shared";
import { PageProps } from "./types";

/* The fields I work in, shown one after another under the name */
const ROTATE = ["DATA SCIENCE.", "DATA ENGINEERING.", "DATA ANALYSIS.", "MACHINE LEARNING.", "WEB DEVELOPMENT."];

/*
  Click: next field. Press and drag up or down: scroll through the fields and
  let go to snap to the nearest one. The dots beside it jump straight to a field.
  It also moves on by itself, and pauses for a while after you touch it.
*/
function RoleRotator({ words }: { words: string[] }) {
  const n = words.length;
  const [i, setI] = useState(0);
  const [drag, setDrag] = useState<number | null>(null); // px offset while dragging
  const boxRef = useRef<HTMLDivElement>(null);
  const st = useRef({ y0: 0, moved: 0, dragging: false, pausedUntil: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (!st.current.dragging && performance.now() > st.current.pausedUntil) setI((v) => (v + 1) % n);
    }, 2200);
    return () => window.clearInterval(t);
  }, [n]);

  const go = (to: number) => {
    setI(((to % n) + n) % n);
    st.current.pausedUntil = performance.now() + 6000;
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    st.current.dragging = true;
    st.current.y0 = e.clientY;
    st.current.moved = 0;
    setDrag(0);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!st.current.dragging) return;
    const h = boxRef.current?.offsetHeight ?? 60;
    let dy = e.clientY - st.current.y0;
    st.current.moved = Math.max(st.current.moved, Math.abs(dy));
    /* resist past the first and the last word */
    const min = -(n - 1 - i) * h;
    const max = i * h;
    if (dy > max) dy = max + (dy - max) * 0.3;
    if (dy < min) dy = min + (dy - min) * 0.3;
    setDrag(dy);
  };
  const onUp = () => {
    if (!st.current.dragging) return;
    st.current.dragging = false;
    const h = boxRef.current?.offsetHeight ?? 60;
    const dy = drag ?? 0;
    if (st.current.moved < 5) go(i + 1);
    else go(Math.max(0, Math.min(n - 1, i + Math.round(-dy / h))));
    setDrag(null);
  };
  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") { e.preventDefault(); go(i + 1); }
    if (e.key === "ArrowUp") { e.preventDefault(); go(i - 1); }
  };

  return (
    <div className="rotator-row reveal">
      <div
        ref={boxRef}
        className={`rotator${drag !== null ? " dragging" : ""}`}
        role="button"
        tabIndex={0}
        aria-label={`${words[i]} (${i + 1}/${n})`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
      >
        <span
          className="rotator-track"
          style={{ transform: `translateY(calc(${(-i * 100) / n}% + ${drag ?? 0}px))` }}
          aria-hidden
        >
          {words.map((w) => <span key={w}>{w}</span>)}
        </span>
      </div>
      <div className="rotator-dots" aria-label="Fields">
        {words.map((w, k) => (
          <button key={w} className={k === i ? "active" : ""} onClick={() => go(k)} aria-label={w} title={w} />
        ))}
      </div>
    </div>
  );
}

export default function PageHome({ lang, goPage }: PageProps) {
  const c = CONTENT[lang];
  return (
    <section className="chapter chapter-hero" data-chapter="0" id="profile">
      <Eyebrow num={1} label={c.chapters[0]} />
      <Display id="hero" as="h1" className="display-hero" />
      <RoleRotator words={ROTATE} />
      <p className="lead reveal" dangerouslySetInnerHTML={{ __html: c.bio }} />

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
