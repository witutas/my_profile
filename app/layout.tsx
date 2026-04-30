import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Witutas Thinphrabat — Portfolio",
  description: "Data Science | Data Engineering | AI/ML | Backend · Python/FastAPI | Frontend · Next.js/TS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
