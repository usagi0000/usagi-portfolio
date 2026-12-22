"use client";

import { useLanguage } from "@/components/language-provider";

export function SiteFooter({ base = "" }: { base?: string }) {
  const { lang } = useLanguage();
  const handleBackToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (base) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
<footer className="site-footer" id="down">
<div className="footer-top">
<a className="back-top" href={base ? `${base}#up` : "#up"} onClick={handleBackToTop}>{lang === "fr" ? "Retour en haut ↑" : "Back to top ↑"}</a>
</div>
<div className="footer-bottom">
<p>© Copyright 2026 Z.Sarra</p>
</div>
</footer>
  );
}
