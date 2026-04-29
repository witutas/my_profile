"use client";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";

interface DotsProps {
  page: number;
  goPage: (n: number) => void;
  dark?: boolean;
}

export function Dots({ page, goPage, dark }: DotsProps) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          onClick={() => goPage(i)}
          style={{
            width: page === i ? 22 : 7,
            height: 7,
            borderRadius: page === i ? 4 : "50%",
            background: page === i ? "var(--indigo-l)" : dark ? "#334155" : "var(--s300)",
            cursor: "pointer",
            transition: "all 0.25s",
          }}
        />
      ))}
    </div>
  );
}

interface PageNavProps {
  page: number;
  goPage: (n: number) => void;
  prevLabel?: string;
  nextLabel?: string;
  dark?: boolean;
  lastPage?: boolean;
}

export function PageNav({ page, goPage, prevLabel, nextLabel, dark, lastPage }: PageNavProps) {
  const base: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 7,
    padding: "9px 18px", borderRadius: 10,
    fontSize: 13, fontWeight: 500, cursor: "pointer",
    transition: "all 0.2s", fontFamily: "inherit",
  };
  const light: React.CSSProperties = {
    ...base,
    border: "0.5px solid var(--s300)", background: "var(--white)", color: "var(--s700)",
  };
  const darkStyle: React.CSSProperties = {
    ...base,
    border: "0.5px solid #334155", background: "#1e293b", color: "#94a3b8",
  };
  const primary: React.CSSProperties = {
    ...base,
    background: dark ? "var(--indigo-l)" : "var(--indigo)",
    border: `0.5px solid ${dark ? "var(--indigo-l)" : "var(--indigo)"}`,
    color: "#fff",
  };
  const accent: React.CSSProperties = {
    ...base,
    background: "var(--indigo-pale)", border: "0.5px solid var(--indigo-mid)", color: "var(--indigo)",
  };

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "28px 2rem 44px",
      borderTop: `0.5px solid ${dark ? "#1e293b" : "var(--s300)"}`,
      marginTop: 36, maxWidth: 860, marginLeft: "auto", marginRight: "auto",
    }}>
      {prevLabel ? (
        <button style={dark ? darkStyle : light} onClick={() => goPage(page - 1)}>
          <ChevronLeft size={14} />{prevLabel}
        </button>
      ) : <div />}
      <Dots page={page} goPage={goPage} dark={dark} />
      {lastPage ? (
        <button style={accent} onClick={() => goPage(0)}>
          {nextLabel}<Home size={14} />
        </button>
      ) : nextLabel ? (
        <button style={primary} onClick={() => goPage(page + 1)}>
          {nextLabel}<ChevronRight size={14} />
        </button>
      ) : <div />}
    </div>
  );
}
