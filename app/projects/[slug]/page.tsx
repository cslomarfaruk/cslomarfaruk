import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/src/lib/projects-data';
import ProjectCaseStudyView from '@/src/components/projects/ProjectCaseStudyView';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.description,
    alternates: {
      canonical: `https://devcsl.tech/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Omar Faruk — DEV.CSL`,
      description: project.impact || project.description,
      url: `https://devcsl.tech/projects/${project.slug}`,
      images: project.image.startsWith('http')
        ? [{ url: project.image }]
        : [{ url: `https://devcsl.tech${project.image}` }],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudyView project={project} />;
}
