import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Witutas Thinphrabat — Portfolio",
  description: "Data Science | Backend (Python/FastAPI) | Frontend (Next.js/TS)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body style={{ margin: 0, padding: 0, overflow: "hidden" }}>
        {children}
      </body>
    </html>
  );
}
