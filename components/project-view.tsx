"use client";

import Link from "next/link";

import { useLanguage } from "@/components/language-provider";
import type { GameProject } from "@/lib/project-data";

const COPY = {
  en: {
    back: "← Back to projects",
    what: "What I did",
    skills: "Skills & tools",
    focus: "Project focus",
    all: "← All projects",
    work: "Work with me ✦",
    visit: "Visit live site ↗",
  },
  fr: {
    back: "← Retour aux projets",
    what: "Ce que j’ai fait",
    skills: "Compétences & outils",
    focus: "Objectif du projet",
    all: "← Tous les projets",
    work: "Travailler avec moi ✦",
    visit: "Voir le site ↗",
  },
} as const;

function FocusText({ text }: { text: string }) {
  const parts = text.split("<br>");
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {i > 0 && (
            <>
              <br />
              <br />
            </>
          )}
          {part}
        </span>
      ))}
    </>
  );
}

export function ProjectView({ project }: { project: GameProject }) {
  const { lang } = useLanguage();
  const copy = COPY[lang];
  const p = lang === "fr" && project.fr ? { ...project, ...project.fr } : project;

  return (
    <>
      <Link className="project-back" href="/#projects">
        {copy.back}
      </Link>
      <section className="project-hero">
        <div className="project-number-large">{p.number}</div>
        <h1>{p.h1}</h1>
        <p className="project-subtitle">{p.sub}</p>
        <div className="project-meta">
          <span>{p.meta[0]}</span>
          <span>{p.meta[1]}</span>
        </div>
      </section>
      <div className="project-content">
        <article className="project-detail-card">
          <h2>{copy.what}</h2>
          <ul>
            {p.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
          <div className="project-note">{p.note}</div>
        </article>
        <aside className="project-side">
          <div className="project-detail-card">
            <h3>{copy.skills}</h3>
            <div className="project-tags">
              {p.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
          <div className="project-detail-card">
            <h3>{copy.focus}</h3>
            <p
              style={{
                margin: 0,
                color: "var(--muted)",
                lineHeight: 1.7,
              }}
            >
              <FocusText text={p.focus} />
            </p>
            {p.image && (
              <span className="project-visual">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image.src} alt={p.image.alt} />
              </span>
            )}
          </div>
        </aside>
      </div>
      <div className="project-footer">
        <Link className="button button-soft" href="/#projects">
          {copy.all}
        </Link>
        <div className="project-footer-actions">
          {p.url && (
            <a
              className="button button-soft"
              href={p.url}
              rel="noreferrer"
              target="_blank"
            >
              {copy.visit}
            </a>
          )}
          <Link className="button" href="/#foot">
            {copy.work}
          </Link>
        </div>
      </div>
    </>
  );
}
