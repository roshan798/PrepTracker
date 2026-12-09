import AppShell from '@/components/AppShell';
import FlashcardDeck from '@/components/Flashcards/FlashcardDeck';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
    title: 'Study Flashcards | PrepTracker',
    description:
        'Use active-recall flashcards generated from your saved PrepTracker notes to reinforce what you have studied.',
    path: '/flashcards',
    index: false,
});

export default function FlashcardsPage() {
    return (
        <AppShell>
            <FlashcardDeck />
        </AppShell>
    );
}
