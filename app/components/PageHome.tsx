"use client";
import { Mail, Phone, BarChart3, Monitor, Link, Info } from "lucide-react";
import { CONTENT } from "./content";
import { PageNav } from "./Shared";
import { PageProps } from "./types";

export default function PageHome({ lang, page, goPage }: PageProps) {
  const c = CONTENT[lang];

  return (
    <div className="page">
      <div className="inner">
        {/* Floating orb decorations */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        <div className="hero-eyebrow">
          <span className="eyebrow-dot" />
          {c.available}
        </div>

        <h1 className="hero-h1">
          WITUTAS<br /><span>THINPHRABAT</span>
        </h1>

        <div className="hero-deco">
          <div className="deco-line" />
          <div className="deco-line deco-line-2" />
        </div>

        <div className="role-row">
          {[
            { icon: <BarChart3 size={12} color="var(--indigo-l)" />, label: c.roleDS },
            { icon: <Monitor size={12} color="var(--indigo-l)" />, label: "Python / FastAPI" },
            { icon: <Link size={12} color="var(--indigo-l)" />, label: "Next.js / TypeScript" },
          ].map((r, i) => (
            <span key={i} className="role-pill">
              {r.icon}{r.label}
            </span>
          ))}
        </div>

        <p className="hero-bio" dangerouslySetInnerHTML={{ __html: c.bio }} />

        <div className="contacts">
          <a href="mailto:witutas0608@gmail.com" className="cc">
            <Mail size={14} color="var(--indigo-l)" />
            witutas0608@gmail.com
          </a>
          <a href="tel:0942323733" className="cc">
            <Phone size={14} color="var(--indigo-l)" />
            094-232-3733
          </a>
        </div>
      </div>

      <PageNav page={page} goPage={goPage} nextLabel={c.btnNext[0]} />
    </div>
  );
}
