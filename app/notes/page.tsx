import AppShell from '@/components/AppShell';
import QuickNotesPage from '@/components/QuickNotes/QuickNotesPage';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Quick Notes | PrepTracker',
  description:
    'Capture, tag, search, and organize study notes alongside your PrepTracker learning plans.',
  path: '/notes',
  index: false,
});

export default function NotesPage() {
  return (
    <AppShell>
      <QuickNotesPage />
    </AppShell>
  );
}
