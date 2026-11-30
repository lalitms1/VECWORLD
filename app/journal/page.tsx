
import type { Metadata } from 'next';
import SiteExperience from '../../components/SiteExperience';

export const metadata: Metadata = {
  title: 'The VEC Journal — Ideas for Curious Minds',
  description:
    'The VEC Journal by VEC (Visualise Every Concept) and VEC Studios features original perspectives on learning through experience, curiosity, storytelling, observation and discovery.',
  alternates: {
    canonical: '/journal',
  },
  openGraph: {
    type: 'website',
    siteName: 'VEC',
    title: 'The VEC Journal | VEC Studios',
    description:
      'Ideas for curious minds from VEC (Visualise Every Concept) and the VEC Studios team.',
    images: [
      {
        url: '/assets/vec-social-share.webp',
        width: 1200,
        height: 630,
        alt: 'VEC Journal — Visualise Every Concept | VEC Studios',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The VEC Journal | VEC Studios',
    description:
      'Original perspectives on learning, curiosity, storytelling and discovery from VEC.',
    images: ['/assets/vec-social-share.webp'],
  },
};

export default function JournalPage() {
  return <SiteExperience initialView="journal" />;
}
