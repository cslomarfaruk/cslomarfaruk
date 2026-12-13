import type { Metadata } from 'next';
import ProjectsListView from '@/src/components/projects/ProjectsListView';

export const metadata: Metadata = {
  title: 'Project Case Studies',
  description:
    'Production web platforms, AI/computer vision systems, zero-knowledge blockchain research (ICCIT 2026), and full-stack software built by Omar Faruk.',
  alternates: {
    canonical: 'https://devcsl.tech/projects',
  },
};

export default function ProjectsPage() {
  return <ProjectsListView />;
}
