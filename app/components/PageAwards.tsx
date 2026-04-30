"use client";
import { useRef, useState, useCallback } from "react";
import { Trophy, Code2, Shield, Globe, Bot, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { CONTENT, AWARD_GRADIENTS } from "./content";
import { PageFooter } from "./Shared";
import { PageProps } from "./types";

const AWARD_ICONS = [Trophy, Code2, Shield, Globe, Bot, Star];
const CARD_W = 294; // card width + gap

export default function PageAwards({ lang, page, goPage }: PageProps) {
  const c = CONTENT[lang];
  const sliderRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const total = c.awards.length;

  const scrollTo = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setCur(clamped);
    sliderRef.current?.scrollTo({ left: clamped * CARD_W, behavior: "smooth" });
  }, [total]);

  /* ── Mouse drag ── */
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.pageX - (sliderRef.current?.offsetLeft ?? 0), scrollLeft: sliderRef.current?.scrollLeft ?? 0 };
    sliderRef.current?.classList.add("dragging");
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    sliderRef.current.scrollLeft = dragStart.current.scrollLeft - (x - dragStart.current.x);
  };
  const onMouseUp = () => {
    setIsDragging(false);
    sliderRef.current?.classList.remove("dragging");
    if (sliderRef.current) {
      const idx = Math.round(sliderRef.current.scrollLeft / CARD_W);
      setCur(Math.max(0, Math.min(total - 1, idx)));
    }
  };

  /* ── Touch drag ── */
  const touchStart = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) scrollTo(cur + (diff > 0 ? 1 : -1));
  };

  const onScroll = () => {
    if (!isDragging && sliderRef.current) {
      setCur(Math.round(sliderRef.current.scrollLeft / CARD_W));
    }
  };

  return (
    <div className="page" style={{ background: "#0f172a" }}>
      <div className="awards-page">
        <div className="awards-header">
          <div className="dark-orb dark-orb-a" />
          <div className="dark-orb dark-orb-b" />
          <div className="dark-orb dark-orb-c" />
          <p className="dark-label">{c.secAward}</p>
          <h2 className="dark-title">{c.awardTitle}</h2>
          <p className="dark-sub">{c.awardSub}</p>
        </div>

        {/* Slider */}
        <div className="slider-outer">
          <div
            ref={sliderRef}
            className="slider-track"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onScroll={onScroll}
          >
            {c.awards.map((a, i) => {
              const Icon = AWARD_ICONS[i] ?? Trophy;
              return (
                <div key={i} className="award-card">
                  <div className="award-img" style={{ background: AWARD_GRADIENTS[i] }}>
                    <img
                      src={`/images/${i + 1}.jpg`}
                      alt={a.title}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                      draggable={false}
                    />
                    <div className="award-glow" style={{ background: `radial-gradient(circle at 50% 100%,${a.col}28 0%,transparent 70%)` }} />
                    <div className="award-shimmer" />
                    <div className="award-img-body">
                      <div className="award-ico" style={{ borderColor: `${a.col}33` }}>
                        <Icon size={22} color={a.col} />
                      </div>
                      <span className="award-img-num">0{i + 1}</span>
                    </div>
                    <div className="award-badge" style={{ borderColor: a.bc, color: a.col }}>
                      {a.badge}
                    </div>
                  </div>
                  <div className="award-body">
                    <div className="award-year">{a.year}</div>
                    <div className="award-title">{a.title}</div>
                    <div className="award-desc">{a.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Controls */}
        <div className="slider-controls">
          <button className="slider-btn" onClick={() => scrollTo(cur - 1)} disabled={cur === 0}>
            <ChevronLeft size={15} />
          </button>
          <button className="slider-btn" onClick={() => scrollTo(cur + 1)} disabled={cur === total - 1}>
            <ChevronRight size={15} />
          </button>
          <span className="slider-counter">{cur + 1} / {total}</span>
          <div className="slider-dots">
            {c.awards.map((_, i) => (
              <div key={i} className={`slider-dot${cur === i ? " active" : ""}`} onClick={() => scrollTo(i)} />
            ))}
          </div>
        </div>

        <PageFooter page={page} goPage={goPage} prevLabel={c.btnPrev[2]} nextLabel={c.btnNext[2]} dark />
      </div>
    </div>
  );
}
