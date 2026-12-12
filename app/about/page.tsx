import AppShell from '@/components/AppShell';
import AboutPage from '@/components/About/AboutPage';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About PrepTracker | Software Interview Prep Planner',
  description:
    'Prepare for Java Spring Boot backend interviews with DSA, system design, GenAI, HR screening, behavioral practice, and progress tracking.',
  path: '/about',
  keywords: [
    'about PrepTracker',
    'software interview preparation',
    'DSA study planner',
    'Java Spring Boot interview prep',
    'backend developer interview questions',
    'HR and behavioral interview practice',
    'System Design interview roadmap',
    'GenAI interview preparation',
  ],
});

export default function About() {
    return (
        <AppShell>
            <AboutPage />
        </AppShell>
    );
}
