import AppShell from '@/components/AppShell';
import InterviewSim from '@/components/InterviewSim/InterviewSim';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Interview Practice Simulation | PrepTracker',
  description:
    'Practice timed technical interviews with coding problems, a focused session flow, and a personal performance history.',
  path: '/simulation',
  index: false,
});

export default function SimPage() {
  return (
    <AppShell>
      <InterviewSim />
    </AppShell>
  );
}
