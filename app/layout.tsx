import type { Metadata, Viewport } from 'next';
import './css/globals.css';
import { AppProvider } from '@/lib/store';
import { Analytics } from '@vercel/analytics/next';
import LocationPersistence from '@/components/LocationPersistence';
import RouteProgressBar from '@/components/RouteProgressBar';
import PomodoroTimer from '@/components/ui/PomodoroTimer';
import { createPageMetadata, SITE_URL } from '@/lib/seo';
import { DM_Sans, JetBrains_Mono, Syne } from 'next/font/google';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-syne',
  display: 'swap',
});

const siteDescription =
  'Prepare for Java Spring Boot backend interviews with focused DSA, system design, GenAI, and HR or behavioral practice—plus roadmaps, notes, and progress tracking.';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'PrepTracker',
  url: SITE_URL,
  description: siteDescription,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web browser',
  isAccessibleForFree: true,
  featureList: [
    'Interview preparation roadmaps for DSA, system design, and Java Spring Boot backend development',
    'GenAI interview questions and practical learning',
    'HR screening and behavioral interview practice',
    'Spaced-repetition problem reviews',
    'Study notes and progress metrics',
  ],
};

export const metadata: Metadata = {
  ...createPageMetadata({
    title: 'PrepTracker | Software Interview Prep Planner',
    description: siteDescription,
    path: '/',
    keywords: [
    'software engineering interview prep',
    'Java Spring Boot interview prep',
    'backend developer interview questions',
    'DSA interview roadmap',
    'system design interview prep',
    'HR screening questions and answers',
    'behavioral interview practice',
    'GenAI interview prep',
    'interview preparation planner',
    ],
  }),
  metadataBase: new URL(SITE_URL),
  applicationName: 'PrepTracker',
  category: 'education',
  manifest: '/manifest.json',
  icons: {
    apple: '/icons/icon-192.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#111513',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${dmSans.variable} ${jetBrainsMono.variable} ${syne.variable}`} data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        <AppProvider>
          <RouteProgressBar />
          <LocationPersistence />
          {children}
          <PomodoroTimer />
          <Analytics />
        </AppProvider>
      </body>
    </html>
  );
}
