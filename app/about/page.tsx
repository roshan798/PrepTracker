import AppShell from '@/components/AppShell';
import AboutPage from '@/components/About/AboutPage';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About PrepTracker | Software Interview Prep Planner',
  description:
    'PrepTracker organizes DSA, System Design, GenAI, and Agentic AI study with roadmaps, practice, spaced reviews, and progress tracking.',
  path: '/about',
  keywords: [
    'about PrepTracker',
    'software interview preparation',
    'DSA study planner',
    'System Design roadmap',
    'GenAI study roadmap',
    'Agentic AI learning roadmap',
  ],
});

export default function About() {
    return (
        <AppShell>
            <AboutPage />
        </AppShell>
    );
}
