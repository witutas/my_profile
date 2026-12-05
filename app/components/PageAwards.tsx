"use client";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CONTENT } from "./content";
import { GALLERY, GALLERY_CATS, LEVEL_LABEL, type GalleryCat } from "./gallery";
import { Display, Eyebrow } from "./Shared";
import { PageProps } from "./types";

export default function PageAwards({ lang }: PageProps) {
  const c = CONTENT[lang];
  const [cat, setCat] = useState<GalleryCat>("competition");
  const [open, setOpen] = useState<{ item: number; img: number } | null>(null);
  const items = GALLERY.filter((g) => g.cat === cat);
  const count = (k: GalleryCat) => GALLERY.filter((g) => g.cat === k).length;
  const beyond = lang === "th" ? "นอกเหนือการแข่งขัน" : "Beyond competitions";

  const step = useCallback((d: number) => {
    setOpen((o) => {
      if (!o) return o;
      const n = items[o.item].images.length;
      return { item: o.item, img: (o.img + d + n) % n };
    });
  }, [items]);

  /* keyboard + scroll lock while the viewer is open */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else return;
      e.preventDefault();
      e.stopImmediatePropagation(); // keep the page's chapter keys from firing
    };
    window.addEventListener("keydown", onKey, true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey, true); document.body.style.overflow = prev; };
  }, [open, step]);

  const cur = open ? items[open.item] : null;

  return (
    <section className="chapter" data-chapter="3" id="awards">
      <Eyebrow num={4} label={c.chapters[3]} />
      <Display id="awards" />
      <p className="lead reveal">{c.intros.awards}</p>

      <div className="gal-tabs reveal" role="tablist">
        {(["main", "extra"] as const).map((group) => (
          <div key={group} className={`gal-tab-row gal-tab-row-${group}`}>
            {group === "extra" && <span className="gal-divider">{beyond}</span>}
            {GALLERY_CATS.filter((k) => k.group === group).map((k) => (
              <button
                key={k.key}
                role="tab"
                aria-selected={cat === k.key}
                className={`gal-tab${cat === k.key ? " active" : ""}`}
                onClick={() => setCat(k.key)}
              >
                {k[lang]}<b>{String(count(k.key)).padStart(2, "0")}</b>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="gal-grid" key={cat}>
        {items.map((g, i) => (
          <button key={g.id} className="gal-card" onClick={() => setOpen({ item: i, img: 0 })} style={{ animationDelay: `${i * 60}ms` }}>
            <span className="gal-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.images[0]} alt={g.title[lang]} loading="lazy" draggable={false} />
              {g.level && <span className="gal-level">{LEVEL_LABEL[g.level][lang]}</span>}
              {g.images.length > 1 && <span className="gal-count">+{g.images.length - 1}</span>}
              <span className="gal-zoom">↗</span>
            </span>
            <span className="gal-body">
              <span className="micro">{g.meta[lang]}{g.year ? ` · ${g.year}` : ""}</span>
              <span className="gal-title">{g.title[lang]}</span>
              {g.note && <span className="gal-note">{g.note[lang]}</span>}
            </span>
          </button>
        ))}
      </div>

      {open && cur && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.title[lang]} onClick={() => setOpen(null)}>
          <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
            <div className="lb-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={cur.images[open.img]} src={cur.images[open.img]} alt={cur.title[lang]} />
              {cur.images.length > 1 && (
                <>
                  <button className="lb-nav prev" onClick={() => step(-1)} aria-label="Previous">←</button>
                  <button className="lb-nav next" onClick={() => step(1)} aria-label="Next">→</button>
                </>
              )}
            </div>
            <div className="lb-caption">
              <div>
                <div className="micro">{cur.meta[lang]}{cur.year ? ` · ${cur.year}` : ""}</div>
                <h3>{cur.title[lang]}</h3>
                {cur.note && <p>{cur.note[lang]}</p>}
              </div>
              <span className="lb-count">{String(open.img + 1).padStart(2, "0")} / {String(cur.images.length).padStart(2, "0")}</span>
            </div>
            {cur.images.length > 1 && (
              <div className="lb-thumbs">
                {cur.images.map((src, j) => (
                  <button key={src} className={j === open.img ? "active" : ""} onClick={() => setOpen({ item: open.item, img: j })}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="lb-close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
        </div>,
        document.body,
      )}
    </section>
  );
}
