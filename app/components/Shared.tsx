"use client";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";

interface FooterProps {
  page: number;
  goPage: (n: number) => void;
  prevLabel?: string;
  nextLabel?: string;
  dark?: boolean;
  isLast?: boolean;
}

export function PageFooter({ page, goPage, prevLabel, nextLabel, dark, isLast }: FooterProps) {
  return (
    <div className={`page-footer${dark ? " dark" : ""}`}>
      {prevLabel ? (
        <button className={`nav-btn${dark ? " dark" : ""}`} onClick={() => goPage(page - 1)}>
          <ChevronLeft size={14} />{prevLabel}
        </button>
      ) : <div />}

      <div className="footer-dots">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`fdot${dark ? " dark" : ""}${page === i ? " active" : ""}`}
            onClick={() => goPage(i)}
          />
        ))}
      </div>

      {isLast ? (
        <button className="nav-btn accent" onClick={() => goPage(0)}>
          {nextLabel}<Home size={14} />
        </button>
      ) : nextLabel ? (
        <button className={`nav-btn${dark ? " dark-primary" : " primary"}`} onClick={() => goPage(page + 1)}>
          {nextLabel}<ChevronRight size={14} />
        </button>
      ) : <div />}
    </div>
  );
}
