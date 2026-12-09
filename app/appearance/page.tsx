import AppShell from '@/components/AppShell';
import AppearancePage from '@/components/appearance/AppearancePage';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Appearance Settings | PrepTracker',
  description:
    'Personalize the PrepTracker interface with appearance and color theme options.',
  path: '/appearance',
  index: false,
});

export default function Appearance() {
  return (
    <AppShell>
      <AppearancePage />
    </AppShell>
  );
}
