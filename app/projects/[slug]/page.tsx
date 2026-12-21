import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectView } from "@/components/project-view";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { GAME_PROJECTS } from "@/lib/project-data";

export function generateStaticParams() {
  return GAME_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = GAME_PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.desc };
}

export default async function GameProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = GAME_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <SkipLink />
      <SiteHeader base="/" />
      <main className="project-page" id="main-content">
        <ProjectView project={project} />
      </main>
      <SiteFooter base="/" />
    </>
  );
}
