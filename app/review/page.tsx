import AppShell from '@/components/AppShell';
import ReviewQueue from '@/components/ReviewQueue/ReviewQueue';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Spaced Repetition Review Queue | PrepTracker',
  description:
    'Revisit completed coding problems with spaced repetition and track how well you recall each solution.',
  path: '/review',
  index: false,
});

export default function ReviewPage() {
  return (
    <AppShell>
      <ReviewQueue />
    </AppShell>
  );
}
