"use client";

export function SiteFooter({ base = "" }: { base?: string }) {
  const handleBackToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (base) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
<footer className="site-footer" id="down">
<p>© Copyright 2026 Z.Sarra</p>
<a className="back-top" href={base ? `${base}#up` : "#up"} onClick={handleBackToTop}>Back to top ↑</a>
</footer>
  );
}
