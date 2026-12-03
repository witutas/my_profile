"use client";
import { Mail, Phone } from "lucide-react";
import { CONTENT, LINKS } from "./content";
import { CornerButton, Display, Eyebrow, GithubIcon, LinkedinIcon } from "./Shared";
import { PageProps } from "./types";

export default function PageContact({ lang, goPage }: PageProps) {
  const c = CONTENT[lang];
  return (
    <section className="chapter chapter-contact" data-chapter="6" id="contact">
      <Eyebrow num={7} label={c.chapters[6]} />
      <Display id="contact" />
      <p className="lead reveal">{c.intros.contact}</p>

      <div className="cta-row reveal">
        <CornerButton solid href={`mailto:${LINKS.email}`} arrow="→">{LINKS.email}</CornerButton>
      </div>

      <div className="contact-grid reveal">
        <a className="contact" href={LINKS.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon size={15} /><span>LinkedIn</span><em>↗</em></a>
        <a className="contact" href={LINKS.github} target="_blank" rel="noreferrer"><GithubIcon size={15} /><span>{LINKS.githubLabel}</span><em>↗</em></a>
        <a className="contact" href={LINKS.phoneHref}><Phone size={15} /><span>{LINKS.phone}</span><em>↗</em></a>
        <a className="contact" href={`mailto:${LINKS.email}`}><Mail size={15} /><span>Email</span><em>↗</em></a>
      </div>

      <div className="signoff reveal">
        <span>© 2026 WITUTAS THINPHRABAT</span>
        <button className="text-link" onClick={() => goPage(0)}>BACK TO TOP <span>↑</span></button>
      </div>
    </section>
  );
}
