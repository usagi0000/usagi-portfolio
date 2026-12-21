"use client";

import { useLanguage } from "@/components/language-provider";

export function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a className="skip-link" href="#main-content">
      {lang === "fr" ? "Aller au contenu" : "Skip to content"}
    </a>
  );
}
