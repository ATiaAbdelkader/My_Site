import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | Abdelkader Atia',
  description:
    'Articles on smart agriculture, livestock reproductive performance in arid environments, and Farmer Business School training in Algeria.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog | Abdelkader Atia',
    description:
      'Articles on smart agriculture, livestock research, and agricultural training.',
    url: '/blog',
    type: 'website',
  },
};

export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
