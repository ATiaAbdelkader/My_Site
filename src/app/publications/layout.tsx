import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Publications | Abdelkader Atia',
  description:
    'Scientific publications by Abdelkader Atia on animal sciences, semen quality, and sustainable livestock production in arid environments.',
  alternates: { canonical: '/publications' },
  openGraph: {
    title: 'Publications | Abdelkader Atia',
    description:
      'Scientific publications on animal sciences and sustainable livestock production.',
    url: '/publications',
    type: 'website',
  },
};

export default function PublicationsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
