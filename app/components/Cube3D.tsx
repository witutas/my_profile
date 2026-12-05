"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { Content, Lang } from "./types";
import { GALLERY } from "./gallery";

/*
  Scroll drives the cube: every chapter (section[data-chapter]) owns one face.
  While a chapter is on screen the cube holds that face; in the last part of the
  chapter it turns toward the next one.

  Dragging spins the cube freely. When it comes to rest it snaps to the face
  that is facing you and the page scrolls to that face's chapter. While the page
  travels there the cube stays locked on the chosen face.

  chapter → face:  0 front · 1 top · 2 right · 3 back · 4 left · 5 bottom · 6 front
  Each step goes to a face next to the one before, so the cube never flips
  through an unrelated face on the way. The top and bottom faces are turned in
  their own plane (globals.css) so they read upright at these angles.
*/
const TARGETS: [number, number][] = [
  [0, 0], [-90, -90], [0, -90], [0, -180], [0, -270], [90, -270], [0, -360],
];
const SIDES = [0, 2, 3, 4]; // front, right, back, left → their chapters
const VIEW = { rx: -11, ry: -19 }; // constant viewing angle so the cube always reads as 3D
const REST_SPEED = 0.06; // deg/frame under which a released cube counts as stopped
const MAX_LOCK_MS = 3500;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function scrollTarget() {
  const secs = document.querySelectorAll<HTMLElement>("section[data-chapter]");
  const mid = window.innerHeight * 0.5;
  let idx = 0;
  let t = 0;
  secs.forEach((el, i) => {
    const r = el.getBoundingClientRect();
    if (r.top <= mid) {
      idx = i;
      t = smooth(clamp(((mid - r.top) / Math.max(r.height, 1) - 0.72) / 0.28, 0, 1));
    }
  });
  idx = Math.min(idx, TARGETS.length - 1);
  const a = TARGETS[idx];
  const b = TARGETS[Math.min(idx + 1, TARGETS.length - 1)];
  return { idx, rx: a[0] + (b[0] - a[0]) * t, ry: a[1] + (b[1] - a[1]) * t };
}

/* Which chapter's face is pointing at the viewer for a given cube rotation */
function chapterFacing(rx: number, ry: number) {
  if (rx <= -45) return 1;
  if (rx >= 45) return 5;
  const n = ((-ry % 360) + 360) % 360;
  return SIDES[Math.round(n / 90) % 4];
}

interface Props {
  c: Content;
  lang: Lang;
  chapter: number;
  onSelect: (chapter: number) => void;
}

export default function Cube3D({ c, lang, chapter, onSelect }: Props) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef(onSelect);
  const chapterRef = useRef(chapter);
  useEffect(() => { selectRef.current = onSelect; chapterRef.current = chapter; }, [onSelect, chapter]);

  const st = useRef({
    brx: 0, bry: 0, ox: 0, oy: 0, vox: 0, voy: 0,
    spin: 0, // whole turns (multiples of 360°) added to the scroll target so the cube never unwinds
    dragging: false, moved: 0, settling: false, lx: 0, ly: 0, init: false,
    lock: null as null | { chapter: number; rx: number; ry: number; since: number },
  });
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = st.current;
    let raf = 0;

    const tick = (now: number) => {
      const scroll = scrollTarget();

      /* hold the chosen face until the page has arrived at its chapter */
      if (s.lock && scroll.idx === s.lock.chapter && now - s.lock.since > 700) s.lock = null;
      if (s.lock && now - s.lock.since > MAX_LOCK_MS) s.lock = null;
      const target = s.lock ?? { rx: scroll.rx, ry: scroll.ry + s.spin };

      if (!s.init) { s.brx = target.rx; s.bry = target.ry; s.init = true; }
      s.brx += (target.rx - s.brx) * 0.08;
      s.bry += (target.ry - s.bry) * 0.08;

      if (!s.dragging) {
        s.ox += s.vox; s.oy += s.voy;
        s.ox = clamp(s.brx + s.ox, -90, 90) - s.brx;
        s.vox *= 0.92; s.voy *= 0.92;

        /* released and coasted to a stop → snap to the face in front and go to its chapter */
        if (s.settling && Math.abs(s.vox) < REST_SPEED && Math.abs(s.voy) < REST_SPEED) {
          s.settling = false;
          const rx = s.brx + s.ox;
          const ry = s.bry + s.oy;
          let pick = chapterFacing(rx, ry);
          if (pick === 0 && chapterRef.current === 6) pick = 6; // contact also lives on the front face
          const [frx, fry] = TARGETS[pick];
          s.spin = 360 * Math.round((ry - fry) / 360);
          s.brx = rx; s.bry = ry; s.ox = 0; s.oy = 0;
          s.lock = { chapter: pick, rx: frx, ry: fry + s.spin, since: now };
          if (pick !== chapterRef.current) selectRef.current(pick);
        }
      }

      const wobX = reduce ? 0 : Math.sin(now / 1700) * 2.5;
      const wobY = reduce ? 0 : Math.sin(now / 2300) * 4;
      const rx = clamp(s.brx + s.ox, -90, 90) + VIEW.rx + wobX;
      /* the side-on viewing angle fades out toward the top and bottom faces, so they face you squarely */
      const k = Math.cos((clamp(s.brx + s.ox, -90, 90) * Math.PI) / 180);
      const ry = s.bry + s.oy + (VIEW.ry + wobY) * k;
      if (cubeRef.current) cubeRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const s = st.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    s.dragging = true; s.settling = false; s.moved = 0; s.lock = null;
    s.vox = 0; s.voy = 0; s.lx = e.clientX; s.ly = e.clientY;
    setGrabbing(true);
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const s = st.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lx;
    const dy = e.clientY - s.ly;
    s.lx = e.clientX; s.ly = e.clientY;
    s.moved += Math.abs(dx) + Math.abs(dy);
    s.voy = dx * 0.4; s.vox = -dy * 0.4;
    s.oy += s.voy;
    s.ox = clamp(s.brx + s.ox + s.vox, -90, 90) - s.brx;
  };
  const onUp = () => {
    const s = st.current;
    if (!s.dragging) return;
    s.dragging = false;
    s.settling = s.moved > 6; // a plain click shouldn't navigate
    if (!s.settling) { s.vox = 0; s.voy = 0; }
    setGrabbing(false);
  };

  const ch = c.chapters;
  const on = (i: number) => (chapter === i || (i === 0 && chapter === 6) ? " on" : "");

  return (
    <div className="cube-wrap">
      <div className="cube-scene">
        <div className="cube-core" />
        <div className="orbit orbit-back"><div className="orbit-ring"><span className="orbit-dot" /></div></div>

        <div
          className={`cube-stage${grabbing ? " grabbing" : ""}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          role="img"
          aria-label="3D cube — each face summarises one chapter"
        >
          <div className="cube" ref={cubeRef}>
            {/* 01 PROFILE */}
            <div className={`cube-face face-front${on(0)}`}>
              <div className="cf-grid" />
              <div className="cf-head"><span className="cf-num">01</span><span className="cf-sub">{ch[0]}</span></div>
              <div className="cf-mono">WT</div>
              <div className="cf-name">Witutas<br /><em>Thinphrabat</em></div>
              <div className="cf-role">{c.cubeRole}</div>
            </div>

            {/* 02 EXPERIENCE */}
            <div className={`cube-face face-top${on(1)}`}>
              <div className="cf-grid" />
              <div className="cf-head"><span className="cf-num">02</span><span className="cf-sub">{ch[1]}</span></div>
              <div className="cf-list">
                {c.exp.map((x) => (
                  <div key={x.company} className="cf-row">
                    <span className="cf-badge">{x.short}</span>
                    <span className="cf-row-text"><b>{x.role}</b><small>{x.period}</small></span>
                  </div>
                ))}
              </div>
            </div>

            {/* 03 PROJECTS */}
            <div className={`cube-face face-right${on(2)}`}>
              <div className="cf-grid" />
              <div className="cf-head"><span className="cf-num">03</span><span className="cf-sub">{ch[2]}</span></div>
              <div className="cf-big">0{c.proj.length}</div>
              <ol className="cf-ol">
                {c.proj.map((p) => <li key={p.title}>{p.title.split(" · ")[0]}</li>)}
              </ol>
            </div>

            {/* 04 AWARDS */}
            <div className={`cube-face face-back${on(3)}`}>
              <div className="cf-grid" />
              <div className="cf-head"><span className="cf-num">04</span><span className="cf-sub">{ch[3]}</span></div>
              <ol className="cf-ol cf-ol-lg">
                {GALLERY.filter((g) => g.cube).map((g) => <li key={g.id}>{g.cube![lang]}</li>)}
              </ol>
            </div>

            {/* 05 EDUCATION */}
            <div className={`cube-face face-left${on(4)}`}>
              <div className="cf-grid" />
              <div className="cf-head"><span className="cf-num">05</span><span className="cf-sub">{ch[4]}</span></div>
              <div className="cf-mono cf-mono-alt">CU</div>
              <div className="cf-title">{c.edu[0].instEn}</div>
              <div className="cf-role">Computer Engineering &amp; Digital Technology</div>
              <div className="cf-live"><i />{c.edu[0].period}</div>
            </div>

            {/* 06 SKILLS */}
            <div className={`cube-face face-bottom${on(5)}`}>
              <div className="cf-grid" />
              <div className="cf-head"><span className="cf-num">06</span><span className="cf-sub">{ch[5]}</span></div>
              <div className="cf-skill-groups">
                {c.skillGroups.map((g) => (
                  <div key={g.key} className="cf-skill-group">
                    <span>{g.short}</span>
                    <small>{g.items.slice(0, 3).join(" · ")}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="orbit orbit-front"><div className="orbit-ring"><span className="orbit-dot" /></div></div>
        <div className="cube-floor" />
        {[1, 2, 3].map((n) => (
          <div key={n} className={`mini mini-${n}`}><div className="mini-cube"><i /><i /><i /><i /><i /><i /></div></div>
        ))}
      </div>
      <div className="cube-caption">
        <span className="cube-caption-line" />
        <span>↔ {c.dragHint}</span>
        <span className="cube-caption-num">0{(chapter % 6) + 1} / 06</span>
      </div>
    </div>
  );
}
