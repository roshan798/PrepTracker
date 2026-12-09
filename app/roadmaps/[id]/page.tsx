import type { Metadata } from 'next';
import AppShell from '@/components/AppShell';
import RoadmapView from '@/components/roadmap/RoadmapView';
import { PREDEFINED_ROADMAPS } from '@/data/data';
import { createPageMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const roadmap = PREDEFINED_ROADMAPS.find((item) => item.id === id);

  if (!roadmap) {
    return createPageMetadata({
      title: 'Custom Learning Roadmap | PrepTracker',
      description:
        'Track topics, practice problems, and progress in your personal PrepTracker learning roadmap.',
      path: `/roadmaps/${id}`,
      index: false,
    });
  }

  const title = `${roadmap.name} Roadmap | PrepTracker`;
  const description = `Study ${roadmap.name} with a structured PrepTracker roadmap. Organize topics, practice problems, and progress in one place.`;

  return createPageMetadata({
    title,
    description,
    path: `/roadmaps/${roadmap.id}`,
    keywords: [
      `${roadmap.name} roadmap`,
      'software interview preparation',
      'study planner',
    ],
  });
}

export default async function RoadmapPage({ params }: PageProps) {
  const { id } = await params;

  return (
    <AppShell>
      <RoadmapView roadmapId={id} />
    </AppShell>
  );
}
