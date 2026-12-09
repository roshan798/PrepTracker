import AppShell from '@/components/AppShell';
import WeeklyReport from '@/components/WeeklyReport/WeeklyReport';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    title: 'Weekly Study Report | PrepTracker',
    description:
        'Reflect on your weekly study activity, completed problems, goals, and progress in PrepTracker.',
    path: '/weekly-report',
    index: false,
});

export default function WeeklyReportPage() {
    return (
        <AppShell>
            <WeeklyReport />
        </AppShell>
    );
}
