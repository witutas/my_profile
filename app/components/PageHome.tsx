"use client";
import { Mail, Phone, BarChart3, Monitor, Link, Database, Brain } from "lucide-react";
import { CONTENT } from "./content";
import { PageFooter } from "./Shared";
import { PageProps } from "./types";

const ROLE_ICONS = [BarChart3, Database, Brain, Monitor, Link];

export default function PageHome({ lang, page, goPage }: PageProps) {
  const c = CONTENT[lang];
  return (
    <div className="page">
      <div className="inner">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="orb orb-c" />

        <div className="hero-eyebrow">
          <span className="eyebrow-pulse" />
          {c.available}
        </div>

        <h1 className="hero-h1">
          WITUTAS<br /><em>THINPHRABAT</em>
        </h1>

        <div className="hero-bar">
          <div className="hero-bar-line hero-bar-line-main" />
          <div className="hero-bar-line hero-bar-line-sub" />
        </div>

        <div className="role-row">
          {c.roles.map((r, i) => {
            const Icon = ROLE_ICONS[i] ?? BarChart3;
            return (
              <span key={i} className="role-pill">
                <Icon size={12} color="var(--indigo-l)" />{r}
              </span>
            );
          })}
        </div>

        <p className="hero-bio" dangerouslySetInnerHTML={{ __html: c.bio }} />

        <div className="contacts">
          <a href="mailto:witutas0608@gmail.com" className="contact-chip">
            <Mail size={14} color="var(--indigo-l)" />
            witutas0608@gmail.com
          </a>
          <a href="tel:0942323733" className="contact-chip">
            <Phone size={14} color="var(--indigo-l)" />
            094-232-3733
          </a>
        </div>
      </div>
      <PageFooter page={page} goPage={goPage} nextLabel={c.btnNext[0]} />
    </div>
  );
}
