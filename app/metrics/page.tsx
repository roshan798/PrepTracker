import AppShell from '@/components/AppShell';
import MetricsDashboard from '@/components/Metrics/MetricsDashboard';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Prep Metrics | PrepTracker',
  description:
    'Review study time, completed problems, notes, review recall, and daily goals in your PrepTracker metrics dashboard.',
  path: '/metrics',
  index: false,
});

export default function MetricsPage() {
  return (
    <AppShell>
      <MetricsDashboard />
    </AppShell>
  );
}