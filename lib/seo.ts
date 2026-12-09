import type { Metadata } from 'next';

export const SITE_NAME = 'PrepTracker';
export const SITE_URL = 'https://prep-tracker-lake.vercel.app';
const socialImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'PrepTracker, a software interview preparation planner',
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  index?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  index = true,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: 'website',
      url: path ?? SITE_URL,
      siteName: SITE_NAME,
      title,
      description,
      locale: 'en_US',
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage],
    },
    robots: {
      index,
      follow: true,
    },
  };
}
