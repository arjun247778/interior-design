import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site.config";
import { ProjectDetailClient } from "@/components/projects/ProjectDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return siteConfig.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = siteConfig.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${siteConfig.brand.name}`,
      description: project.summary,
      type: "article",
      images: [
        {
          url: project.coverImage,
          width: 1400,
          height: 900,
          alt: project.coverAlt,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const currentIndex = siteConfig.projects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = siteConfig.projects[currentIndex];
  const nextProject =
    siteConfig.projects[(currentIndex + 1) % siteConfig.projects.length];

  return <ProjectDetailClient project={project} nextProject={nextProject} />;
}
