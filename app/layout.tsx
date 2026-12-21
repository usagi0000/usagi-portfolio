import type { Metadata, Viewport } from "next";

import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";

export const metadata: Metadata = {
  title: {
    default: "Sarra — Creative Developer & Multidisciplinary Designer",
    template: "%s — Sarra",
  },
  description:
    "Sarra is a creative developer and multidisciplinary designer combining AI, web development, UI/UX, illustration, product design, and 3D.",
};

export const viewport: Viewport = {
  themeColor: "#1c1723",
};

const THEME_INIT = `(function(){try{var t=localStorage.getItem('usagi-theme')||'dark';document.documentElement.dataset.theme=t;var l=localStorage.getItem('usagi-lang');if(l)document.documentElement.lang=l;}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
