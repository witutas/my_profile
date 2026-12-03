import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Witutas Thinphrabat — Portfolio",
  description: "Data Science | Data Engineering | AI/ML | Backend · Python/FastAPI | Frontend · Next.js/TS",
};

/* Dark is the default theme; light only if the visitor picked it. Set before first paint to avoid a flash. */
const themeInit = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t!=='light'){t='dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
