"use client";

import Image from "next/image";
import Link from "next/link";

import { useLanguage } from "@/components/language-provider";
import { SKILLS } from "@/lib/skill-data";

const COPY = {
  en: {
    about: {
      kicker: "A little about me",
      title: "About Me",
      sub: "A creative developer who loves mixing technology with art and imagination.",
      p1a: "Hi, I’m",
      p1b: "— a creative developer and designer who loves bringing ideas to life through code, design, and illustration.",
      p2a: "I have a",
      p2strong: "Master’s degree in Computer Science, specialized in Artificial Intelligence",
      p2b: ", but my work goes beyond technology. I enjoy combining my technical background with my passion for web design, digital art, illustration, and 3D modeling to create experiences that feel both functional and full of personality.",
      p3: "I’ve worked on websites, Shopify stores, visual identities, illustrations, product designs, and interactive projects, always paying attention to the little details that make a project feel unique. I also enjoy experimenting with new ideas and turning them into playful, polished digital experiences.",
      p4: "I enjoy working at the intersection of technology and creativity — turning ideas into websites, digital products, illustrations, and interactive experiences.",
    },
    education: {
      kicker: "01 · Learning path",
      title: "Education",
      sub: "Education and study dates",
      items: [
        { date: "Sep 2021 - Jul 2023", school: "University of Sciences and Techniques of Oran _ Mohamed Boudiaf (USTO-MB)", degree: "Master, Artificial Intelligence — With Honors" },
        { date: "Sep 2018 - Jul 2021", school: "University of Sciences and Techniques of Oran _ Mohamed Boudiaf (USTO-MB)", degree: "Licence, Computer Science" },
      ],
    },
    experience: {
      kicker: "02 · Work & projects",
      title: "Work Experience",
      sub: "Creative, web, product, and app development experience",
      items: [
        {
          type: "December 2026 · Personal project",
          title: "Spoonful",
          role: "Web Developer · UI/UX Designer · Content Creator",
          bullets: [
            "Designed and built Spoonful, a responsive recipe-sharing website featuring recipes from TikTok, other creators, and my own kitchen.",
            "Created the recipe index, category filters, search, featured and recent sections, and detailed recipe pages with ingredients, steps, and prep/cook times.",
            "Built a credit-first experience where every recipe links back to its original creator, plus an About & credits page.",
          ],
          link: { href: "https://spoonful9.netlify.app/", label: "Visit spoonful9.netlify.app ↗" },
        },
        {
          type: "September 2026",
          title: "Kika Maison",
          role: "Web Design & Development",
          bullets: [
            "Worked on a web presence project as part of the user's portfolio of web and design work.",
            "Applied a combination of visual design and front-end development skills to create a polished digital experience.",
          ],
          link: { href: "https://kika-maison.netlify.app/", label: "Visit kika-maison.netlify.app ↗" },
        },
        {
          type: "Independent / freelance",
          title: "Usagi Art & Creative Work",
          role: "Digital Artist · Illustrator · 3D Artist · Web Designer",
          bullets: [
            "Create digital illustrations, anime-inspired artwork, acrylic paintings, 3D models, and rendered visual assets.",
            "Design portfolio, shop, and social-media visuals with a playful kawaii-inspired aesthetic.",
            "Combine illustration and web skills to build cohesive visual identities and interactive creative experiences.",
          ],
          link: { href: "https://usagi-art-shop.netlify.app/", label: "Visit usagi-art-shop.netlify.app ↗" },
        },
        {
          type: "Independent project",
          title: "Adam — Baby Tracking App",
          role: "UI/UX Designer · Visual Designer · App Concept & Development",
          bullets: [
            "Designed a baby-care tracking app covering sleep, feeding, diapers, bath and care, health, vaccinations, growth, milestones, calendar, history, and insights.",
            "Created custom UI icons, baby mascot illustrations, awake/asleep artwork, and other visual elements.",
            "Designed the interface and interaction system with a cute, soft pastel visual direction focused on quick everyday tracking.",
          ],
        },
        {
          type: "April 2024 – May 2025",
          title: "Pédaludique",
          role: "Web Developer · Shopify Developer · Product & Visual Designer",
          bullets: [
            "Customized and developed the Pédaludique Shopify storefront using Dawn, Liquid, HTML, CSS, JavaScript, and metafields.",
            "Designed the Duo Alphabet (casse-tête), including its product visuals and packaging.",
            "Illustrated all drawings for the Busy Book en français and created 3D models, renders, and visual assets for educational products.",
          ],
        },
      ],
    },
    projects: {
      kicker: "03 · Selected work",
      title: "PROJECTS",
      sub: "Click a project to explore what I designed, built, illustrated, and developed.",
      items: [
        { slug: "duo-alphabet", number: "01", type: "Product · Illustration · Packaging", title: "Duo Alphabet", desc: "An educational puzzle project for Pédaludique, from visual direction and packaging to supporting illustrations.", tags: ["Product Design", "Packaging", "Illustration"] },
        { slug: "busy-book", number: "02", type: "Illustration · Educational Product", title: "Busy Book en français", desc: "A French educational busy book where I created the illustrations and visual assets for the learning activities.", tags: ["Illustration", "Educational Design", "Visual Assets"] },
        { slug: "adam-app", number: "03", type: "App · UI/UX · Visual Design", title: "Adam — Baby Tracking App", desc: "A complete baby-care app concept designed around quick everyday tracking and a friendly visual system.", tags: ["UI/UX", "Product Design", "Icon System"] },
        { slug: "usagi", number: "04", type: "Web · Creative Portfolio", title: "Usagi", desc: "My personal creative space combining web design, digital art, illustration, 3D experiments, and playful visual identity.", tags: ["Web Design", "Art Direction", "3D"] },
        { slug: "3d-product-work", number: "05", type: "3D · Product Visualization", title: "3D Product Work", desc: "3D models and rendered visuals created with Blender to turn product concepts into polished presentation assets.", tags: ["Blender", "3D Modeling", "Rendering"] },
        { slug: "pedaludique-storefront", number: "06", type: "Web · Shopify · Front-end", title: "Pédaludique Storefront", desc: "A custom Shopify storefront using Dawn, Liquid, metafields, responsive styling, and tailored visual details.", tags: ["Shopify", "Liquid", "Front-end"] },
        { slug: "kika-maison", number: "07", type: "Web · E-commerce · Front-end", title: "Kika Maison", desc: "An e-commerce storefront for a bedding and home-textile business — product catalogue, shopping experience and WhatsApp ordering.", tags: ["Web Design", "E-commerce", "Next.js"] },
        { slug: "spoonful", number: "08", type: "Web · Next.js · Recipes", title: "Spoonful", desc: "A recipe-sharing website bringing together recipes from TikTok, other creators, and my own kitchen — with search, categories, and clear creator credits.", tags: ["Next.js", "Web Design", "Content"] },
      ],
    },
    languages: {
      kicker: "04 · Languages",
      title: "Languages",
      sub: "Languages I speak and study",
      items: [
        { name: "Arabic", mark: "ع", score: 6 },
        { name: "English", mark: "A", score: 5 },
        { name: "French", mark: "É", score: 5 },
        { name: "Japanese", mark: "あ", score: 3 },
      ],
    },
    certification: {
      kicker: "05 · Courses",
      title: "Certification",
      sub: "LinkedIn · August 2023",
      introTitle: "My LinkedIn Certification",
      introSub: "Course completed by Sarra ZRADNI",
      link: "Click to see my certification",
      topSkills: "Top skills covered:",
      items: [
        { title: "Blender 2.91 Essential Training", date: "Aug 03, 2023 at 09:44AM UTC", duration: "4 hours 39 minutes", skills: "Blender" },
        { title: "JavaScript Essential Training", date: "Aug 29, 2023 at 10:57PM UTC", duration: "5 hours 29 minutes", skills: "JavaScript" },
        { title: "CSS for Programmers", date: "Aug 04, 2023 at 10:03PM UTC", duration: "1 hour 25 minutes", skills: "Cascading Style Sheets (CSS)" },
        { title: "CSS Essential Training (2019)", date: "Aug 15, 2023 at 09:53PM UTC", duration: "4 hours 29 minutes", skills: "Cascading Style Sheets (CSS)" },
        { title: "Excel Essential Training (Microsoft 365)", date: "Aug 06, 2023 at 09:23AM UTC", duration: "2 hours 29 minutes", skills: "Microsoft Excel" },
        { title: "Figma: From Design to CSS Implementation", date: "Aug 04, 2023 at 07:36AM UTC", duration: "48 minutes", skills: "Web Design · Figma (Software)" },
        { title: "Introduction to Graphic Design: Concepts", date: "Aug 13, 2023 at 02:26AM UTC", duration: "52 minutes", skills: "Graphic Design" },
      ],
    },
    skills: {
      kicker: "06 · Things I work with",
      title: "SKILLS",
      sub: "Creative, technical, and office skills",
    },
    interest: {
      kicker: "07 · Outside the canvas",
      title: "INTEREST",
      sub: "Things that catch my curiosity",
      items: ["Foreign Languages", "Animation", "Art and creativity", "Paint", "Digital artist", "Manga", "game development"],
    },
    contact: {
      kicker: "08 · Contact",
      title: "Contact Me !",
      sub: "Let’s create something together — reach out any time.",
      location: "Oran,Algeria 31000",
      downloadCv: "Download CV",
      socialAria: "Social links",
    },
  },
  fr: {
    about: {
      kicker: "Un peu sur moi",
      title: "À Propos de Moi",
      sub: "Une développeuse créative qui aime mêler technologie, art et imagination.",
      p1a: "Salut, je suis",
      p1b: "— développeuse créative et designer, passionnée par l’idée de donner vie à des idées à travers le code, le design et l’illustration.",
      p2a: "Je suis titulaire d’un",
      p2strong: "Master en Informatique, spécialisé en Intelligence Artificielle",
      p2b: ", mais mon travail va au-delà de la technologie. J’aime combiner mon parcours technique avec ma passion pour le design web, l’art numérique, l’illustration et la modélisation 3D pour créer des expériences à la fois fonctionnelles et pleines de personnalité.",
      p3: "J’ai travaillé sur des sites web, des boutiques Shopify, des identités visuelles, des illustrations, des designs produit et des projets interactifs, en accordant toujours une attention particulière aux petits détails qui rendent un projet unique. J’aime aussi expérimenter de nouvelles idées et les transformer en expériences numériques ludiques et soignées.",
      p4: "J’aime travailler à la croisée de la technologie et de la créativité — transformer des idées en sites web, produits numériques, illustrations et expériences interactives.",
    },
    education: {
      kicker: "01 · Parcours d’apprentissage",
      title: "Éducation",
      sub: "Études et dates de formation",
      items: [
        { date: "Sep 2021 - Juil 2023", school: "University of Sciences and Techniques of Oran _ Mohamed Boudiaf (USTO-MB)", degree: "Master, Intelligence Artificielle — Avec Mention" },
        { date: "Sep 2018 - Juil 2021", school: "University of Sciences and Techniques of Oran _ Mohamed Boudiaf (USTO-MB)", degree: "Licence, Informatique" },
      ],
    },
    experience: {
      kicker: "02 · Travail & projets",
      title: "Expérience Professionnelle",
      sub: "Expérience créative, web, produit et développement d’applications",
      items: [
        {
          type: "Décembre 2026 · Projet personnel",
          title: "Spoonful",
          role: "Développeuse Web · Designer UI/UX · Créatrice de Contenu",
          bullets: [
            "J’ai conçu et développé Spoonful, un site de partage de recettes responsive proposant des recettes de TikTok, d’autres créateurs et de ma propre cuisine.",
            "J’ai créé l’index des recettes, les filtres par catégorie, la recherche, les sections à la une et récentes, ainsi que les pages recette détaillées avec ingrédients, étapes et temps de préparation/cuisson.",
            "J’ai construit une expérience qui met les crédits en avant : chaque recette renvoie à son créateur d’origine, avec une page À propos & crédits.",
          ],
          link: { href: "https://spoonful9.netlify.app/", label: "Visiter spoonful9.netlify.app ↗" },
        },
        {
          type: "Septembre 2026",
          title: "Kika Maison",
          role: "Design Web & Développement",
          bullets: [
            "J’ai travaillé sur un projet de présence web dans le cadre d’un portfolio de travaux web et design.",
            "J’ai combiné compétences en design visuel et développement front-end pour créer une expérience numérique soignée.",
          ],
          link: { href: "https://kika-maison.netlify.app/", label: "Visiter kika-maison.netlify.app ↗" },
        },
        {
          type: "Indépendant / freelance",
          title: "Usagi Art & Travail Créatif",
          role: "Artiste Numérique · Illustratrice · Artiste 3D · Designer Web",
          bullets: [
            "Je crée des illustrations numériques, des œuvres d’art inspirées de l’anime, des peintures acryliques, des modèles 3D et des éléments visuels rendus.",
            "Je conçois des visuels pour portfolios, boutiques et réseaux sociaux avec une esthétique ludique inspirée du kawaii.",
            "Je combine illustration et compétences web pour construire des identités visuelles cohérentes et des expériences créatives interactives.",
          ],
          link: { href: "https://usagi-art-shop.netlify.app/", label: "Visiter usagi-art-shop.netlify.app ↗" },
        },
        {
          type: "Projet indépendant",
          title: "Adam — Application de Suivi Bébé",
          role: "Designer UI/UX · Designer Visuelle · Concept & Développement d’Application",
          bullets: [
            "J’ai conçu une application de suivi bébé couvrant le sommeil, l’alimentation, les couches, le bain et les soins, la santé, les vaccins, la croissance, les étapes clés, le calendrier, l’historique et les statistiques.",
            "J’ai créé des icônes UI personnalisées, des illustrations de mascotte bébé, des visuels éveillé/endormi et d’autres éléments graphiques.",
            "J’ai conçu l’interface et le système d’interaction avec une direction visuelle douce et pastel, axée sur un suivi quotidien rapide.",
          ],
        },
        {
          type: "Avril 2024 – Mai 2025",
          title: "Pédaludique",
          role: "Développeuse Web · Développeuse Shopify · Designer Produit & Visuelle",
          bullets: [
            "J’ai personnalisé et développé la boutique Shopify Pédaludique avec Dawn, Liquid, HTML, CSS, JavaScript et les metafields.",
            "J’ai conçu le Duo Alphabet (casse-tête), y compris ses visuels produit et son packaging.",
            "J’ai illustré tous les dessins du Busy Book en français et créé des modèles 3D, des rendus et des éléments visuels pour les produits éducatifs.",
          ],
        },
      ],
    },
    projects: {
      kicker: "03 · Travaux sélectionnés",
      title: "PROJETS",
      sub: "Cliquez sur un projet pour découvrir ce que j’ai conçu, développé, illustré et réalisé.",
      items: [
        { slug: "duo-alphabet", number: "01", type: "Produit · Illustration · Packaging", title: "Duo Alphabet", desc: "Un projet de puzzle éducatif pour Pédaludique, de la direction visuelle et du packaging aux illustrations d’accompagnement.", tags: ["Design Produit", "Packaging", "Illustration"] },
        { slug: "busy-book", number: "02", type: "Illustration · Produit Éducatif", title: "Busy Book en français", desc: "Un livre d’activités éducatif en français dans lequel j’ai créé les illustrations et les éléments visuels des activités d’apprentissage.", tags: ["Illustration", "Design Éducatif", "Éléments Visuels"] },
        { slug: "adam-app", number: "03", type: "Application · UI/UX · Design Visuel", title: "Adam — Application de Suivi Bébé", desc: "Un concept complet d’application de suivi bébé pensé pour un suivi quotidien rapide et un système visuel chaleureux.", tags: ["UI/UX", "Design Produit", "Système d’Icônes"] },
        { slug: "usagi", number: "04", type: "Web · Portfolio Créatif", title: "Usagi", desc: "Mon espace créatif personnel mêlant design web, art numérique, illustration, expérimentations 3D et identité visuelle ludique.", tags: ["Design Web", "Direction Artistique", "3D"] },
        { slug: "3d-product-work", number: "05", type: "3D · Visualisation Produit", title: "Travaux 3D produit", desc: "Modèles 3D et visuels rendus créés avec Blender pour transformer des concepts produit en assets de présentation soignés.", tags: ["Blender", "Modélisation 3D", "Rendu"] },
        { slug: "pedaludique-storefront", number: "06", type: "Web · Shopify · Front-end", title: "Boutique Pédaludique", desc: "Une boutique Shopify sur mesure utilisant Dawn, Liquid, les metafields, un style responsive et des détails visuels personnalisés.", tags: ["Shopify", "Liquid", "Front-end"] },
        { slug: "kika-maison", number: "07", type: "Web · E-commerce · Front-end", title: "Kika Maison", desc: "Une boutique e-commerce pour une entreprise de linge de lit et textiles maison — catalogue produit, expérience d’achat et commande WhatsApp.", tags: ["Design Web", "E-commerce", "Next.js"] },
        { slug: "spoonful", number: "08", type: "Web · Next.js · Recettes", title: "Spoonful", desc: "Un site de partage de recettes réunissant des recettes de TikTok, d’autres créateurs et de ma propre cuisine — avec recherche, catégories et crédits créateurs clairs.", tags: ["Next.js", "Design Web", "Contenu"] },
      ],
    },
    languages: {
      kicker: "04 · Langues",
      title: "Langues",
      sub: "Langues que je parle et que j’étudie",
      items: [
        { name: "Arabe", mark: "ع", score: 6 },
        { name: "Anglais", mark: "A", score: 5 },
        { name: "Français", mark: "É", score: 5 },
        { name: "Japonais", mark: "あ", score: 3 },
      ],
    },
    certification: {
      kicker: "05 · Cours",
      title: "Certifications",
      sub: "LinkedIn · Août 2023",
      introTitle: "Mes certifications LinkedIn",
      introSub: "Cours complétés par Sarra ZRADNI",
      link: "Cliquez pour voir mes certifications",
      topSkills: "Compétences clés couvertes :",
      items: [
        { title: "Blender 2.91 Essential Training", date: "3 août 2023 à 09h44 UTC", duration: "4 heures 39 minutes", skills: "Blender" },
        { title: "JavaScript Essential Training", date: "29 août 2023 à 22h57 UTC", duration: "5 heures 29 minutes", skills: "JavaScript" },
        { title: "CSS for Programmers", date: "4 août 2023 à 22h03 UTC", duration: "1 heure 25 minutes", skills: "Cascading Style Sheets (CSS)" },
        { title: "CSS Essential Training (2019)", date: "15 août 2023 à 21h53 UTC", duration: "4 heures 29 minutes", skills: "Cascading Style Sheets (CSS)" },
        { title: "Excel Essential Training (Microsoft 365)", date: "6 août 2023 à 09h23 UTC", duration: "2 heures 29 minutes", skills: "Microsoft Excel" },
        { title: "Figma: From Design to CSS Implementation", date: "4 août 2023 à 07h36 UTC", duration: "48 minutes", skills: "Web Design · Figma (Software)" },
        { title: "Introduction to Graphic Design: Concepts", date: "13 août 2023 à 02h26 UTC", duration: "52 minutes", skills: "Graphic Design" },
      ],
    },
    skills: {
      kicker: "06 · Ce que j’utilise",
      title: "COMPÉTENCES",
      sub: "Compétences créatives, techniques et bureautiques",
    },
    interest: {
      kicker: "07 · En dehors de la toile",
      title: "INTÉRÊTS",
      sub: "Ce qui éveille ma curiosité",
      items: ["Langues Étrangères", "Animation", "Art et créativité", "Peinture", "Artiste numérique", "Manga", "Développement de jeux"],
    },
    contact: {
      kicker: "08 · Contact",
      title: "Contactez-Moi !",
      sub: "Créons quelque chose ensemble — écrivez-moi quand vous voulez.",
      location: "Oran, Algérie 31000",
      downloadCv: "Télécharger le CV",
      socialAria: "Liens sociaux",
    },
  },
};

const SKILL_FR: Record<string, string> = {
  "Mobile App Development": "Développement d’Applications Mobiles",
  "Shopify Theme Development": "Développement de Thèmes Shopify",
  "Shopify App Development": "Développement d’Applications Shopify",
  "UI/UX Design": "Design UI/UX",
  "Web Design": "Design Web",
  "Graphic Design": "Design Graphique",
  "Digital Illustration": "Illustration Numérique",
  "Drawing": "Dessin",
  "2D Art": "Art 2D",
  "3D Modeling": "Modélisation 3D",
  "Product Rendering": "Rendu Produit",
  "Image Processing": "Traitement d’Images",
  "Satellite Image Processing": "Traitement d’Images Satellites",
};

const INTEREST_ICONS = ["doodle-language", "doodle-animation", "doodle-art", "doodle-paint", "doodle-digital", "doodle-manga", "doodle-game"];

export function HomeSections() {
  const { lang } = useLanguage();
  const copy = COPY[lang] as typeof COPY.en;
  const heartsAria = (name: string, score: number) =>
    lang === "fr" ? `${name} : ${score} cœurs sur 6` : `${name}: ${score} of 6 hearts`;
  const heartsSr = (score: number) =>
    lang === "fr" ? `${score} cœurs sur 6` : `${score} of 6 hearts`;

  return (
    <>
<section className="section" id="about">
<div className="section-heading">
<div>
<span className="section-kicker">{copy.about.kicker}</span>
<h2>{copy.about.title}</h2>
</div>
<p>{copy.about.sub}</p>
</div>
<div className="panel" style={{ padding: "clamp(24px,4vw,42px)" }}>
<p style={{ fontSize: "1.12rem", lineHeight: "1.75", marginBottom: "18px" }}>
          {copy.about.p1a} <strong>Sarra</strong> {copy.about.p1b}
        </p>
<p style={{ color: "var(--muted)", lineHeight: "1.75", marginBottom: "18px" }}>
          {copy.about.p2a} <strong>{copy.about.p2strong}</strong>{copy.about.p2b}
        </p>
<p style={{ color: "var(--muted)", lineHeight: "1.75", marginBottom: "18px" }}>
          {copy.about.p3}
        </p>
<p style={{ color: "var(--muted)", lineHeight: "1.75", margin: "0" }}>{copy.about.p4}</p>
</div>
</section>
<section aria-labelledby="education-title" className="section" id="education">
<div className="section-heading">
<div>
<span className="section-kicker">{copy.education.kicker}</span>
<h2 id="education-title">{copy.education.title}</h2>
</div>
<p>{copy.education.sub}</p>
</div>
<div className="education-list">
{copy.education.items.map((item) => (
<article className="education-card panel" key={item.date}>
<span className="date-badge">{item.date}</span>
<div>
<h3>{item.school}</h3>
<ul><li>{item.degree}</li></ul>
</div>
</article>
))}
</div>
</section>
<section aria-labelledby="experience-title" className="section" id="experience">
<div className="section-heading">
<div>
<span className="section-kicker">{copy.experience.kicker}</span>
<h2 id="experience-title">{copy.experience.title}</h2>
</div>
<p>{copy.experience.sub}</p>
</div>
<div className="experience-list">
{copy.experience.items.map((item) => (
<article className="experience-card panel" key={item.title}>
<span className="experience-type">{item.type}</span>
<div>
<h3>{item.title}</h3>
<p className="experience-role">{item.role}</p>
<ul>
{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
</ul>
{"link" in item && item.link && (
<p className="experience-link"><a href={item.link.href} rel="noreferrer" target="_blank">{item.link.label}</a></p>
)}
</div>
</article>
))}
</div>
</section>
<section aria-labelledby="projects-title" className="section" id="projects">
<div className="section-heading"><div><span className="section-kicker">{copy.projects.kicker}</span><h2 id="projects-title">{copy.projects.title}</h2></div><p>{copy.projects.sub}</p></div>
<div className="project-grid">
{copy.projects.items.map((item) => (
<Link className="project-card" href={`/projects/${item.slug}`} key={item.slug}><span className="project-number">{item.number}</span><span className="project-type">{item.type}</span><h3>{item.title}</h3><p>{item.desc}</p><div className="project-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></Link>
))}
</div></section><section aria-labelledby="languages-title" className="section" id="languages">
<div className="section-heading">
<div>
<span className="section-kicker">{copy.languages.kicker}</span>
<h2 id="languages-title">{copy.languages.title}</h2>
</div>
<p>{copy.languages.sub}</p>
</div>
<div className="language-grid">
{copy.languages.items.map((item) => (
<article className="language-card" key={item.name}>
<div className="language-topline"><h3>{item.name}</h3><span aria-hidden="true" className="language-mark">{item.mark}</span></div>
<div aria-label={heartsAria(item.name, item.score)} className="hearts"><span aria-hidden="true">{"♥ ".repeat(item.score).trim()}{item.score < 6 && <><span> </span><span className="heart-empty">{"♡ ".repeat(6 - item.score).trim()}</span></>}</span><span className="sr-only">{heartsSr(item.score)}</span></div>
</article>
))}
</div>
</section>
<section aria-labelledby="certification-title" className="section" id="Certification">
<div className="section-heading">
<div>
<span className="section-kicker">{copy.certification.kicker}</span>
<h2 id="certification-title">{copy.certification.title}</h2>
</div>
<p>{copy.certification.sub}</p>
</div>
<div className="certification-panel panel">
<div className="certification-intro">
<div className="certification-copy">
<svg aria-hidden="true" className="certification-medal" focusable="false" viewBox="0 0 64 64">
<path d="M18 36 12 58l17-9 12 10 5-25" fill="#f3a6bd" stroke="#30253a" strokeLinejoin="round" strokeWidth="3"></path>
<circle cx="32" cy="26" fill="#f7df86" r="20" stroke="#30253a" strokeWidth="3"></circle>
<circle cx="32" cy="26" fill="#fff6d7" r="15" stroke="#30253a" strokeWidth="2"></circle>
<path d="m32 14 3.5 7 8 1-5.8 5.5 1.5 8-7.2-3.8-7.2 3.8 1.5-8-5.8-5.5 8-1z" fill="#c95883" stroke="#30253a" strokeLinejoin="round" strokeWidth="2"></path>
</svg>
<div>
<h3>{copy.certification.introTitle}</h3>
<p>{copy.certification.introSub}</p>
</div>
</div>
<Link className="certificate-link" href="#certificate-list">{copy.certification.link} <span aria-hidden="true">↓</span></Link>
</div>
<div className="certificate-grid" id="certificate-list">
{copy.certification.items.map((item) => (
<article className="certificate-card" key={item.title}>
<h3>{item.title}</h3>
<div className="certificate-meta"><span>{item.date}</span><span>{item.duration}</span></div>
<span className="certificate-skill">{copy.certification.topSkills} {item.skills}</span>
</article>
))}
</div>
</div>
</section>
<section aria-labelledby="skills-title" className="section" id="skills">
<div className="section-heading">
<div>
<span className="section-kicker">{copy.skills.kicker}</span>
<h2 id="skills-title">{copy.skills.title}</h2>
</div>
<p>{copy.skills.sub}</p>
</div>
<div className="tag-grid">
  {SKILLS.map((skill) => (
    <span className="skill-tag" key={skill.icon}>
      <Image alt="" aria-hidden="true" className="skill-icon" src={`/icons/skills/${skill.icon}.svg`} width={36} height={36} />
      <span className="skill-label">{lang === "fr" ? (SKILL_FR[skill.label] ?? skill.label) : skill.label}</span>
    </span>
  ))}
</div>
</section>
<section aria-labelledby="interest-title" className="section" id="interest">
<div className="section-heading">
<div>
<span className="section-kicker">{copy.interest.kicker}</span>
<h2 id="interest-title">{copy.interest.title}</h2>
</div>
<p>{copy.interest.sub}</p>
</div>
<div className="interest-grid">
{copy.interest.items.map((label, i) => (
<article className="interest-card" key={INTEREST_ICONS[i]}><svg aria-hidden="true" className="interest-icon" focusable="false" viewBox="0 0 64 64"><use href={`#${INTEREST_ICONS[i]}`} /></svg><strong>{label}</strong></article>
))}
</div>
</section>
<section aria-labelledby="contact-title" className="section" id="foot">
<div className="section-heading">
<div>
<span className="section-kicker">{copy.contact.kicker}</span>
<h2 id="contact-title">{copy.contact.title}</h2>
</div>
<p>{copy.contact.sub}</p>
</div>
<div className="contact-card">
<div className="contact-copy">
<ul className="contact-details">
<li><span aria-hidden="true" className="detail-icon">⌖</span><span>{copy.contact.location}</span></li>
<li><span aria-hidden="true" className="detail-icon">↓</span><a download href="/Sarra_Zradni_CV.pdf">{copy.contact.downloadCv}</a></li>
</ul>
</div>
<div className="contact-right">
<a className="contact-email" href="mailto:zradnisarra1999@gmail.com"><span aria-hidden="true" className="contact-email-icon">✉</span> zradnisarra1999@gmail.com</a>
<div className="contact-logos">
<span aria-hidden="true" className="contact-star">⌖</span>
<div aria-label={copy.contact.socialAria} className="social-row">
<a aria-label="Instagram" className="social-link social-logo-link" href="https://www.instagram.com/zradni_sarra/" rel="noreferrer" target="_blank" title="Instagram"><svg aria-hidden="true" className="social-icon" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><rect height="20" rx="5" width="20" x="2" y="2"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" fill="currentColor" r="1" stroke="none"></circle></svg></a>
<a aria-label="GitHub" className="social-link social-logo-link" href="https://github.com/usagi0000" rel="noreferrer" target="_blank" title="GitHub"><svg aria-hidden="true" className="social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.9.58.11.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"></path></svg></a>
<a aria-label="LinkedIn" className="social-link social-logo-link" href="https://www.linkedin.com/in/sarra-zradni-31195b283/" rel="noreferrer" target="_blank" title="LinkedIn"><svg aria-hidden="true" className="social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.91 1.65-1.85 3.4-1.85 3.63 0 4.3 2.39 4.3 5.5v6.24zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z"></path></svg></a>
</div>
</div>
</div>
</div>
</section>
    </>
  );
}
